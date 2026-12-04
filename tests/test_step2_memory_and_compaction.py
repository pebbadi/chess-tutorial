"""Unit tests for Step 2: persistent sessions, memory bank, async consolidation, and compaction."""

from __future__ import annotations

import asyncio
from pathlib import Path
from types import SimpleNamespace

from google.adk.apps.app import EventsCompactionConfig
from google.adk.apps.llm_event_summarizer import LlmEventSummarizer
from google.adk.events import Event
from google.adk.sessions import DatabaseSessionService, Session
from google.adk.tools.preload_memory_tool import PreloadMemoryTool
from google.genai import types as genai_types

from chess_coach_agent import (
    LocalJsonMemoryService,
    app,
    get_memory_service,
    get_session_service,
    root_agent,
    save_learner_note,
    schedule_async_memory_consolidation,
)
from chess_coach_agent.memory import get_pending_consolidation_tasks


# ---------------------------------------------------------------------------
# 1. App History Compaction & Constitution Configuration Tests
# ---------------------------------------------------------------------------


def test_app_configured_with_events_compaction_and_summarizer():
    assert app.name == "chess_coach_agent"
    compaction = app.events_compaction_config
    assert isinstance(compaction, EventsCompactionConfig)
    assert compaction.compaction_interval == 5
    assert compaction.overlap_size == 2
    assert isinstance(compaction.summarizer, LlmEventSummarizer)
    assert compaction.summarizer._llm.model == "gemini-2.5-flash"


def test_root_agent_wires_memory_tools_callback_and_constitution():
    assert any(isinstance(t, PreloadMemoryTool) for t in root_agent.tools)
    assert save_learner_note in root_agent.tools
    assert root_agent.after_agent_callback is schedule_async_memory_consolidation

    instruction = str(root_agent.instruction)
    assert "SOCRATIC COACHING RULES" in instruction
    assert "FEN-GROUNDING REQUIREMENTS" in instruction
    assert "MEMORY & PRIVACY BOUNDARIES" in instruction


# ---------------------------------------------------------------------------
# 2. Persistent Session Service Tests (DatabaseSessionService)
# ---------------------------------------------------------------------------


def test_get_session_service_persists_sessions_across_instances(
    tmp_path: Path, monkeypatch
):
    monkeypatch.delenv("VERTEX_AGENT_ENGINE_ID", raising=False)
    db_file = tmp_path / "nested" / "chess_sessions.db"
    db_url = f"sqlite+aiosqlite:///{db_file}"

    async def _run() -> None:
        service_1 = get_session_service(db_url=db_url)
        assert isinstance(service_1, DatabaseSessionService)

        created = await service_1.create_session(
            app_name="chess_coach_agent",
            user_id="learner_42",
            state={"user:favorite_opening": "Sicilian Defense", "chapter": 4},
        )
        assert created.id
        assert db_file.exists()

        # Spin up a brand new DatabaseSessionService instance pointing to the same DB
        service_2 = get_session_service(db_url=db_url)
        assert isinstance(service_2, DatabaseSessionService)

        loaded = await service_2.get_session(
            app_name="chess_coach_agent",
            user_id="learner_42",
            session_id=created.id,
        )
        assert loaded is not None
        assert loaded.id == created.id
        assert loaded.state["user:favorite_opening"] == "Sicilian Defense"
        assert loaded.state["chapter"] == 4

        await service_1.db_engine.dispose()
        await service_2.db_engine.dispose()

    asyncio.run(_run())


# ---------------------------------------------------------------------------
# 3. Persistent Memory Service & Learner Note Tests
# ---------------------------------------------------------------------------


def test_get_memory_service_persists_and_searches_learner_memories(
    tmp_path: Path, monkeypatch
):
    monkeypatch.setenv("GOOGLE_GENAI_USE_VERTEXAI", "FALSE")
    monkeypatch.delenv("VERTEX_AGENT_ENGINE_ID", raising=False)
    store_file = tmp_path / "memories" / "chess_memories.json"

    async def _run() -> None:
        memory_1 = get_memory_service(storage_path=store_file)
        assert isinstance(memory_1, LocalJsonMemoryService)

        # Record a learner note via the schema-validated tool into mock ToolContext state
        mock_ctx = SimpleNamespace(state={})
        note_result = save_learner_note(
            note="Repeatedly hangs back-rank mate in rook endgames",
            category="tactical_blind_spot",
            tool_context=mock_ctx,
        )
        assert note_result["status"] == "success"
        assert len(mock_ctx.state["user:learner_notes"]) == 1

        session = Session(
            id="sess-001",
            app_name="chess_coach_agent",
            user_id="learner_42",
            state=mock_ctx.state,
            events=[
                Event(
                    author="user",
                    content=genai_types.Content(
                        role="user",
                        parts=[
                            genai_types.Part.from_text(
                                text="I prefer playing the Sicilian Defense as Black."
                            )
                        ],
                    ),
                )
            ],
        )

        await memory_1.add_session_to_memory(session)
        assert store_file.exists()

        # Reload with a fresh service instance to verify disk persistence
        memory_2 = get_memory_service(storage_path=store_file)
        response_tactics = await memory_2.search_memory(
            app_name="chess_coach_agent",
            user_id="learner_42",
            query="back-rank mate",
        )
        assert len(response_tactics.memories) == 1
        assert "back-rank mate" in response_tactics.memories[0].content.parts[0].text

        response_opening = await memory_2.search_memory(
            app_name="chess_coach_agent",
            user_id="learner_42",
            query="Sicilian Defense",
        )
        assert len(response_opening.memories) == 1
        assert "Sicilian Defense" in response_opening.memories[0].content.parts[0].text

    asyncio.run(_run())


def test_save_learner_note_guided_error_on_invalid_input():
    result = save_learner_note(note="  ", category="general")
    assert result["status"] == "error"
    assert result["error_code"] == "INVALID_LEARNER_NOTE"
    assert "3–300 characters" in result["recovery_instruction"]


# ---------------------------------------------------------------------------
# 4. Non-Blocking Async Memory Consolidation Tests
# ---------------------------------------------------------------------------


def test_schedule_async_memory_consolidation_is_non_blocking():
    async def _run() -> None:
        gate = asyncio.Event()
        completed = False

        async def slow_add_session_to_memory() -> None:
            nonlocal completed
            await gate.wait()
            completed = True

        mock_callback_context = SimpleNamespace(
            add_session_to_memory=slow_add_session_to_memory
        )

        # Callback must return immediately without awaiting slow_add_session_to_memory
        result = await schedule_async_memory_consolidation(mock_callback_context)
        assert result is None
        assert completed is False

        pending = list(get_pending_consolidation_tasks())
        assert len(pending) >= 1
        assert all(isinstance(task, asyncio.Task) for task in pending)

        # Release the gate and verify the background task finishes and cleans itself up
        gate.set()
        await asyncio.gather(*pending)
        assert completed is True
        assert len(get_pending_consolidation_tasks()) == 0

    asyncio.run(_run())


def test_schedule_async_memory_consolidation_handles_errors_safely():
    async def _run() -> None:
        async def failing_add_session_to_memory() -> None:
            raise ValueError("Cannot add session to memory: memory service is not available.")

        mock_callback_context = SimpleNamespace(
            add_session_to_memory=failing_add_session_to_memory
        )

        await schedule_async_memory_consolidation(mock_callback_context)
        pending = list(get_pending_consolidation_tasks())
        assert len(pending) >= 1

        # Background task must absorb the error cleanly without raising
        await asyncio.gather(*pending)
        assert len(get_pending_consolidation_tasks()) == 0

    asyncio.run(_run())
