"""FastAPI web server wiring the static Chess Tutorial UI to the Google ADK Runner.

Exposes:
- `GET /health`: Health probe for Cloud Run / container orchestrators.
- `POST /api/coach/chat`: Runs the multi-agent `chess_coach_agent` via ADK `Runner`
  with persistent sessions, memory bank, guardrails, HITL, and OpenTelemetry tracing.
- Static frontend serving (`index.html`, `styles.css`, `js/`) from `/` so the
  entire tutorial + AI Coach runs as a single deployable service.
"""

from __future__ import annotations

import logging
import os
import uuid
from pathlib import Path
from typing import Any

from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles
from google.adk.runners import Runner
from google.genai import types as genai_types
from pydantic import BaseModel, Field

from chess_coach_agent.agent import app as adk_app
from chess_coach_agent.memory import get_memory_service, get_session_service
from chess_coach_agent.plugins.observability import configure_tracing
from chess_coach_agent.secrets import get_gemini_api_key

# Load local .env if present (no-op in production where env vars are injected)
load_dotenv()

logger = logging.getLogger(__name__)

BASE_DIR = Path(__file__).resolve().parent


# ---------------------------------------------------------------------------
# Request & Response Schemas
# ---------------------------------------------------------------------------


class CoachChatRequest(BaseModel):
    """Payload accepted by `POST /api/coach/chat`."""

    user_id: str = Field(default="guest", min_length=1, max_length=64)
    session_id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    message: str = Field(..., min_length=1, max_length=4000)
    fen: str | None = Field(default=None, max_length=120)
    topic: str | None = Field(default=None, max_length=32)
    chapter: int | None = Field(default=None, ge=1, le=10)


class CoachChatResponse(BaseModel):
    """Structured reply returned by `POST /api/coach/chat`."""

    reply: str
    session_id: str
    hitl_pending: bool = False


# ---------------------------------------------------------------------------
# Lazy ADK Runner Factory
# ---------------------------------------------------------------------------

_runner: Runner | None = None


def get_runner() -> Runner:
    """Initialize and cache the ADK Runner with persistent session & memory services."""
    global _runner
    if _runner is None:
        api_key = get_gemini_api_key()
        if api_key and not os.getenv("GOOGLE_API_KEY"):
            os.environ["GOOGLE_API_KEY"] = api_key

        configure_tracing(service_name="chess-coach-agent", set_global_provider=True)
        _runner = Runner(
            app=adk_app,
            session_service=get_session_service(),
            memory_service=get_memory_service(),
            auto_create_session=True,
        )
    return _runner


def _compose_user_prompt(payload: CoachChatRequest) -> str:
    """Attach optional board FEN and chapter context cleanly to the user message."""
    context_lines: list[str] = []
    if payload.topic and payload.chapter:
        context_lines.append(
            f"[Tutorial Context: topic={payload.topic}, chapter={payload.chapter}]"
        )
    elif payload.topic:
        context_lines.append(f"[Tutorial Context: topic={payload.topic}]")
    if payload.fen:
        context_lines.append(f"[Current Board FEN: {payload.fen}]")

    if not context_lines:
        return payload.message.strip()
    return "\n".join(context_lines) + "\n\n" + payload.message.strip()


def _detect_hitl_pending(event: Any) -> bool:
    """Check whether an ADK event paused for Human-in-the-Loop confirmation."""
    actions = getattr(event, "actions", None)
    if actions is not None:
        confirmations = getattr(actions, "requested_tool_confirmations", None)
        if confirmations:
            return True

    content = getattr(event, "content", None)
    parts = getattr(content, "parts", None) or []
    for part in parts:
        func_resp = getattr(part, "function_response", None)
        if func_resp is not None:
            resp_data = getattr(func_resp, "response", None)
            if isinstance(resp_data, dict) and (
                resp_data.get("status") == "confirmation_required"
                or resp_data.get("error_code") == "HITL_CONFIRMATION_REQUIRED"
            ):
                return True
    return False


# ---------------------------------------------------------------------------
# FastAPI Application
# ---------------------------------------------------------------------------

app = FastAPI(
    title="Chess Mastery — AI Coach Studio",
    version="1.0.0",
    description="Interactive 30-chapter Chess Tutorial with Google ADK multi-agent coaching.",
)


@app.get("/health")
async def health_check() -> dict[str, str]:
    """Liveness and readiness probe."""
    return {"status": "ok"}


@app.post("/api/coach/chat", response_model=CoachChatResponse)
async def coach_chat(payload: CoachChatRequest) -> CoachChatResponse:
    """Route a learner's message and live board context through the ADK Runner."""
    prompt_text = _compose_user_prompt(payload)
    new_message = genai_types.Content(
        role="user",
        parts=[genai_types.Part.from_text(text=prompt_text)],
    )

    runner = get_runner()
    reply_chunks: list[str] = []
    hitl_pending = False

    try:
        async for event in runner.run_async(
            user_id=payload.user_id,
            session_id=payload.session_id,
            new_message=new_message,
        ):
            if _detect_hitl_pending(event):
                hitl_pending = True

            content = getattr(event, "content", None)
            if content is None or getattr(content, "role", None) != "model":
                continue
            parts = getattr(content, "parts", None) or []
            for part in parts:
                text = getattr(part, "text", None)
                if text and text.strip():
                    reply_chunks.append(text.strip())
    except Exception as exc:  # noqa: BLE001
        logger.warning("ADK runner invocation failed: %s", type(exc).__name__)
        raise HTTPException(
            status_code=503,
            detail=(
                "The AI Coach is temporarily unavailable. Verify GOOGLE_API_KEY is "
                "configured and try again."
            ),
        ) from exc

    final_reply = (
        reply_chunks[-1]
        if reply_chunks
        else (
            "Please confirm if you would like to proceed with this action."
            if hitl_pending
            else "I am ready to help with your chess game—share a FEN or ask about any chapter!"
        )
    )
    return CoachChatResponse(
        reply=final_reply,
        session_id=payload.session_id,
        hitl_pending=hitl_pending,
    )


# ---------------------------------------------------------------------------
# Static Frontend Serving (explicit allow-list; never exposes backend files)
# ---------------------------------------------------------------------------


@app.get("/", include_in_schema=False)
async def serve_index() -> FileResponse:
    return FileResponse(BASE_DIR / "index.html")


@app.get("/styles.css", include_in_schema=False)
async def serve_styles() -> FileResponse:
    return FileResponse(BASE_DIR / "styles.css", media_type="text/css")


if (BASE_DIR / "js").is_dir():
    app.mount("/js", StaticFiles(directory=BASE_DIR / "js"), name="js")
