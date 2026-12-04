"""Google ADK multi-agent AI Chess Coaching package."""

from chess_coach_agent.agent import (
    app,
    curriculum_tutor_agent,
    events_compaction_config,
    position_analyzer_agent,
    root_agent,
    study_plan_agent,
)
from chess_coach_agent.memory import (
    LocalJsonMemoryService,
    get_memory_service,
    get_session_service,
    save_learner_note,
    schedule_async_memory_consolidation,
)
from chess_coach_agent.plugins.observability import (
    AgentObservabilityPlugin,
    configure_tracing,
    get_structured_logger,
)
from chess_coach_agent.plugins.pii_redaction import redact_pii
from chess_coach_agent.secrets import get_gemini_api_key

__all__ = [
    "AgentObservabilityPlugin",
    "LocalJsonMemoryService",
    "app",
    "configure_tracing",
    "curriculum_tutor_agent",
    "events_compaction_config",
    "get_gemini_api_key",
    "get_memory_service",
    "get_session_service",
    "get_structured_logger",
    "position_analyzer_agent",
    "redact_pii",
    "root_agent",
    "save_learner_note",
    "schedule_async_memory_consolidation",
    "study_plan_agent",
]
