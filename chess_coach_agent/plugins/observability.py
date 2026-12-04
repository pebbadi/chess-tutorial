"""Structured JSON logging, OpenTelemetry tracing, and intent/outcome ADK plugin.

Provides:
- `get_structured_logger(...)`: Single-line JSON logger using `python-json-logger`
  that automatically enriches every log record with `timestamp`, `level`, `event`,
  `agent_name`, `session_id`, `trace_id`, `span_id`, and PII-redacted payload fields.
- `configure_tracing(...)`: OpenTelemetry `TracerProvider` factory supporting OTLP
  export (`OTEL_EXPORTER_OTLP_ENDPOINT`), optional Google Cloud Trace
  (`OTEL_TO_CLOUD=TRUE`), and local `InMemorySpanExporter` / `ConsoleSpanExporter`.
- `AgentObservabilityPlugin(BasePlugin)`: ADK plugin that correlates linked
  parent/child OTel spans across root agent -> sub-agent -> model -> tool calls
  and logs explicit `*_intent` (before) and `*_outcome` (after, with `status`
  and `latency_ms`) events.
"""

from __future__ import annotations

import logging
import os
import sys
import time
from dataclasses import dataclass
from datetime import datetime, timezone
from typing import Any, TextIO

from google.adk.agents.base_agent import BaseAgent
from google.adk.agents.callback_context import CallbackContext
from google.adk.models.llm_request import LlmRequest
from google.adk.models.llm_response import LlmResponse
from google.adk.plugins.base_plugin import BasePlugin
from google.adk.tools import BaseTool, ToolContext
from google.genai import types as genai_types
from opentelemetry import context as otel_context
from opentelemetry import trace
from opentelemetry.sdk.resources import Resource
from opentelemetry.sdk.trace import TracerProvider
from opentelemetry.sdk.trace.export import (
    BatchSpanProcessor,
    ConsoleSpanExporter,
    SimpleSpanProcessor,
    SpanExporter,
)
from opentelemetry.trace import Span, Status, StatusCode, Tracer
from pythonjsonlogger.json import JsonFormatter

from chess_coach_agent.plugins.pii_redaction import redact_pii

# ---------------------------------------------------------------------------
# Trace Context Helpers
# ---------------------------------------------------------------------------


def _current_trace_and_span_ids() -> tuple[str, str]:
    """Return hex `(trace_id, span_id)` for the active OpenTelemetry span."""
    span = trace.get_current_span()
    span_ctx = span.get_span_context() if span is not None else None
    if span_ctx is not None and span_ctx.is_valid:
        return f"{span_ctx.trace_id:032x}", f"{span_ctx.span_id:016x}"
    return "", ""


def _extract_session_id(ctx: Any) -> str:
    """Safely extract `session_id` from an ADK CallbackContext or ToolContext."""
    session = getattr(ctx, "session", None)
    if session is not None and getattr(session, "id", None):
        return str(session.id)
    invocation_ctx = getattr(ctx, "_invocation_context", None)
    if invocation_ctx is not None:
        inv_session = getattr(invocation_ctx, "session", None)
        if inv_session is not None and getattr(inv_session, "id", None):
            return str(inv_session.id)
    direct = getattr(ctx, "session_id", None)
    return str(direct) if direct else ""


def _extract_agent_name(ctx: Any, fallback: str = "chess_coach_agent") -> str:
    name = getattr(ctx, "agent_name", None)
    return str(name) if name else fallback


# ---------------------------------------------------------------------------
# Structured JSON Logging
# ---------------------------------------------------------------------------


class PiiRedactingJsonFormatter(JsonFormatter):
    """Single-line JSON formatter with OTel trace correlation and PII redaction."""

    def add_fields(
        self,
        log_data: dict[str, Any],
        record: logging.LogRecord,
        message_dict: dict[str, Any],
    ) -> None:
        super().add_fields(log_data, record, message_dict)

        active_trace_id, active_span_id = _current_trace_and_span_ids()

        log_data["timestamp"] = datetime.now(timezone.utc).isoformat()
        log_data["level"] = record.levelname
        log_data["event"] = getattr(record, "event", None) or log_data.get("event") or "log"
        log_data["agent_name"] = (
            getattr(record, "agent_name", None)
            or log_data.get("agent_name")
            or "chess_coach_agent"
        )
        log_data["session_id"] = (
            getattr(record, "session_id", None)
            or log_data.get("session_id")
            or ""
        )
        log_data["trace_id"] = (
            getattr(record, "trace_id", None)
            or log_data.get("trace_id")
            or active_trace_id
        )
        log_data["span_id"] = (
            getattr(record, "span_id", None)
            or log_data.get("span_id")
            or active_span_id
        )

        # Recursively scrub every field before JSON serialization
        for key in list(log_data.keys()):
            log_data[key] = redact_pii(log_data[key])


def get_structured_logger(
    name: str = "chess_coach_agent.observability",
    *,
    stream: TextIO | None = None,
    level: int = logging.INFO,
) -> logging.Logger:
    """Return a logger configured to emit PII-redacted single-line JSON records."""
    logger = logging.getLogger(name)
    logger.setLevel(level)
    logger.propagate = False

    if stream is not None:
        # Dedicated stream (e.g., StringIO in tests): replace existing handlers cleanly.
        logger.handlers.clear()
        handler = logging.StreamHandler(stream)
        handler.setFormatter(PiiRedactingJsonFormatter())
        logger.addHandler(handler)
    elif not logger.handlers:
        handler = logging.StreamHandler(sys.stdout)
        handler.setFormatter(PiiRedactingJsonFormatter())
        logger.addHandler(handler)

    return logger


# ---------------------------------------------------------------------------
# OpenTelemetry Distributed Tracing Configuration
# ---------------------------------------------------------------------------


def configure_tracing(
    service_name: str = "chess-coach-agent",
    *,
    exporter: SpanExporter | None = None,
    use_console: bool = False,
    set_global_provider: bool = True,
) -> TracerProvider:
    """Configure an OpenTelemetry `TracerProvider` for distributed tracing.

    Exporter selection priority:
    1. Explicit `exporter` argument (e.g., `InMemorySpanExporter` for tests).
    2. OTLP HTTP/gRPC exporter when `OTEL_EXPORTER_OTLP_ENDPOINT` is set.
    3. Google Cloud Trace exporter when `OTEL_TO_CLOUD=TRUE` (if installed).
    4. `ConsoleSpanExporter` when `use_console=True` or `OTEL_CONSOLE_EXPORT=TRUE`.
    """
    resource = Resource.create({"service.name": service_name})
    provider = TracerProvider(resource=resource)

    if exporter is not None:
        provider.add_span_processor(SimpleSpanProcessor(exporter))
    else:
        otlp_endpoint = os.getenv("OTEL_EXPORTER_OTLP_ENDPOINT", "").strip()
        otel_to_cloud = os.getenv("OTEL_TO_CLOUD", "FALSE").strip().upper() == "TRUE"
        console_env = os.getenv("OTEL_CONSOLE_EXPORT", "FALSE").strip().upper() == "TRUE"

        if otlp_endpoint:
            from opentelemetry.exporter.otlp.proto.http.trace_exporter import (
                OTLPSpanExporter,
            )

            provider.add_span_processor(
                BatchSpanProcessor(OTLPSpanExporter(endpoint=otlp_endpoint))
            )
        elif otel_to_cloud:
            try:
                from opentelemetry.exporter.cloud_trace import (  # type: ignore[import-not-found]
                    CloudTraceSpanExporter,
                )

                provider.add_span_processor(
                    BatchSpanProcessor(CloudTraceSpanExporter())
                )
            except ImportError:
                provider.add_span_processor(SimpleSpanProcessor(ConsoleSpanExporter()))
        elif use_console or console_env:
            provider.add_span_processor(SimpleSpanProcessor(ConsoleSpanExporter()))

    if set_global_provider:
        trace.set_tracer_provider(provider)

    return provider


# ---------------------------------------------------------------------------
# Intent vs. Outcome Capture ADK Plugin
# ---------------------------------------------------------------------------


@dataclass
class _ActiveSpanFrame:
    """Tracks an open OpenTelemetry span, its context token, and start timestamp."""

    span: Span
    context_token: Any
    start_time: float


class AgentObservabilityPlugin(BasePlugin):
    """ADK plugin capturing linked OTel spans and structured intent/outcome JSON logs.

    Logs explicit `agent_intent` / `model_intent` / `tool_intent` records before
    execution and `agent_outcome` / `model_outcome` / `tool_outcome` records after
    execution (including `status` and `latency_ms`), with all payloads scrubbed
    through `redact_pii`.
    """

    def __init__(
        self,
        name: str = "agent_observability_plugin",
        *,
        logger: logging.Logger | None = None,
        tracer: Tracer | None = None,
        tracer_provider: TracerProvider | None = None,
    ) -> None:
        super().__init__(name=name)
        self._logger = logger or get_structured_logger()
        if tracer is not None:
            self._tracer = tracer
        elif tracer_provider is not None:
            self._tracer = tracer_provider.get_tracer("chess_coach_agent")
        else:
            self._tracer = trace.get_tracer("chess_coach_agent")

        self._agent_frames: list[_ActiveSpanFrame] = []
        self._model_frames: list[_ActiveSpanFrame] = []
        self._tool_frames: list[_ActiveSpanFrame] = []

    def _start_frame(
        self,
        span_name: str,
        attributes: dict[str, Any],
        stack: list[_ActiveSpanFrame],
    ) -> _ActiveSpanFrame:
        span = self._tracer.start_span(span_name, attributes=attributes)
        ctx = trace.set_span_in_context(span)
        token = otel_context.attach(ctx)
        frame = _ActiveSpanFrame(
            span=span,
            context_token=token,
            start_time=time.perf_counter(),
        )
        stack.append(frame)
        return frame

    def _finish_frame(
        self,
        stack: list[_ActiveSpanFrame],
        *,
        status: str,
        error: Exception | None = None,
        extra_attributes: dict[str, Any] | None = None,
    ) -> float:
        if not stack:
            return 0.0
        frame = stack.pop()
        latency_ms = round((time.perf_counter() - frame.start_time) * 1000.0, 2)
        frame.span.set_attribute("outcome.status", status)
        frame.span.set_attribute("outcome.latency_ms", latency_ms)
        if extra_attributes:
            for k, v in extra_attributes.items():
                if v is not None:
                    frame.span.set_attribute(k, v)
        if error is not None:
            frame.span.record_exception(error)
            frame.span.set_status(Status(StatusCode.ERROR, str(redact_pii(str(error)))))
        elif status == "error":
            frame.span.set_status(Status(StatusCode.ERROR))
        else:
            frame.span.set_status(Status(StatusCode.OK))
        frame.span.end()
        otel_context.detach(frame.context_token)
        return latency_ms

    def _emit_log(
        self,
        *,
        level: int,
        event: str,
        agent_name: str,
        session_id: str,
        message: str,
        **payload: Any,
    ) -> None:
        trace_id, span_id = _current_trace_and_span_ids()
        extra = {
            "event": event,
            "agent_name": agent_name,
            "session_id": session_id,
            "trace_id": trace_id,
            "span_id": span_id,
            **redact_pii(payload),
        }
        self._logger.log(level, str(redact_pii(message)), extra=extra)

    # -- Agent lifecycle ----------------------------------------------------

    async def before_agent_callback(
        self,
        *,
        agent: BaseAgent,
        callback_context: CallbackContext,
    ) -> genai_types.Content | None:
        agent_name = getattr(agent, "name", None) or _extract_agent_name(callback_context)
        session_id = _extract_session_id(callback_context)

        self._start_frame(
            span_name=f"agent.{agent_name}",
            attributes={
                "agent.name": agent_name,
                "session.id": session_id,
            },
            stack=self._agent_frames,
        )
        self._emit_log(
            level=logging.INFO,
            event="agent_intent",
            agent_name=agent_name,
            session_id=session_id,
            message=f"Starting agent turn for {agent_name}",
            intended_action=f"run_agent:{agent_name}",
        )
        return None

    async def after_agent_callback(
        self,
        *,
        agent: BaseAgent,
        callback_context: CallbackContext,
    ) -> genai_types.Content | None:
        agent_name = getattr(agent, "name", None) or _extract_agent_name(callback_context)
        session_id = _extract_session_id(callback_context)

        latency_ms = (
            round((time.perf_counter() - self._agent_frames[-1].start_time) * 1000.0, 2)
            if self._agent_frames
            else 0.0
        )
        self._emit_log(
            level=logging.INFO,
            event="agent_outcome",
            agent_name=agent_name,
            session_id=session_id,
            message=f"Completed agent turn for {agent_name}",
            status="success",
            latency_ms=latency_ms,
        )
        self._finish_frame(self._agent_frames, status="success")
        return None

    # -- Model lifecycle ----------------------------------------------------

    async def before_model_callback(
        self,
        *,
        callback_context: CallbackContext,
        llm_request: LlmRequest,
    ) -> LlmResponse | None:
        agent_name = _extract_agent_name(callback_context)
        session_id = _extract_session_id(callback_context)
        model_name = str(getattr(llm_request, "model", None) or "unknown_model")

        self._start_frame(
            span_name=f"model.{model_name}",
            attributes={
                "agent.name": agent_name,
                "session.id": session_id,
                "llm.model": model_name,
            },
            stack=self._model_frames,
        )
        self._emit_log(
            level=logging.INFO,
            event="agent_intent",
            agent_name=agent_name,
            session_id=session_id,
            message=f"Invoking model {model_name}",
            intended_action=f"call_model:{model_name}",
            model_name=model_name,
        )
        return None

    async def after_model_callback(
        self,
        *,
        callback_context: CallbackContext,
        llm_response: LlmResponse,
    ) -> LlmResponse | None:
        agent_name = _extract_agent_name(callback_context)
        session_id = _extract_session_id(callback_context)
        error_code = getattr(llm_response, "error_code", None)
        status = "error" if error_code else "success"

        latency_ms = (
            round((time.perf_counter() - self._model_frames[-1].start_time) * 1000.0, 2)
            if self._model_frames
            else 0.0
        )
        self._emit_log(
            level=logging.ERROR if status == "error" else logging.INFO,
            event="agent_outcome",
            agent_name=agent_name,
            session_id=session_id,
            message=f"Model call completed with status={status}",
            status=status,
            latency_ms=latency_ms,
            error_code=error_code,
        )
        self._finish_frame(self._model_frames, status=status)
        return None

    # -- Tool lifecycle -----------------------------------------------------

    async def before_tool_callback(
        self,
        *,
        tool: BaseTool,
        tool_args: dict[str, Any],
        tool_context: ToolContext,
    ) -> dict[str, Any] | None:
        tool_name = getattr(tool, "name", "unknown_tool")
        agent_name = _extract_agent_name(tool_context)
        session_id = _extract_session_id(tool_context)

        self._start_frame(
            span_name=f"tool.{tool_name}",
            attributes={
                "agent.name": agent_name,
                "session.id": session_id,
                "tool.name": tool_name,
            },
            stack=self._tool_frames,
        )
        self._emit_log(
            level=logging.INFO,
            event="tool_intent",
            agent_name=agent_name,
            session_id=session_id,
            message=f"Invoking tool {tool_name}",
            intended_action=f"call_tool:{tool_name}",
            tool_name=tool_name,
            tool_args=redact_pii(tool_args),
        )
        return None

    async def after_tool_callback(
        self,
        *,
        tool: BaseTool,
        tool_args: dict[str, Any],
        tool_context: ToolContext,
        result: dict[str, Any],
    ) -> dict[str, Any] | None:
        tool_name = getattr(tool, "name", "unknown_tool")
        agent_name = _extract_agent_name(tool_context)
        session_id = _extract_session_id(tool_context)
        status = (
            "error"
            if isinstance(result, dict) and result.get("status") == "error"
            else "success"
        )

        latency_ms = (
            round((time.perf_counter() - self._tool_frames[-1].start_time) * 1000.0, 2)
            if self._tool_frames
            else 0.0
        )
        self._emit_log(
            level=logging.WARNING if status == "error" else logging.INFO,
            event="tool_outcome",
            agent_name=agent_name,
            session_id=session_id,
            message=f"Tool {tool_name} finished with status={status}",
            tool_name=tool_name,
            status=status,
            latency_ms=latency_ms,
            outcome=redact_pii(result),
        )
        self._finish_frame(
            self._tool_frames,
            status=status,
            extra_attributes={"tool.name": tool_name},
        )
        return None

    async def on_tool_error_callback(
        self,
        *,
        tool: BaseTool,
        tool_args: dict[str, Any],
        tool_context: ToolContext,
        error: Exception,
    ) -> dict[str, Any] | None:
        tool_name = getattr(tool, "name", "unknown_tool")
        agent_name = _extract_agent_name(tool_context)
        session_id = _extract_session_id(tool_context)

        latency_ms = (
            round((time.perf_counter() - self._tool_frames[-1].start_time) * 1000.0, 2)
            if self._tool_frames
            else 0.0
        )
        self._emit_log(
            level=logging.ERROR,
            event="tool_outcome",
            agent_name=agent_name,
            session_id=session_id,
            message=f"Tool {tool_name} raised {type(error).__name__}",
            tool_name=tool_name,
            status="error",
            latency_ms=latency_ms,
            error_type=type(error).__name__,
            error_message=str(redact_pii(str(error))),
        )
        self._finish_frame(
            self._tool_frames,
            status="error",
            error=error,
            extra_attributes={"tool.name": tool_name},
        )
        return None
