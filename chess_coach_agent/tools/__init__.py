"""Schema-validated chess coaching tools for the Google ADK backend."""

from chess_coach_agent.tools.chess_tools import (
    ChapterHintInput,
    ChapterHintResult,
    EvaluatePositionInput,
    EvaluatePositionResult,
    ResetProgressInput,
    ResetProgressResult,
    StudyPlanInput,
    StudyPlanResult,
    ToolErrorResponse,
    evaluate_chess_position,
    generate_personalized_study_plan,
    get_curriculum_chapter_hint,
    reset_learner_progress,
)

__all__ = [
    "ChapterHintInput",
    "ChapterHintResult",
    "EvaluatePositionInput",
    "EvaluatePositionResult",
    "ResetProgressInput",
    "ResetProgressResult",
    "StudyPlanInput",
    "StudyPlanResult",
    "ToolErrorResponse",
    "evaluate_chess_position",
    "generate_personalized_study_plan",
    "get_curriculum_chapter_hint",
    "reset_learner_progress",
]
