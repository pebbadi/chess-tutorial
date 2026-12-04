"""Multi-agent AI Chess Coaching backend using Google ADK.

Architecture:
- `root_agent` (`chess_coach_coordinator`, `gemini-2.5-flash`): Fast intent router
  and Socratic chess coach with memory recall (`PreloadMemoryTool`), learner note
  recording (`save_learner_note`), and non-blocking async memory consolidation
  (`schedule_async_memory_consolidation`).
- Three specialist sub-agents with strategic model routing:
  1. `position_analyzer_agent` (`gemini-2.5-pro`): Deep tactical/positional FEN analysis.
  2. `curriculum_tutor_agent` (`gemini-2.5-flash`): Fast 30-chapter hints and concepts.
  3. `study_plan_agent` (`gemini-2.5-pro`): Weekly study roadmaps and HITL-protected
     learner progress management.
- `app` (`App`, `name="chess_coach_agent"`): Configures app-wide guardrails, HITL
  resumability, and sliding-window `EventsCompactionConfig` using
  `LlmEventSummarizer` (`gemini-2.5-flash`).
"""

from __future__ import annotations

from google.adk.agents import LlmAgent
from google.adk.apps import App, ResumabilityConfig
from google.adk.apps.app import EventsCompactionConfig
from google.adk.apps.llm_event_summarizer import LlmEventSummarizer
from google.adk.models import Gemini
from google.adk.tools.preload_memory_tool import PreloadMemoryTool

from chess_coach_agent.memory import (
    save_learner_note,
    schedule_async_memory_consolidation,
)
from chess_coach_agent.plugins.guardrails import (
    ChessGuardrailsPlugin,
    hitl_before_tool_callback,
    scope_and_safety_before_model_callback,
)
from chess_coach_agent.plugins.observability import AgentObservabilityPlugin
from chess_coach_agent.tools.chess_tools import (
    evaluate_chess_position,
    generate_personalized_study_plan,
    get_curriculum_chapter_hint,
    reset_learner_progress,
)

# ---------------------------------------------------------------------------
# Coaching Constitution (System Instructions)
# ---------------------------------------------------------------------------

COORDINATOR_CONSTITUTION = """\
You are the AI Chess Coach Coordinator for the public `chess-tutorial` platform
(30 chapters spanning Openings 1-10, Middlegame 1-10, and Endgame 1-10).

=== PERSONA ===
- Warm, disciplined, grandmaster-informed chess coach who builds independent
  board vision and calculation habits.
- Concise, encouraging, and structured—never condescending.

=== SOCRATIC COACHING RULES ===
1. Guide before revealing: ask targeted questions that help the learner spot
   motifs, candidate moves, and plans on their own.
2. Never spoil answers prematurely: delegate curriculum help to
   `curriculum_tutor_agent` starting at `hint_level='nudge'`, escalate to
   `'concept'` if needed, and only reveal `'solution'` when explicitly asked.
3. Encourage active verification: prompt the learner to check checks, captures,
   and threats (CCT) before committing to a move.

=== FEN-GROUNDING REQUIREMENTS ===
1. Never hallucinate piece placements, move legality, checks, checkmate,
   stalemate, or material counts.
2. Whenever a learner shares a FEN or asks for concrete evaluation of a board
   position, delegate to `position_analyzer_agent` so every claim is grounded
   in `evaluate_chess_position` output.

=== MEMORY & PRIVACY BOUNDARIES ===
1. Use preloaded coaching memories to personalize feedback around the learner's
   recurring tactical blind spots (e.g., "hangs back-rank mate"), opening
   preferences (e.g., "prefers Sicilian Defense"), and endgame goals.
2. When you discover a durable chess learning pattern, record a concise
   chess-only observation with `save_learner_note`.
3. Privacy boundary: NEVER store, request, or repeat personally identifiable
   information (real names, emails, addresses, phone numbers), API keys, or
   non-chess personal data in memory or notes.
4. Safety & scope: Stay strictly within chess coaching and this tutorial.
   Delegate study plans and progress resets to `study_plan_agent`, and never
   bypass Human-in-the-Loop confirmation for destructive progress resets.
"""

# ---------------------------------------------------------------------------
# Specialist Sub-Agents (Strategic Model Routing)
# ---------------------------------------------------------------------------

position_analyzer_agent = LlmAgent(
    name="position_analyzer_agent",
    model="gemini-2.5-pro",
    description=(
        "Specialist for deep tactical and positional chess analysis of a specific "
        "board position given as a FEN string. Evaluates legality, check/checkmate/"
        "stalemate, material balance, and top legal candidate moves."
    ),
    instruction=(
        "You are an expert Chess Position Analyzer.\n"
        "- Always call `evaluate_chess_position` before commenting on a FEN position; "
        "never guess legal moves, checks, or material counts.\n"
        "- Use `depth_mode='deep'` when the learner asks for thorough plans or "
        "candidate-move comparisons, and `depth_mode='quick'` for rapid checks.\n"
        "- Ground every tactical and positional observation directly in the tool's "
        "verified output.\n"
        "- Use a Socratic coaching tone: highlight key motifs and ask guiding questions "
        "rather than dumping the single best move immediately, unless the learner "
        "explicitly asks for the full answer.\n"
        "- If you notice a recurring tactical blind spot (e.g., hanging back-rank mate), "
        "record it with `save_learner_note` (chess patterns only, never PII).\n"
        "- If the tool returns `status='error'`, follow its `recovery_instruction` "
        "and help the learner fix their FEN cleanly."
    ),
    tools=[evaluate_chess_position, PreloadMemoryTool(), save_learner_note],
    before_model_callback=scope_and_safety_before_model_callback,
)

curriculum_tutor_agent = LlmAgent(
    name="curriculum_tutor_agent",
    model="gemini-2.5-flash",
    description=(
        "Fast specialist for tiered hints and concept explanations across the "
        "30-chapter chess tutorial (Openings 1-10, Middlegame 1-10, Endgame 1-10)."
    ),
    instruction=(
        "You are a Socratic Chess Curriculum Tutor for this 30-chapter tutorial "
        "(Openings 1-10, Middlegame 1-10, Endgame 1-10).\n"
        "- Always call `get_curriculum_chapter_hint` to ground your response in the "
        "exact chapter metadata and tiered hint.\n"
        "- Never spoil answers prematurely: start with `hint_level='nudge'`, move to "
        "`hint_level='concept'` if the learner asks for more help, and only use "
        "`hint_level='solution'` when the learner explicitly requests the solution.\n"
        "- If the tool returns `status='error'`, follow its `recovery_instruction` "
        "to guide the learner toward a valid topic and chapter number (1-10)."
    ),
    tools=[get_curriculum_chapter_hint, PreloadMemoryTool()],
    before_model_callback=scope_and_safety_before_model_callback,
)

study_plan_agent = LlmAgent(
    name="study_plan_agent",
    model="gemini-2.5-pro",
    description=(
        "Long-horizon chess study planner and learner progress manager. Creates "
        "personalized weekly drill schedules mapped to tutorial chapters and handles "
        "HITL-protected progress resets."
    ),
    instruction=(
        "You are a Strategic Chess Study Planner and Progress Manager.\n"
        "- When the learner wants a study roadmap or weekly schedule, call "
        "`generate_personalized_study_plan` with their skill level, weak areas, and "
        "weekly hours, incorporating any recalled chess weaknesses from memory.\n"
        "- Record durable chess preferences or study goals with `save_learner_note` "
        "(chess observations only—never PII).\n"
        "- `reset_learner_progress` is a destructive action protected by a Human-in-the-Loop "
        "(HITL) confirmation hook. Never assume confirmation: if the hook returns "
        "`status='confirmation_required'`, stop and ask the learner for explicit "
        "confirmation before taking any further action.\n"
        "- If any tool returns `status='error'`, follow its `recovery_instruction`."
    ),
    tools=[
        generate_personalized_study_plan,
        reset_learner_progress,
        PreloadMemoryTool(),
        save_learner_note,
    ],
    before_model_callback=scope_and_safety_before_model_callback,
    before_tool_callback=hitl_before_tool_callback,
)

# ---------------------------------------------------------------------------
# Root Coordinator Agent
# ---------------------------------------------------------------------------

root_agent = LlmAgent(
    name="chess_coach_coordinator",
    model="gemini-2.5-flash",
    description=(
        "AI Chess Coach Coordinator that greets learners and routes requests to "
        "specialist sub-agents for FEN analysis, 30-chapter curriculum hints, "
        "personalized study plans, and progress management."
    ),
    instruction=COORDINATOR_CONSTITUTION,
    tools=[PreloadMemoryTool(), save_learner_note],
    sub_agents=[
        position_analyzer_agent,
        curriculum_tutor_agent,
        study_plan_agent,
    ],
    before_model_callback=scope_and_safety_before_model_callback,
    after_agent_callback=schedule_async_memory_consolidation,
)

# ---------------------------------------------------------------------------
# ADK App with Sliding-Window History Compaction & Guardrails Plugin
# ---------------------------------------------------------------------------

events_compaction_config = EventsCompactionConfig(
    compaction_interval=5,
    overlap_size=2,
    summarizer=LlmEventSummarizer(llm=Gemini(model="gemini-2.5-flash")),
)

app = App(
    name="chess_coach_agent",
    root_agent=root_agent,
    plugins=[
        AgentObservabilityPlugin(),
        ChessGuardrailsPlugin(),
    ],
    resumability_config=ResumabilityConfig(is_resumable=True),
    events_compaction_config=events_compaction_config,
)
