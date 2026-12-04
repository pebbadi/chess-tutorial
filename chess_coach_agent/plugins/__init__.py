"""ADK guardrail, PII redaction, and observability plugins for the AI Chess Coach."""

from chess_coach_agent.plugins.guardrails import (
    ChessGuardrailsPlugin,
    check_input_guardrail,
    hitl_before_tool_callback,
    scope_and_safety_before_model_callback,
)
from chess_coach_agent.plugins.observability import (
    AgentObservabilityPlugin,
    PiiRedactingJsonFormatter,
    configure_tracing,
    get_structured_logger,
)
from chess_coach_agent.plugins.pii_redaction import redact_pii, redact_string

__all__ = [
    "AgentObservabilityPlugin",
    "ChessGuardrailsPlugin",
    "PiiRedactingJsonFormatter",
    "check_input_guardrail",
    "configure_tracing",
    "get_structured_logger",
    "hitl_before_tool_callback",
    "redact_pii",
    "redact_string",
    "scope_and_safety_before_model_callback",
]
