"""Unit tests for Step 3: PII redaction, structured JSON logging, OTel tracing, and intent/outcome plugin."""

from __future__ import annotations

import asyncio
import io
import json
import logging
from pathlib import Path
from types import SimpleNamespace

from google.adk.events import Event
from google.adk.sessions import Session
from google.genai import types as genai_types
from opentelemetry import trace
from opentelemetry.sdk.trace.export.in_memory_span_exporter import InMemorySpanExporter
from opentelemetry.trace import StatusCode

from chess_coach_agent import (
    AgentObservabilityPlugin,
    LocalJsonMemoryService,
    app,
    configure_tracing,
    get_structured_logger,
    redact_pii,
    save_learner_note,
)


# ---------------------------------------------------------------------------
# 1. PII Redaction & Memory Scrubbing Tests
# ---------------------------------------------------------------------------


def test_redact_pii_scrubs_nested_dicts_lists_and_secrets():
    payload = {
        "user_message": "Email me at learner@example.com or call +1-555-867-5309.",
        "nested": {
            "ssn": "123-45-6789",
            "card": "4111-2222-3333-4444",
            "tokens": [
                "AIzaSyFakeSyntheticKey1234567890abcd",
                "sk-syntheticSecretToken1234567890",
                "ghp_SyntheticGitHubToken1234567890ab",
                "Bearer eyJhbGciOiJIUzI1NiJ9.synthetic.sig",
            ],
        },
        "safe_fen": "rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1",
        "move_count": 20,
    }

    scrubbed = redact_pii(payload)

    assert "[REDACTED_EMAIL]" in scrubbed["user_message"]
    assert "learner@example.com" not in scrubbed["user_message"]
    assert "[REDACTED_PHONE]" in scrubbed["user_message"]
    assert "555-867-5309" not in scrubbed["user_message"]
    assert scrubbed["nested"]["ssn"] == "[REDACTED_SSN]"
    assert scrubbed["nested"]["card"] == "[REDACTED_CARD]"
    for token in scrubbed["nested"]["tokens"]:
        assert token == "[REDACTED_SECRET]"
    # Chess FEN and primitives stay intact
    assert scrubbed["safe_fen"] == payload["safe_fen"]
    assert scrubbed["move_count"] == 20


def test_memory_persistence_scrubs_pii_before_saving(tmp_path: Path):
    store_file = tmp_path / "scrubbed_memories.json"

    async def _run() -> None:
        memory = LocalJsonMemoryService(storage_path=store_file)
        ctx = SimpleNamespace(state={})

        note_res = save_learner_note(
            note="Hangs back-rank mate; contact test@example.com or 555-123-4567",
            category="tactical_blind_spot",
            tool_context=ctx,
        )
        assert note_res["status"] == "success"
        assert "test@example.com" not in note_res["saved_note"]["note"]
        assert "[REDACTED_EMAIL]" in note_res["saved_note"]["note"]
        assert "[REDACTED_PHONE]" in note_res["saved_note"]["note"]

        session = Session(
            id="sess-pii-1",
            app_name="chess_coach_agent",
            user_id="learner_pii",
            state=ctx.state,
            events=[
                Event(
                    author="user",
                    content=genai_types.Content(
                        role="user",
                        parts=[
                            genai_types.Part.from_text(
                                text="My key is AIzaSyFakeSyntheticKey1234567890abcd and I like Sicilian."
                            )
                        ],
                    ),
                )
            ],
        )

        await memory.add_session_to_memory(session)
        raw_disk_text = store_file.read_text(encoding="utf-8")
        assert "test@example.com" not in raw_disk_text
        assert "555-123-4567" not in raw_disk_text
        assert "AIzaSyFakeSyntheticKey1234567890abcd" not in raw_disk_text
        assert "[REDACTED_SECRET]" in raw_disk_text
        assert "Sicilian" in raw_disk_text

    asyncio.run(_run())


# ---------------------------------------------------------------------------
# 2. Structured JSON Logging with Trace Correlation Tests
# ---------------------------------------------------------------------------


def test_structured_json_logger_emits_valid_json_with_trace_and_redaction():
    exporter = InMemorySpanExporter()
    provider = configure_tracing(
        service_name="chess-coach-test",
        exporter=exporter,
        set_global_provider=False,
    )
    tracer = provider.get_tracer("test")

    buffer = io.StringIO()
    logger = get_structured_logger(
        "chess_coach_agent.test_json_logger",
        stream=buffer,
        level=logging.INFO,
    )

    with tracer.start_as_current_span("test_parent_span") as span:
        span_ctx = span.get_span_context()
        expected_trace_id = f"{span_ctx.trace_id:032x}"
        expected_span_id = f"{span_ctx.span_id:016x}"

        logger.info(
            "User email alice@example.com requested FEN analysis",
            extra={
                "event": "tool_intent",
                "agent_name": "position_analyzer_agent",
                "session_id": "sess-99",
                "secret_token": "sk-syntheticSecretToken1234567890",
            },
        )

    lines = [line for line in buffer.getvalue().splitlines() if line.strip()]
    assert len(lines) == 1
    record = json.loads(lines[0])

    assert record["level"] == "INFO"
    assert record["event"] == "tool_intent"
    assert record["agent_name"] == "position_analyzer_agent"
    assert record["session_id"] == "sess-99"
    assert record["trace_id"] == expected_trace_id
    assert record["span_id"] == expected_span_id
    assert "timestamp" in record
    assert "alice@example.com" not in record["message"]
    assert "[REDACTED_EMAIL]" in record["message"]
    assert record["secret_token"] == "[REDACTED_SECRET]"


# ---------------------------------------------------------------------------
# 3. Intent vs. Outcome Capture & Linked OTel Spans Tests
# ---------------------------------------------------------------------------


def test_observability_plugin_captures_intent_outcome_and_linked_spans():
    exporter = InMemorySpanExporter()
    provider = configure_tracing(
        service_name="chess-coach-test",
        exporter=exporter,
        set_global_provider=False,
    )
    buffer = io.StringIO()
    logger = get_structured_logger(
        "chess_coach_agent.test_plugin_logger",
        stream=buffer,
        level=logging.INFO,
    )
    plugin = AgentObservabilityPlugin(logger=logger, tracer_provider=provider)

    root_mock = SimpleNamespace(name="chess_coach_coordinator")
    sub_mock = SimpleNamespace(name="position_analyzer_agent")
    tool_mock = SimpleNamespace(name="evaluate_chess_position")
    err_tool_mock = SimpleNamespace(name="broken_tool")

    root_ctx = SimpleNamespace(
        agent_name="chess_coach_coordinator",
        session=SimpleNamespace(id="sess-trace-1"),
    )
    sub_ctx = SimpleNamespace(
        agent_name="position_analyzer_agent",
        session=SimpleNamespace(id="sess-trace-1"),
    )

    async def _run() -> None:
        # Root agent turn starts
        await plugin.before_agent_callback(agent=root_mock, callback_context=root_ctx)
        # Sub-agent delegation starts inside root turn
        await plugin.before_agent_callback(agent=sub_mock, callback_context=sub_ctx)

        # Tool 1: succeeds
        tool_args = {
            "fen": "rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1",
            "note": "contact bob@example.com",
        }
        await plugin.before_tool_callback(
            tool=tool_mock, tool_args=tool_args, tool_context=sub_ctx
        )
        await plugin.after_tool_callback(
            tool=tool_mock,
            tool_args=tool_args,
            tool_context=sub_ctx,
            result={"status": "success", "legal_move_count": 20},
        )

        # Tool 2: raises exception handled by on_tool_error_callback
        await plugin.before_tool_callback(
            tool=err_tool_mock, tool_args={"x": 1}, tool_context=sub_ctx
        )
        await plugin.on_tool_error_callback(
            tool=err_tool_mock,
            tool_args={"x": 1},
            tool_context=sub_ctx,
            error=RuntimeError("boom for alice@example.com"),
        )

        # Sub-agent and root agent finish
        await plugin.after_agent_callback(agent=sub_mock, callback_context=sub_ctx)
        await plugin.after_agent_callback(agent=root_mock, callback_context=root_ctx)

    asyncio.run(_run())

    # Verify JSON logs contain intent + outcome with latency_ms, status, and redaction
    records = [json.loads(line) for line in buffer.getvalue().splitlines() if line.strip()]
    events = [r["event"] for r in records]
    assert "agent_intent" in events
    assert "agent_outcome" in events
    assert events.count("tool_intent") == 2
    assert events.count("tool_outcome") == 2

    tool_intent_log = next(
        r for r in records if r["event"] == "tool_intent" and r["tool_name"] == "evaluate_chess_position"
    )
    assert "bob@example.com" not in json.dumps(tool_intent_log)
    assert "[REDACTED_EMAIL]" in tool_intent_log["tool_args"]["note"]
    assert tool_intent_log["trace_id"] != ""
    assert tool_intent_log["span_id"] != ""

    tool_success_log = next(
        r for r in records if r["event"] == "tool_outcome" and r["tool_name"] == "evaluate_chess_position"
    )
    assert tool_success_log["status"] == "success"
    assert isinstance(tool_success_log["latency_ms"], float)
    assert tool_success_log["latency_ms"] >= 0.0
    assert tool_success_log["trace_id"] == tool_intent_log["trace_id"]
    assert tool_success_log["span_id"] == tool_intent_log["span_id"]

    tool_error_log = next(
        r for r in records if r["event"] == "tool_outcome" and r["tool_name"] == "broken_tool"
    )
    assert tool_error_log["status"] == "error"
    assert tool_error_log["error_type"] == "RuntimeError"
    assert "alice@example.com" not in tool_error_log["error_message"]
    assert "[REDACTED_EMAIL]" in tool_error_log["error_message"]

    # Verify OpenTelemetry parent -> child span linkage
    spans = {span.name: span for span in exporter.get_finished_spans()}
    assert {
        "agent.chess_coach_coordinator",
        "agent.position_analyzer_agent",
        "tool.evaluate_chess_position",
        "tool.broken_tool",
    }.issubset(spans.keys())

    root_span = spans["agent.chess_coach_coordinator"]
    sub_span = spans["agent.position_analyzer_agent"]
    tool_span = spans["tool.evaluate_chess_position"]
    err_span = spans["tool.broken_tool"]

    assert sub_span.context.trace_id == root_span.context.trace_id
    assert sub_span.parent is not None
    assert sub_span.parent.span_id == root_span.context.span_id

    assert tool_span.context.trace_id == root_span.context.trace_id
    assert tool_span.parent is not None
    assert tool_span.parent.span_id == sub_span.context.span_id

    assert err_span.status.status_code == StatusCode.ERROR


def test_app_wires_observability_plugin_and_no_print_statements():
    assert any(isinstance(p, AgentObservabilityPlugin) for p in app.plugins)

    package_dir = Path(__file__).resolve().parent.parent / "chess_coach_agent"
    for py_file in package_dir.rglob("*.py"):
        content = py_file.read_text(encoding="utf-8")
        assert "print(" not in content, f"Unexpected print() found in {py_file}"
