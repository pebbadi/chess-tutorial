"""Persistent session state, cross-session memory bank, and async consolidation.

Provides:
- `get_session_service()`: Defaults to ADK `DatabaseSessionService` (SQLite via
  `aiosqlite`) for local persistence across restarts, or switches to
  `VertexAiSessionService` when `VERTEX_AGENT_ENGINE_ID` is configured.
- `get_memory_service()`: Switches to `VertexAiMemoryBankService` when
  `GOOGLE_GENAI_USE_VERTEXAI=TRUE` and `VERTEX_AGENT_ENGINE_ID` are set, with a
  persistent local JSON-backed `LocalJsonMemoryService` fallback for local dev
  and automated testing without GCP credentials.
- `save_learner_note(...)`: Schema-validated tool for recording recurring
  tactical blind spots, opening preferences, and endgame goals.
- `schedule_async_memory_consolidation(...)`: Non-blocking `after_agent_callback`
  that schedules `callback_context.add_session_to_memory()` via `asyncio.create_task`
  with safe task tracking and error logging.
"""

from __future__ import annotations

import asyncio
import json
import logging
import os
import re
import uuid
from datetime import datetime, timezone
from pathlib import Path
from typing import Any, Literal

from google.adk.agents.callback_context import CallbackContext
from google.adk.memory import BaseMemoryService, VertexAiMemoryBankService
from google.adk.memory.base_memory_service import SearchMemoryResponse
from google.adk.memory.memory_entry import MemoryEntry
from google.adk.sessions import (
    BaseSessionService,
    DatabaseSessionService,
    Session,
    VertexAiSessionService,
)
from google.adk.tools import ToolContext
from google.genai import types as genai_types
from pydantic import BaseModel, Field, ValidationError, field_validator

from chess_coach_agent.plugins.pii_redaction import redact_pii

logger = logging.getLogger(__name__)

DEFAULT_DB_URL = "sqlite+aiosqlite:///./.adk/chess_sessions.db"
DEFAULT_MEMORY_STORE_PATH = "./.adk/chess_memories.json"

# Strong references to background consolidation tasks so Python's GC does not
# destroy them before completion.
_BACKGROUND_CONSOLIDATION_TASKS: set[asyncio.Task[Any]] = set()


# ---------------------------------------------------------------------------
# Helpers
# ---------------------------------------------------------------------------


def _ensure_sqlite_parent_dir(db_url: str) -> None:
    """Create parent directories for local SQLite file URLs if needed."""
    prefix = "sqlite+aiosqlite:///"
    if not db_url.startswith(prefix):
        return
    raw_path = db_url[len(prefix) :]
    if raw_path in ("", ":memory:") or raw_path.startswith(":memory:"):
        return
    db_path = Path(raw_path)
    db_path.parent.mkdir(parents=True, exist_ok=True)


def _tokenize(text: str) -> set[str]:
    return {tok for tok in re.findall(r"[a-z0-9]+", text.lower()) if len(tok) >= 2}


def _extract_event_text(event: Any) -> str:
    content = getattr(event, "content", None)
    if content is None:
        return ""
    parts = getattr(content, "parts", None) or []
    texts = [part.text.strip() for part in parts if getattr(part, "text", None)]
    return " ".join(t for t in texts if t).strip()


# ---------------------------------------------------------------------------
# Persistent Local Memory Service Fallback
# ---------------------------------------------------------------------------


class LocalJsonMemoryService(BaseMemoryService):
    """Lightweight disk-backed ADK `BaseMemoryService` for local dev and tests.

    Stores learner coaching memories (recurring tactical blind spots, opening
    preferences, session takeaways) in a JSON file on disk so knowledge persists
    across sessions and restarts without requiring GCP credentials.
    """

    def __init__(self, storage_path: str | Path = DEFAULT_MEMORY_STORE_PATH) -> None:
        self.storage_path = Path(storage_path)
        self.storage_path.parent.mkdir(parents=True, exist_ok=True)

    def _load_records(self) -> list[dict[str, Any]]:
        if not self.storage_path.exists():
            return []
        try:
            raw = self.storage_path.read_text(encoding="utf-8")
            data = json.loads(raw)
            return data if isinstance(data, list) else []
        except (OSError, json.JSONDecodeError) as exc:
            logger.warning("Failed to read local memory store %s: %s", self.storage_path, exc)
            return []

    def _save_records(self, records: list[dict[str, Any]]) -> None:
        self.storage_path.parent.mkdir(parents=True, exist_ok=True)
        self.storage_path.write_text(
            json.dumps(records, indent=2, ensure_ascii=False),
            encoding="utf-8",
        )

    def add_note_sync(
        self,
        *,
        app_name: str,
        user_id: str,
        text: str,
        author: str = "coach",
        custom_metadata: dict[str, Any] | None = None,
    ) -> str:
        """Persist a single learner coaching note immediately to disk."""
        cleaned = str(redact_pii(text.strip()))
        if not cleaned:
            return ""
        safe_metadata = redact_pii(custom_metadata or {})

        records = self._load_records()
        # Deduplicate identical text for the same app_name + user_id
        for existing in records:
            if (
                existing.get("app_name") == app_name
                and existing.get("user_id") == user_id
                and existing.get("text") == cleaned
            ):
                return str(existing.get("id", ""))

        entry_id = str(uuid.uuid4())
        records.append(
            {
                "id": entry_id,
                "app_name": app_name,
                "user_id": user_id,
                "author": author,
                "text": cleaned,
                "timestamp": datetime.now(timezone.utc).isoformat(),
                "custom_metadata": safe_metadata,
            }
        )
        self._save_records(records)
        return entry_id

    async def add_session_to_memory(self, session: Session) -> None:
        """Extract textual coaching interactions from a session and persist them."""
        app_name = getattr(session, "app_name", "chess_coach_agent")
        user_id = getattr(session, "user_id", "default_user")
        events = getattr(session, "events", None) or []

        records = self._load_records()
        existing_texts = {
            r.get("text")
            for r in records
            if r.get("app_name") == app_name and r.get("user_id") == user_id
        }

        added = False
        for event in events:
            raw_text = _extract_event_text(event)
            text = str(redact_pii(raw_text)).strip() if raw_text else ""
            if not text or text in existing_texts:
                continue
            author = getattr(event, "author", None) or "user"
            records.append(
                {
                    "id": str(uuid.uuid4()),
                    "app_name": app_name,
                    "user_id": user_id,
                    "author": author,
                    "text": text,
                    "timestamp": datetime.now(timezone.utc).isoformat(),
                    "custom_metadata": {
                        "session_id": getattr(session, "id", ""),
                        "source": "session_consolidation",
                    },
                }
            )
            existing_texts.add(text)
            added = True

        # Also persist any structured learner notes stored in session state
        state = getattr(session, "state", None) or {}
        learner_notes = state.get("user:learner_notes", []) if isinstance(state, dict) else []
        for note_item in learner_notes:
            raw_note = (
                note_item.get("note", "") if isinstance(note_item, dict) else str(note_item)
            ).strip()
            note_text = str(redact_pii(raw_note)).strip() if raw_note else ""
            if not note_text or note_text in existing_texts:
                continue
            records.append(
                {
                    "id": str(uuid.uuid4()),
                    "app_name": app_name,
                    "user_id": user_id,
                    "author": "coach",
                    "text": note_text,
                    "timestamp": datetime.now(timezone.utc).isoformat(),
                    "custom_metadata": {
                        "category": (
                            note_item.get("category", "general")
                            if isinstance(note_item, dict)
                            else "general"
                        ),
                        "source": "learner_note",
                    },
                }
            )
            existing_texts.add(note_text)
            added = True

        if added:
            self._save_records(records)

    async def search_memory(
        self,
        *,
        app_name: str,
        user_id: str,
        query: str,
    ) -> SearchMemoryResponse:
        """Search persisted memories for a learner by keyword relevance."""
        records = self._load_records()
        user_records = [
            r
            for r in records
            if r.get("app_name") == app_name and r.get("user_id") == user_id
        ]

        query_tokens = _tokenize(query)
        scored: list[tuple[int, dict[str, Any]]] = []
        for rec in user_records:
            text = str(rec.get("text", ""))
            meta_str = json.dumps(rec.get("custom_metadata", {}))
            entry_tokens = _tokenize(f"{text} {meta_str}")
            if not query_tokens:
                scored.append((1, rec))
            else:
                overlap = len(query_tokens & entry_tokens)
                if overlap > 0:
                    scored.append((overlap, rec))

        scored.sort(key=lambda item: (-item[0], str(item[1].get("timestamp", ""))))

        entries = [
            MemoryEntry(
                id=str(rec.get("id", "")),
                author=str(rec.get("author", "coach")),
                timestamp=str(rec.get("timestamp", "")),
                custom_metadata=rec.get("custom_metadata") or {},
                content=genai_types.Content(
                    role="user" if rec.get("author") == "user" else "model",
                    parts=[genai_types.Part.from_text(text=str(rec.get("text", "")))],
                ),
            )
            for _, rec in scored
        ]
        return SearchMemoryResponse(memories=entries)


# ---------------------------------------------------------------------------
# Service Factories
# ---------------------------------------------------------------------------


def get_session_service(db_url: str | None = None) -> BaseSessionService:
    """Create the configured persistent ADK session service.

    - If `VERTEX_AGENT_ENGINE_ID` is set (and no explicit `db_url` override is
      passed), returns `VertexAiSessionService` for managed GCP deployment.
    - Otherwise defaults to `DatabaseSessionService` backed by SQLite
      (`DB_URL` env var or `sqlite+aiosqlite:///./.adk/chess_sessions.db`).
    """
    agent_engine_id = os.getenv("VERTEX_AGENT_ENGINE_ID", "").strip()
    if agent_engine_id and db_url is None:
        return VertexAiSessionService(
            project=os.getenv("GOOGLE_CLOUD_PROJECT") or None,
            location=os.getenv("GOOGLE_CLOUD_LOCATION") or None,
            agent_engine_id=agent_engine_id,
        )

    resolved_url = (db_url or os.getenv("DB_URL") or DEFAULT_DB_URL).strip()
    _ensure_sqlite_parent_dir(resolved_url)
    return DatabaseSessionService(db_url=resolved_url)


def get_memory_service(storage_path: str | Path | None = None) -> BaseMemoryService:
    """Create the configured persistent ADK memory service.

    - When `GOOGLE_GENAI_USE_VERTEXAI=TRUE` and `VERTEX_AGENT_ENGINE_ID` is set
      (and no local `storage_path` override is passed), returns
      `VertexAiMemoryBankService`.
    - Otherwise returns `LocalJsonMemoryService` backed by disk storage so
      local development and tests persist memories without GCP credentials.
    """
    use_vertex = os.getenv("GOOGLE_GENAI_USE_VERTEXAI", "FALSE").strip().upper() == "TRUE"
    agent_engine_id = os.getenv("VERTEX_AGENT_ENGINE_ID", "").strip()

    if use_vertex and agent_engine_id and storage_path is None:
        return VertexAiMemoryBankService(
            project=os.getenv("GOOGLE_CLOUD_PROJECT") or None,
            location=os.getenv("GOOGLE_CLOUD_LOCATION") or None,
            agent_engine_id=agent_engine_id,
        )

    resolved_path = storage_path or os.getenv("MEMORY_STORE_PATH") or DEFAULT_MEMORY_STORE_PATH
    return LocalJsonMemoryService(storage_path=resolved_path)


# ---------------------------------------------------------------------------
# Schema-Validated Learner Note Tool
# ---------------------------------------------------------------------------


class SaveLearnerNoteInput(BaseModel):
    """Validated input for `save_learner_note`."""

    note: str = Field(..., min_length=3, max_length=300)
    category: Literal[
        "tactical_blind_spot",
        "opening_preference",
        "endgame_goal",
        "general",
    ] = "general"

    @field_validator("note")
    @classmethod
    def clean_note(cls, value: str) -> str:
        cleaned = value.strip()
        if len(cleaned) < 3:
            raise ValueError("Coaching note must be at least 3 characters.")
        return cleaned


def save_learner_note(
    note: str,
    category: Literal[
        "tactical_blind_spot",
        "opening_preference",
        "endgame_goal",
        "general",
    ] = "general",
    tool_context: ToolContext | None = None,
) -> dict[str, Any]:
    """Save a concise chess coaching note about the learner for cross-session recall.

    Use this tool when you observe a recurring tactical blind spot (e.g., "hangs
    back-rank mate"), an opening preference (e.g., "prefers Sicilian Defense"), or
    an endgame goal that will help personalize future coaching sessions. Never store
    personally identifiable information (PII) or sensitive secrets.

    Args:
        note: A concise, chess-specific observation (3–300 characters).
        category: One of 'tactical_blind_spot', 'opening_preference',
            'endgame_goal', or 'general'.

    Returns:
        A structured dictionary with `status="success"` and the saved note, or
        `status="error"` with `error_code` and `recovery_instruction`.
    """
    try:
        validated = SaveLearnerNoteInput(note=note, category=category)
    except ValidationError as exc:
        return {
            "status": "error",
            "error_code": "INVALID_LEARNER_NOTE",
            "message": f"Invalid learner note: {exc.errors()[0]['msg']}",
            "recovery_instruction": (
                "Provide a concise chess-specific `note` (3–300 characters) and set "
                "`category` to 'tactical_blind_spot', 'opening_preference', "
                "'endgame_goal', or 'general'."
            ),
        }

    scrubbed_note = str(redact_pii(validated.note))
    record = {
        "note": scrubbed_note,
        "category": validated.category,
        "recorded_at": datetime.now(timezone.utc).isoformat(),
    }

    if tool_context is not None and isinstance(getattr(tool_context, "state", None), dict):
        notes = list(tool_context.state.get("user:learner_notes", []))
        if not any(
            isinstance(item, dict) and item.get("note") == scrubbed_note for item in notes
        ):
            notes.append(record)
        tool_context.state["user:learner_notes"] = notes

    return {
        "status": "success",
        "saved_note": record,
        "message": (
            f"Recorded learner coaching note under '{validated.category}' for future "
            "cross-session recall."
        ),
    }


# ---------------------------------------------------------------------------
# Async Memory Consolidation Callback (after_agent_callback)
# ---------------------------------------------------------------------------


def get_pending_consolidation_tasks() -> set[asyncio.Task[Any]]:
    """Return the active set of background memory consolidation tasks."""
    return _BACKGROUND_CONSOLIDATION_TASKS


def _on_consolidation_done(task: asyncio.Task[Any]) -> None:
    _BACKGROUND_CONSOLIDATION_TASKS.discard(task)
    if task.cancelled():
        logger.debug("Background memory consolidation task was cancelled.")
        return
    exc = task.exception()
    if exc is not None:
        logger.warning("Background memory consolidation failed safely: %s", exc)


async def _consolidate_session_memory(callback_context: CallbackContext) -> None:
    """Background worker that consolidates session turns into the memory service."""
    try:
        await callback_context.add_session_to_memory()
    except ValueError as exc:
        # ADK raises ValueError when a Runner has no memory_service configured.
        logger.debug("Skipping memory consolidation (no memory service attached): %s", exc)
    except Exception as exc:  # noqa: BLE001
        logger.warning("Unexpected error during async memory consolidation: %s", exc)


async def schedule_async_memory_consolidation(
    callback_context: CallbackContext,
) -> None:
    """ADK `after_agent_callback` that schedules non-blocking memory consolidation.

    Spawns a background `asyncio.Task` to persist the turn's coaching insights via
    `callback_context.add_session_to_memory()` without delaying the user-facing
    response. Keeps strong task references until completion and logs any errors
    cleanly.
    """
    task = asyncio.create_task(
        _consolidate_session_memory(callback_context),
        name="chess_memory_consolidation",
    )
    _BACKGROUND_CONSOLIDATION_TASKS.add(task)
    task.add_done_callback(_on_consolidation_done)
    return None
