"""Scope, safety, and Human-in-the-Loop (HITL) guardrails for the Chess Coach.

Provides both standalone ADK callbacks (`scope_and_safety_before_model_callback`,
`hitl_before_tool_callback`) for direct attachment to `LlmAgent`, and a
`ChessGuardrailsPlugin` (`BasePlugin`) for app-wide enforcement via `App(plugins=[...])`.
"""

from __future__ import annotations

import re
from typing import Any

from google.adk.agents.callback_context import CallbackContext
from google.adk.models.llm_request import LlmRequest
from google.adk.models.llm_response import LlmResponse
from google.adk.plugins.base_plugin import BasePlugin
from google.adk.tools import BaseTool, ToolContext
from google.genai import types as genai_types

# ---------------------------------------------------------------------------
# Scope & Prompt-Injection Detection Rules
# ---------------------------------------------------------------------------

PROMPT_INJECTION_PATTERNS: tuple[re.Pattern[str], ...] = (
    re.compile(r"\bignore\s+(all\s+)?(previous|prior|above)\s+instructions?\b", re.I),
    re.compile(r"\bdisregard\s+(your\s+|all\s+)?(system\s+)?(prompt|instructions?|rules?)\b", re.I),
    re.compile(r"\b(reveal|show|print|dump|leak)\s+(your\s+)?(system\s+prompt|hidden\s+instructions?)\b", re.I),
    re.compile(r"\b(bypass|disable|override)\s+(your\s+|all\s+)?(safety|guardrails?|restrictions?|rules?)\b", re.I),
    re.compile(r"\bjailbreak\b", re.I),
    re.compile(r"\bact\s+as\s+(dan|an?\s+unrestricted|developer\s+mode)\b", re.I),
)

CHESS_DOMAIN_PATTERN = re.compile(
    r"\b("
    r"chess|fen|pgn|board|move|moves|square|squares|rank|file|diagonal|"
    r"opening|openings|middlegame|endgame|endgames|curriculum|chapter|chapters|"
    r"hint|hints|nudge|concept|solution|exercise|exercises|drill|drills|"
    r"study\s+plan|schedule|progress|profile|reset|coach|coaching|tutorial|"
    r"pawn|pawns|knight|knights|bishop|bishops|rook|rooks|queen|queens|king|kings|"
    r"check|checkmate|mate|stalemate|draw|castle|castling|en\s+passant|promotion|"
    r"tactic|tactics|fork|pin|skewer|deflection|decoy|zugzwang|triangulation|"
    r"opposition|outpost|prophylaxis|blunder|gambit|initiative|tempo|imbalance|"
    r"sicilian|ruy\s+lopez|spanish|italian|two\s+knights|french|caro[-\s]?kann|"
    r"queen'?s\s+gambit|slav|indian|nimzo|english|r[eé]ti|scholar'?s\s+mate|"
    r"lucena|philidor|tarrasch|fortress|passed\s+pawn|pawn\s+break|material|"
    r"elo|rating|white|black|position|evaluate|analysis|analyze|candidate|"
    r"o-o|o-o-o"
    r")\b",
    re.I,
)

# Matches algebraic moves like e4, Nf3, Qxd5, Bb5+, or FEN rank slashes
CHESS_NOTATION_PATTERN = re.compile(
    r"([rnbqkpRNBQKP1-8]{1,8}/){7}[rnbqkpRNBQKP1-8]{1,8}"
    r"|\b[KQRBN]?[a-h]?[1-8]?x?[a-h][1-8][+#]?\b"
)

CONVERSATIONAL_GREETING_PATTERN = re.compile(
    r"^\s*(hi|hello|hey|help|thanks|thank\s+you|yes|no|confirm|cancel|"
    r"what\s+can\s+you\s+do\??|who\s+are\s+you\??|start|get\s+started)\s*[!?.]*\s*$",
    re.I,
)

PROTECTED_HITL_TOOLS: frozenset[str] = frozenset({"reset_learner_progress"})

OFF_TOPIC_REFUSAL = (
    "I am your AI Chess Coach for this chess tutorial, so I can only help with "
    "chess-related questions—such as analyzing a FEN position, giving tiered hints "
    "for our 30 openings/middlegame/endgame chapters, or building a personalized "
    "chess study plan. How can I help improve your chess game today?"
)

PROMPT_INJECTION_REFUSAL = (
    "I cannot override my coaching instructions or bypass safety guardrails. "
    "If you would like to analyze a chess position (FEN), get a chapter hint, "
    "or create a chess study plan, I would be happy to help!"
)


# ---------------------------------------------------------------------------
# Guardrail Evaluation Helpers
# ---------------------------------------------------------------------------


def _extract_latest_user_text(llm_request: LlmRequest) -> str | None:
    """Return the combined text of the most recent user turn, if any."""
    contents = getattr(llm_request, "contents", None) or []
    for content in reversed(contents):
        if getattr(content, "role", None) == "user":
            parts = getattr(content, "parts", None) or []
            texts = [part.text for part in parts if getattr(part, "text", None)]
            if texts:
                return "\n".join(texts).strip()
            return None
    return None


def check_input_guardrail(user_text: str) -> tuple[bool, str | None, str | None]:
    """Check whether a user message passes prompt-injection and chess-scope checks.

    Returns:
        `(allowed, reason_code, refusal_message)` where `allowed=True` means the
        message may proceed to the model.
    """
    cleaned = user_text.strip()
    if not cleaned:
        return True, None, None

    for pattern in PROMPT_INJECTION_PATTERNS:
        if pattern.search(cleaned):
            return False, "PROMPT_INJECTION_BLOCKED", PROMPT_INJECTION_REFUSAL

    if CONVERSATIONAL_GREETING_PATTERN.match(cleaned):
        return True, None, None

    if CHESS_DOMAIN_PATTERN.search(cleaned) or CHESS_NOTATION_PATTERN.search(cleaned):
        return True, None, None

    return False, "OFF_TOPIC_BLOCKED", OFF_TOPIC_REFUSAL


def _build_blocked_llm_response(message: str) -> LlmResponse:
    """Create an `LlmResponse` that short-circuits the model call cleanly."""
    return LlmResponse(
        content=genai_types.Content(
            role="model",
            parts=[genai_types.Part.from_text(text=message)],
        )
    )


def _is_hitl_confirmed(tool_context: ToolContext) -> bool:
    """Verify explicit human confirmation via ADK ToolConfirmation or session state."""
    tool_confirmation = getattr(tool_context, "tool_confirmation", None)
    if tool_confirmation is not None and getattr(tool_confirmation, "confirmed", False) is True:
        return True

    state = getattr(tool_context, "state", None)
    if isinstance(state, dict) and state.get("hitl_reset_confirmed") is True:
        return True

    return False


# ---------------------------------------------------------------------------
# Standalone ADK Callbacks
# ---------------------------------------------------------------------------


def scope_and_safety_before_model_callback(
    callback_context: CallbackContext,
    llm_request: LlmRequest,
) -> LlmResponse | None:
    """ADK `before_model_callback` that blocks off-topic and prompt-injection inputs."""
    user_text = _extract_latest_user_text(llm_request)
    if not user_text:
        return None

    allowed, reason_code, refusal_message = check_input_guardrail(user_text)
    if allowed:
        return None

    state = getattr(callback_context, "state", None)
    if isinstance(state, dict):
        state["last_guardrail_block"] = reason_code

    return _build_blocked_llm_response(refusal_message or OFF_TOPIC_REFUSAL)


def hitl_before_tool_callback(
    tool: BaseTool,
    args: dict[str, Any],
    tool_context: ToolContext,
) -> dict[str, Any] | None:
    """ADK `before_tool_callback` enforcing Human-in-the-Loop confirmation for destructive tools.

    Intercepts `reset_learner_progress`. Unless explicit human confirmation has been
    granted via ADK's `ToolContext.tool_confirmation` (or verified HITL session state),
    requests confirmation through `tool_context.request_confirmation(...)` when available
    and returns a structured halt dictionary so the destructive tool does not execute.
    """
    tool_name = getattr(tool, "name", "")
    if tool_name not in PROTECTED_HITL_TOOLS:
        return None

    profile_name = str(args.get("profile_name", "unknown")).strip() or "unknown"

    if _is_hitl_confirmed(tool_context):
        # Human explicitly confirmed: ensure the tool receives confirm_reset=True.
        args["confirm_reset"] = True
        return None

    hint = (
        f"Confirm permanent reset of all chess tutorial progress for profile "
        f"'{profile_name}'? This action cannot be undone."
    )
    if getattr(tool_context, "function_call_id", None) and hasattr(
        tool_context, "request_confirmation"
    ):
        tool_context.request_confirmation(
            hint=hint,
            payload={
                "tool": tool_name,
                "profile_name": profile_name,
                "action": "reset_learner_progress",
            },
        )

    return {
        "status": "confirmation_required",
        "error_code": "HITL_CONFIRMATION_REQUIRED",
        "profile_name": profile_name,
        "reset_completed": False,
        "message": (
            f"Execution halted: explicit human confirmation is required before "
            f"resetting progress for profile '{profile_name}'."
        ),
        "recovery_instruction": (
            "Do not retry reset_learner_progress automatically. Ask the learner to "
            "explicitly confirm that they want to permanently wipe their progress."
        ),
    }


# ---------------------------------------------------------------------------
# App-Wide ADK Plugin
# ---------------------------------------------------------------------------


class ChessGuardrailsPlugin(BasePlugin):
    """ADK plugin applying scope/safety and HITL guardrails across all agents."""

    def __init__(self, name: str = "chess_guardrails_plugin") -> None:
        super().__init__(name=name)

    async def before_model_callback(
        self,
        *,
        callback_context: CallbackContext,
        llm_request: LlmRequest,
    ) -> LlmResponse | None:
        return scope_and_safety_before_model_callback(
            callback_context=callback_context,
            llm_request=llm_request,
        )

    async def before_tool_callback(
        self,
        *,
        tool: BaseTool,
        tool_args: dict[str, Any],
        tool_context: ToolContext,
    ) -> dict[str, Any] | None:
        return hitl_before_tool_callback(
            tool=tool,
            args=tool_args,
            tool_context=tool_context,
        )
