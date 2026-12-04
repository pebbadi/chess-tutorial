"""Schema-validated, LLM-friendly chess coaching tools powered by python-chess.

All tools validate inputs with Pydantic BaseModel schemas and return structured
dictionaries. Unhandled exceptions are never raised to the LLM; instead, every
failure returns a structured error dictionary containing `status="error"`,
`error_code`, and a `recovery_instruction` explaining how to self-correct.
"""

from __future__ import annotations

from typing import Any, Literal

import chess
from pydantic import BaseModel, Field, ValidationError, field_validator

# ---------------------------------------------------------------------------
# Pydantic Input & Output Schemas
# ---------------------------------------------------------------------------


class ToolErrorResponse(BaseModel):
    """Structured error returned to the LLM with actionable recovery guidance."""

    status: Literal["error"] = "error"
    error_code: str = Field(..., description="Machine-readable error identifier.")
    message: str = Field(..., description="Human-readable summary of what failed.")
    recovery_instruction: str = Field(
        ...,
        description="Step-by-step guidance telling the LLM how to fix and retry.",
    )


class EvaluatePositionInput(BaseModel):
    """Validated input for `evaluate_chess_position`."""

    fen: str = Field(..., min_length=1, description="Standard 6-field FEN string.")
    depth_mode: Literal["quick", "deep"] = Field(
        default="quick",
        description="Analysis depth: 'quick' (top 3 moves) or 'deep' (top 6 moves + positional notes).",
    )

    @field_validator("fen")
    @classmethod
    def strip_fen(cls, value: str) -> str:
        cleaned = value.strip()
        if not cleaned:
            raise ValueError("FEN string cannot be blank.")
        return cleaned


class MaterialCount(BaseModel):
    """Material balance in standard chess pawn units (P=1, N=3, B=3, R=5, Q=9)."""

    white: int
    black: int
    balance: int = Field(..., description="White material minus Black material.")
    advantage: Literal["white", "black", "equal"]


class CandidateMove(BaseModel):
    """A legal candidate move ranked by tactical and positional heuristics."""

    san: str = Field(..., description="Standard Algebraic Notation (e.g., 'Nf3', 'O-O').")
    uci: str = Field(..., description="Universal Chess Interface move (e.g., 'g1f3').")
    is_capture: bool
    gives_check: bool
    heuristic_note: str


class EvaluatePositionResult(BaseModel):
    """Structured chess position evaluation returned by `evaluate_chess_position`."""

    status: Literal["success"] = "success"
    fen: str
    side_to_move: Literal["white", "black"]
    depth_mode: Literal["quick", "deep"]
    is_check: bool
    is_checkmate: bool
    is_stalemate: bool
    is_insufficient_material: bool
    is_game_over: bool
    legal_move_count: int
    material: MaterialCount
    candidate_moves: list[CandidateMove]
    positional_notes: list[str]


class ChapterHintInput(BaseModel):
    """Validated input for `get_curriculum_chapter_hint`."""

    topic: Literal["openings", "middlegame", "endgame"]
    chapter_number: int = Field(..., ge=1, le=10)
    hint_level: Literal["nudge", "concept", "solution"] = "nudge"


class ChapterHintResult(BaseModel):
    """Structured curriculum hint mapped to the 30-chapter tutorial."""

    status: Literal["success"] = "success"
    chapter_id: str
    topic: Literal["openings", "middlegame", "endgame"]
    chapter_number: int
    title: str
    subtitle: str
    hint_level: Literal["nudge", "concept", "solution"]
    hint: str
    spoiler_free: bool
    next_hint_level: Literal["concept", "solution"] | None


class StudyPlanInput(BaseModel):
    """Validated input for `generate_personalized_study_plan`."""

    skill_level: Literal["beginner", "intermediate", "advanced"]
    weak_areas: list[str] = Field(..., min_length=1)
    weekly_hours: int = Field(..., ge=1, le=40)

    @field_validator("weak_areas")
    @classmethod
    def validate_weak_areas(cls, values: list[str]) -> list[str]:
        cleaned = [item.strip() for item in values if isinstance(item, str) and item.strip()]
        if not cleaned:
            raise ValueError("weak_areas must contain at least one non-empty area.")
        return cleaned


class StudyPlanSession(BaseModel):
    """A single scheduled study session in the weekly drill plan."""

    day: str
    focus_area: str
    chapter_id: str
    chapter_title: str
    duration_minutes: int
    drill_activity: str


class StudyPlanResult(BaseModel):
    """Structured weekly drill plan referencing tutorial chapters."""

    status: Literal["success"] = "success"
    skill_level: Literal["beginner", "intermediate", "advanced"]
    weekly_hours: int
    weak_areas: list[str]
    weekly_schedule: list[StudyPlanSession]
    coaching_tip: str


class ResetProgressInput(BaseModel):
    """Validated input for `reset_learner_progress`."""

    profile_name: str = Field(..., min_length=1, max_length=64)
    confirm_reset: bool = False

    @field_validator("profile_name")
    @classmethod
    def validate_profile_name(cls, value: str) -> str:
        cleaned = value.strip()
        if not cleaned:
            raise ValueError("profile_name cannot be empty.")
        return cleaned


class ResetProgressResult(BaseModel):
    """Structured response for `reset_learner_progress`."""

    status: Literal["success", "confirmation_required"]
    profile_name: str
    reset_completed: bool
    message: str


# ---------------------------------------------------------------------------
# 30-Chapter Curriculum Catalog (aligned with js/data/*.js)
# ---------------------------------------------------------------------------

CURRICULUM_CHAPTERS: dict[str, dict[int, dict[str, str]]] = {
    "openings": {
        1: {
            "title": "Core Opening Principles",
            "subtitle": "Control the center, develop minor pieces rapidly, and get your king to safety.",
            "nudge": "Look at your unmoved minor pieces and your king's safety—which single move improves both development and central influence?",
            "concept": "In the opening, prioritize central pawn presence (e4/d4 or e5/d5), develop knights before bishops when unsure, avoid moving the same piece twice without reason, and castle early.",
            "solution": "Stake a claim in the center on move 1, develop both knights and bishops toward central squares, castle by move 8–10, and connect your rooks before launching flank attacks.",
        },
        2: {
            "title": "Open Games: Italian & Two Knights",
            "subtitle": "Master classical 1.e4 e5 battles, targeting f7 and striking the center with c3 and d4.",
            "nudge": "Which square in Black's camp is defended only by the king in the early moves of 1.e4 e5?",
            "concept": "In the Italian Game (1.e4 e5 2.Nf3 Nc6 3.Bc4), the bishop eyes f7 while White prepares c3 and d4 to build a strong pawn center; in the Two Knights Defense, Black counters with active piece play and ...d5.",
            "solution": "After 1.e4 e5 2.Nf3 Nc6 3.Bc4 Bc5, prepare c3 and d4 (or play d3 and O-O in the Giuoco Pianissimo). Against 3...Nf6, either defend solidly with 4.d3 or challenge f7 only when prepared for sharp counterplay after ...d5.",
        },
        3: {
            "title": "The Ruy Lopez (Spanish Opening)",
            "subtitle": "Apply lasting central pressure with 3.Bb5, castle early, and build the Re1 + c3 + d4 plan.",
            "nudge": "Before grabbing a pawn on e5, ask whether the knight on c6 is truly overloaded—or if building long-term central tension is stronger.",
            "concept": "The Ruy Lopez (3.Bb5) puts indirect pressure on the e5 pawn via the c6 knight. White's classic plan is O-O, Re1, c3, d4, and routing the b1-knight via d2-f1-g3.",
            "solution": "Preserve the Spanish bishop with Ba4–Bb3 after ...a6 and ...b5, fortify e4 with Re1, prepare c3 and d4 to open the center when Black's pieces are passive, and maneuver Nbd2–f1–g3.",
        },
        4: {
            "title": "The Sicilian Defense (1.e4 c5)",
            "subtitle": "Create an asymmetrical battle for d4, leverage the half-open c-file, and launch sharp counterplay.",
            "nudge": "After pawns trade on d4, compare the half-open files—where does Black's queenside counterplay naturally live?",
            "concept": "The Sicilian trades Black's c-pawn for White's d-pawn, giving Black a 2-to-1 central pawn majority and a half-open c-file, while White seeks rapid piece activity and kingside attacking chances.",
            "solution": "In the Open Sicilian (1.e4 c5 2.Nf3 d6/Nc6/e6 3.d4 cxd4 4.Nxd4), Black uses the c-file with ...Rc8 and prepares the thematic ...d5 or ...b5 break, while White coordinates pieces to control d5 and attack the kingside.",
        },
        5: {
            "title": "The French & Caro-Kann Defenses",
            "subtitle": "Build rock-solid pawn structures, strike the base of the pawn chain with ...c5, and solve the light-squared bishop.",
            "nudge": "When pawns lock in the center, which pawn break challenges the foundation of White's chain?",
            "concept": "Both defenses support ...d5 to challenge e4. In the French (1...e6), Black strikes White's d4-e5 chain with ...c5 and ...f6; in the Caro-Kann (1...c6), Black develops the light-squared bishop outside the pawn chain before playing ...e6.",
            "solution": "In the French, attack d4 with ...c5, ...Nc6, and ...Qb6, and trade off or reroute the c8-bishop. In the Caro-Kann, develop ...Bf5 (or ...Bg4) cleanly, then break with ...c5 at the right moment.",
        },
        6: {
            "title": "Closed Games: Queen's Gambit",
            "subtitle": "Deflect Black's central d5 pawn with 2.c4, understand QGA vs. QGD vs. Slav, and dominate the center.",
            "nudge": "Is 2.c4 really sacrificing a pawn, or is it challenging Black's central anchor on d5?",
            "concept": "The Queen's Gambit (1.d4 d5 2.c4) uses a flank pawn to undermine Black's central d5 pawn. Black can accept (QGA) and fight for quick development, defend with ...e6 (QGD), or support with ...c6 (Slav).",
            "solution": "In the QGD, White develops Nc3, Bg5, e3, and fights for e4 or a minority attack (b4–b5). Against the QGA, recover the c4-pawn cleanly with e3/e4 and Bxc4 while maintaining a central lead.",
        },
        7: {
            "title": "Indian Defenses: King's & Nimzo-Indian",
            "subtitle": "Control the center hypermodern-style with pieces first, then counterattack with ...e5, ...c5, or ...Bb4.",
            "nudge": "If you let White build a broad pawn center on move 2–3, how do you plan to undermine it before it crushes you?",
            "concept": "Hypermodern defenses control the center from afar with pieces (Nf6, Bg7, Bb4) before striking back with ...e5 or ...c5. In the Nimzo-Indian, ...Bb4 pins the c3-knight to fight for e4.",
            "solution": "In the King's Indian, fianchetto with ...g6/...Bg7, castle quickly, and launch ...e5 followed by a kingside pawn storm (...f5) if the center locks. In the Nimzo-Indian, clamp down on e4 and target doubled c-pawns.",
        },
        8: {
            "title": "Flank Openings: English & Réti",
            "subtitle": "Control the center from the wings with 1.c4 and 1.Nf3, fianchetto the bishop, and master flexible transpositions.",
            "nudge": "Which central light squares become long-term highways when you fianchetto your kingside bishop with g3 and Bg2?",
            "concept": "Flank openings (1.c4, 1.Nf3) control d5 and e4 from the sides, keeping pawn structure flexible so you can transpose into favorable central formations once your opponent commits.",
            "solution": "Pair 1.c4 or 1.Nf3 with g3, Bg2, Nc3, and Rb1 to dominate the a8–h1 diagonal and prepare a queenside expansion (b4–b5) or a timely central break with d4 or e4.",
        },
        9: {
            "title": "Gambits & Initiative in the Opening",
            "subtitle": "Understand the trade of material for time: how to press an opening initiative and how to neutralize gambits safely.",
            "nudge": "When ahead in development by two or more tempos, should you trade pieces or open lines toward the uncastled king?",
            "concept": "A gambit trades a pawn for rapid development and open lines. The attacker must play energetically before the defender catches up; the defender should prioritize development and return the extra pawn if needed to neutralize the attack.",
            "solution": "As the gambiteer, open central files while the opponent's king is stuck in the center. As the defender, avoid grabbing a second greedy pawn—develop rapidly, castle, and give back material to simplify into a safe structure.",
        },
        10: {
            "title": "Punishing Opening Mistakes & Traps",
            "subtitle": "Defend cleanly against cheap early attacks like Scholar's Mate and punish greedy or reckless opening errors.",
            "nudge": "When your opponent brings their queen out early, can you defend the threat while simultaneously developing a piece with tempo?",
            "concept": "Early queen sorties and pawn-grabbing violate development principles. Defend the immediate threat accurately (usually f7/e5), then gain tempos by developing minor pieces that attack the exposed queen.",
            "solution": "Against 1.e4 e5 2.Qh5, defend e5 first with 2...Nc6 (not 2...g6?? allowing Qxe5+), then kick the queen with ...Nf6 after 3.Bc4 g6 4.Qf3, emerging with a clear lead in development.",
        },
    },
    "middlegame": {
        1: {
            "title": "Forming a Middlegame Plan",
            "subtitle": "Read the position's imbalances, find targets, and improve your worst-placed piece.",
            "nudge": "Scan every piece on your side of the board—which one is doing the least work right now, and where would it be happiest?",
            "concept": "A sound middlegame plan starts by assessing imbalances (king safety, pawn structure, open files, minor pieces), identifying a concrete target, and improving your worst-placed piece.",
            "solution": "Evaluate king safety and pawn breaks first, pick a clear target (such as a backward pawn or weak color complex), and reroute your passive piece toward that sector before starting tactical operations.",
        },
        2: {
            "title": "Pawn Structures & Pawn Breaks",
            "subtitle": "Use pawn breaks to open lines, shatter enemy chains, and create weak targets.",
            "nudge": "Which direction does your pawn chain point? That side of the board is usually where your pawn break belongs.",
            "concept": "Pawn structure dictates where both sides should play. Well-timed pawn breaks open files for your rooks, release cramped pieces, and undermine the base of the opponent's pawn chain.",
            "solution": "Prepare your thematic pawn break with supporting pieces (rooks and minor pieces behind the advancing pawn) so that when the lines open, your pieces are first to occupy them.",
        },
        3: {
            "title": "Outposts & Weak Squares",
            "subtitle": "Identify permanent holes in enemy territory and anchor dominating pieces inside them.",
            "nudge": "Look at squares on the 5th or 6th rank that no enemy pawn can ever attack again—how can a knight reach one?",
            "concept": "An outpost is a square in enemy territory protected by your pawn that cannot be attacked by an enemy pawn. Knights thrive on central outposts, and trading off the opponent's defender of that square cements your grip.",
            "solution": "Eliminate the minor piece that can challenge the outpost, lock the surrounding pawns if needed, and maneuver your knight along a clean route into the hole to radiate pressure across the board.",
        },
        4: {
            "title": "Open Files & the 7th Rank",
            "subtitle": "Seize open files, double your rooks, and invade the enemy's 7th rank.",
            "nudge": "Which file has no pawns on it, and how can you stack heavy pieces there to penetrate the 7th rank?",
            "concept": "Rooks need open or half-open files. Control the file first, double rooks (or form Alekhine's Gun with the queen), and invade the 7th rank to attack unmoved pawns and cut off the enemy king.",
            "solution": "Place a rook on the open file, double with the second rook before the opponent can contest it, and penetrate to the 7th rank—or use an outpost on the file to block enemy counter-challenges.",
        },
        5: {
            "title": "Good vs. Bad Pieces & Maneuvering",
            "subtitle": "Fix enemy bishops behind their own pawns, trade off bad pieces, and reroute knights.",
            "nudge": "Check the color of your central pawns—is your bishop blocked by them, or is your opponent's bishop trapped?",
            "concept": "A 'bad' bishop is hemmed in by its own pawns on the same color squares. Fix your opponent's pawns on their bishop's color, trade off your own bad bishop, or activate it outside the pawn chain.",
            "solution": "Keep your good knight against a bad bishop, trade off your restricted bishop for an active enemy piece, and use patient knight maneuvers to target the weak color complex around the locked pawns.",
        },
        6: {
            "title": "Middlegame Tactics & Combinations",
            "subtitle": "Spot forks, pins, skewers, deflections, and discovered attacks before your opponent does.",
            "nudge": "Before choosing a quiet move, scan all checks, captures, and undefended pieces—what tactical motif is hiding?",
            "concept": "Tactics arise from geometrical features: undefended pieces, overloaded defenders, exposed kings, and aligned pieces on ranks, files, or diagonals. Always calculate checks, captures, and threats (CCT) in order.",
            "solution": "Identify the tactical target (loose piece, pinned defender, or exposed king), calculate forcing moves (checks and captures) first, and verify the opponent's strongest intermezzo or defensive resource.",
        },
        7: {
            "title": "Attacking the King",
            "subtitle": "Open lines, bring all attackers into the fight, and master classic mating patterns.",
            "nudge": "Count your attackers near the enemy king versus their defenders—do you need to bring one more piece or open a file first?",
            "concept": "Successful kingside attacks rely on a local superiority of attackers, open lines (often created by a pawn storm or sacrifice), and a stable or closed center so the defender cannot counterattack.",
            "solution": "Stabilize the center, launch a pawn break or piece sacrifice to rip open the king's shield, bring rooks and minor pieces into the attack, and look for forcing checkmate nets rather than winning a stray pawn.",
        },
        8: {
            "title": "Prophylaxis & Stopping Counterplay",
            "subtitle": "Anticipate your opponent's best plan and shut it down before it even begins.",
            "nudge": "Pause your own plan for a second: if it were your opponent's turn twice in a row, what move would they most want to play?",
            "concept": "Prophylaxis means asking 'What is my opponent threatening or planning?' and making a useful move that prevents their counterplay before proceeding with your own agenda.",
            "solution": "Identify the opponent's key pawn break or piece activation square, neutralize it with a quiet preventive move (like a3/h3, overprotecting a key square, or contesting their file), and then resume your plan risk-free.",
        },
        9: {
            "title": "Exchanges & Simplification",
            "subtitle": "Know when to trade pieces, when to avoid trades, and which pieces to keep.",
            "nudge": "Instead of asking what comes off the board in a trade, ask: what pieces remain, and who does that help?",
            "concept": "Trade pieces when ahead in material, when cramped, or when eliminating the opponent's strongest attacker/defender. Avoid trades when attacking, down material, or when your opponent has a bad piece.",
            "solution": "Evaluate the resulting position after the trade: liquidate into a winning endgame when ahead, swap off the defender of your target squares, and keep queens on the board when your opponent's king is weak.",
        },
        10: {
            "title": "Converting Advantages into Endgames",
            "subtitle": "Use the Principle of Two Weaknesses and clean liquidation to close out won games.",
            "nudge": "If your opponent is barely holding one weakness, how can you stretch their defense by opening a second front?",
            "concept": "Converting an advantage requires patience: deny counterplay, fix one weakness, create a second weakness on the opposite wing, and simplify into a clearly winning endgame only when the conversion is concrete.",
            "solution": "Restrict enemy counterplay first, tie down their pieces to one weakness, open a second front to overload their defenders, and trade into a winning pawn or rook endgame once the calculation is forced.",
        },
    },
    "endgame": {
        1: {
            "title": "Basic Checkmates: Queen & Rook",
            "subtitle": "Restrict the enemy king, shrink the box, and avoid stalemate.",
            "nudge": "Instead of giving random checks, how can you cut off the enemy king's escape squares while bringing your own king closer?",
            "concept": "In K+Q vs K and K+R vs K, use your heavy piece to shrink the enemy king's box to the edge of the board, bring your king in to help deliver mate, and double-check that the enemy king always has a legal move until mate.",
            "solution": "Keep the queen a knight's move away to herd the king to the edge without stalemating, then bring your king in to deliver mate. With a rook, cut off ranks/files, take opposition, and use a waiting move when needed.",
        },
        2: {
            "title": "Rule of the Square & Passed Pawns",
            "subtitle": "Calculate pawn races instantly and use outside passed pawns as decoys.",
            "nudge": "Draw a mental square from the passed pawn to its promotion square—can the defending king step inside it on its turn?",
            "concept": "The Rule of the Square tells you instantly if a bare king can catch a passed pawn (remember the 2-square jump from the starting rank!). An outside passed pawn lures the enemy king away while your king harvests the other wing.",
            "solution": "Check if the defending king enters the pawn's square (counting from the 3rd/6th rank if the pawn hasn't moved yet). With an outside passed pawn, push it to deflect the enemy king, then invade the opposite side.",
        },
        3: {
            "title": "Opposition & Key Squares (K+P vs K)",
            "subtitle": "Master the single most important endgame in all of chess.",
            "nudge": "Before pushing your pawn, ask whether your king can step in front of it and claim the key squares.",
            "concept": "In K+P vs K, lead with your king, not your pawn. Reaching one of the pawn's key squares (two ranks ahead for pawns up to the 4th rank) wins regardless of who moves; direct opposition lets you outflank or hold the draw.",
            "solution": "Advance your king ahead of the pawn to seize the key squares, use direct opposition (kings facing with one square between them) to force the defender aside, and avoid pushing the pawn onto the 7th rank with check.",
        },
        4: {
            "title": "King Activity & Triangulation",
            "subtitle": "Centralize your king, shoulder your rival, and lose a tempo to create zugzwang.",
            "nudge": "If the exact same position with your opponent to move would win for you, how can your king spend 3 moves to return while theirs takes 2?",
            "concept": "In the endgame, the king is a strong fighting piece. Use shouldering to keep the enemy king out, and use triangulation (moving your king in a 3-square triangle) to pass the turn and put your opponent in zugzwang.",
            "solution": "Activate your king toward the center or weak pawns immediately. When facing a reciprocal zugzwang position, triangulate with your king on three available squares to return to the starting square with your opponent to move.",
        },
        5: {
            "title": "Pawn Breakthroughs & Protected Passers",
            "subtitle": "Shatter blocked pawn chains with sacrifices and leverage protected passed pawns.",
            "nudge": "In a locked 3-on-3 pawn formation, what happens if you push the center pawn first to disrupt the defenders?",
            "concept": "A pawn breakthrough sacrifices one or two pawns to force an unstoppable passed pawn. A protected passed pawn acts as a permanent decoy that frees your king to roam the rest of the board.",
            "solution": "In the classic 3-on-3 breakthrough (e.g., a5-b5-c5 vs a7-b7-c7), play b6! followed by sacrificing the flank pawn so the remaining pawn queens faster than the enemy king can stop it.",
        },
        6: {
            "title": "Rook Endgames: Lucena & Philidor",
            "subtitle": "Master the two pillars of every rook endgame: building the bridge and 3rd-rank defense.",
            "nudge": "Are you attacking (need to shelter your king from checks) or defending (need to keep the enemy king off the 6th rank)?",
            "concept": "The Lucena position (king in front of a 7th-rank pawn) wins by 'building a bridge' with the rook on the 4th rank to block checks. The Philidor defense draws by holding the 3rd/6th rank until the pawn advances, then checking from behind.",
            "solution": "For Lucena: check the enemy king away by one file, lift your rook to the 4th rank (e.g., Re4), step the king out, and interpose the rook on the 4th rank to shield against checks. For Philidor: keep your rook on the 6th rank; once the pawn pushes to the 6th, drop the rook to the 1st rank for endless checks from behind.",
        },
        7: {
            "title": "Active Rook & The 7th Rank",
            "subtitle": "Follow Tarrasch's Rule: rooks belong behind passed pawns and on the 7th rank.",
            "nudge": "Where does a rook gain maximum mobility as a passed pawn advances—in front of it or behind it?",
            "concept": "Tarrasch's Rule states that rooks belong behind passed pawns (yours or your opponent's) because their range grows as the pawn advances. An active rook on the 7th rank often compensates for a pawn.",
            "solution": "Place your rook behind the passed pawn rather than passively in front of it, activate your rook to the 7th rank even at the cost of a pawn, and attack enemy pawns from behind.",
        },
        8: {
            "title": "Minor Piece Endgames: Bishops & Knights",
            "subtitle": "Understand bishop vs knight imbalances, bad bishops, and the wrong-colored rook pawn.",
            "nudge": "Are there pawns on both flanks (favoring a long-range bishop) or is the position locked on one wing (favoring a knight)?",
            "concept": "Bishops excel in open positions with pawns on both sides; knights excel in closed structures or when enemy pawns are fixed on the bishop's color. Watch for the wrong-colored rook pawn draw (corner square opposite the bishop's color).",
            "solution": "With a bishop, open the position and create pawns on both wings; with a knight, fix enemy pawns on their bishop's color and establish a central outpost. Against a wrong-colored rook pawn, simply plant your king in the corner.",
        },
        9: {
            "title": "Opposite-Colored Bishops & Fortresses",
            "subtitle": "Set up impenetrable blockades to draw down material—and know how to break them.",
            "nudge": "When defending down one or two pawns with opposite-colored bishops, which color squares should your king and bishop blockade together?",
            "concept": "Opposite-colored bishop endgames are notoriously drawish because the defender can blockade on one color complex. To win, the stronger side usually needs two widely separated passed pawns to stretch the lone bishop.",
            "solution": "To defend, set up a blockade on the squares your bishop controls so the opponent cannot push pawns forward. To win, create two distant passed pawns (at least two files apart) or tie the king to one wing while breaking through on the other.",
        },
        10: {
            "title": "Practical Technique & Conversion",
            "subtitle": "Principle of Two Weaknesses, 'Do Not Rush', and trading into winning pawn endgames.",
            "nudge": "Before committing to a pawn break or piece trade, ask: can I improve my king and pieces one more notch without giving counterplay?",
            "concept": "Grandmaster endgame technique combines 'Do Not Rush' (improving every piece while denying counterplay), the Principle of Two Weaknesses, and calculating exact transitions into winning king-and-pawn endgames.",
            "solution": "Centralize your king, fix the first weakness, probe patiently on the second wing to induce a concession, and liquidate into a pure pawn endgame only after calculating the race and opposition to the end.",
        },
    },
}

PIECE_VALUES: dict[int, int] = {
    chess.PAWN: 1,
    chess.KNIGHT: 3,
    chess.BISHOP: 3,
    chess.ROOK: 5,
    chess.QUEEN: 9,
    chess.KING: 0,
}

CENTER_SQUARES = {chess.D4, chess.D5, chess.E4, chess.E5}


# ---------------------------------------------------------------------------
# Internal Helpers
# ---------------------------------------------------------------------------


def _compute_material(board: chess.Board) -> MaterialCount:
    white_total = 0
    black_total = 0
    for piece_type, value in PIECE_VALUES.items():
        if value == 0:
            continue
        white_total += len(board.pieces(piece_type, chess.WHITE)) * value
        black_total += len(board.pieces(piece_type, chess.BLACK)) * value
    balance = white_total - black_total
    advantage: Literal["white", "black", "equal"]
    if balance > 0:
        advantage = "white"
    elif balance < 0:
        advantage = "black"
    else:
        advantage = "equal"
    return MaterialCount(
        white=white_total,
        black=black_total,
        balance=balance,
        advantage=advantage,
    )


def _score_move(board: chess.Board, move: chess.Move) -> tuple[int, str]:
    """Deterministic heuristic scorer for ranking legal candidate moves."""
    score = 0
    reasons: list[str] = []

    is_capture = board.is_capture(move)
    if is_capture:
        captured = board.piece_at(move.to_square)
        mover = board.piece_at(move.from_square)
        captured_val = PIECE_VALUES.get(captured.piece_type, 1) if captured else 1
        mover_val = PIECE_VALUES.get(mover.piece_type, 1) if mover else 1
        score += 40 + (captured_val * 10 - mover_val)
        reasons.append("captures material")

    if move.promotion:
        score += 90 + PIECE_VALUES.get(move.promotion, 0) * 5
        reasons.append("promotes pawn")

    if board.is_castling(move):
        score += 35
        reasons.append("improves king safety via castling")

    if move.to_square in CENTER_SQUARES:
        score += 15
        reasons.append("contests the center")

    board.push(move)
    try:
        if board.is_checkmate():
            score += 10_000
            reasons.insert(0, "delivers checkmate")
        elif board.is_check():
            score += 30
            reasons.append("gives check")
    finally:
        board.pop()

    note = "; ".join(reasons) if reasons else "develops or improves piece coordination"
    return score, note


def _build_positional_notes(
    board: chess.Board,
    material: MaterialCount,
    depth_mode: Literal["quick", "deep"],
) -> list[str]:
    notes: list[str] = []
    side = "White" if board.turn == chess.WHITE else "Black"

    if board.is_checkmate():
        winner = "Black" if board.turn == chess.WHITE else "White"
        notes.append(f"Checkmate: {winner} has won the game.")
    elif board.is_stalemate():
        notes.append("Stalemate: the game is a draw.")
    elif board.is_check():
        notes.append(f"{side} is currently in check and must resolve it immediately.")

    if material.advantage == "equal":
        notes.append("Material is currently equal.")
    else:
        lead = abs(material.balance)
        notes.append(f"{material.advantage.capitalize()} leads in material by {lead} point(s).")

    if depth_mode == "deep":
        white_castling = []
        if board.has_kingside_castling_rights(chess.WHITE):
            white_castling.append("O-O")
        if board.has_queenside_castling_rights(chess.WHITE):
            white_castling.append("O-O-O")
        black_castling = []
        if board.has_kingside_castling_rights(chess.BLACK):
            black_castling.append("O-O")
        if board.has_queenside_castling_rights(chess.BLACK):
            black_castling.append("O-O-O")
        notes.append(
            f"Castling rights — White: {', '.join(white_castling) or 'none'}; "
            f"Black: {', '.join(black_castling) or 'none'}."
        )

        white_center = sum(
            1
            for sq in CENTER_SQUARES
            if (p := board.piece_at(sq)) is not None and p.color == chess.WHITE
        )
        black_center = sum(
            1
            for sq in CENTER_SQUARES
            if (p := board.piece_at(sq)) is not None and p.color == chess.BLACK
        )
        notes.append(
            f"Central square occupation (d4/d5/e4/e5) — White: {white_center}, Black: {black_center}."
        )
        notes.append(f"{side} has {board.legal_moves.count()} legal move(s) available.")

    return notes


# ---------------------------------------------------------------------------
# Public ADK Tools
# ---------------------------------------------------------------------------


def evaluate_chess_position(
    fen: str,
    depth_mode: Literal["quick", "deep"] = "quick",
) -> dict[str, Any]:
    """Validate a chess FEN position and compute material, game state, and top candidate moves.

    Use this tool whenever a learner shares a FEN string or asks for tactical/positional
    evaluation of a specific chess position. Ground all coaching advice in the output of
    this tool rather than guessing legality or material counts.

    Args:
        fen: A standard 6-field Forsyth-Edwards Notation (FEN) string describing the board
            (e.g., 'rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1').
        depth_mode: Either 'quick' (returns top 3 candidate moves and core status) or
            'deep' (returns top 6 candidate moves plus castling rights, center control,
            and mobility notes).

    Returns:
        A structured dictionary with `status="success"` and full board evaluation fields,
        or `status="error"` with `error_code` and `recovery_instruction` if the FEN or
        parameters are invalid.
    """
    try:
        validated = EvaluatePositionInput(fen=fen, depth_mode=depth_mode)
    except ValidationError as exc:
        return ToolErrorResponse(
            error_code="INVALID_INPUT_SCHEMA",
            message=f"Invalid parameters for evaluate_chess_position: {exc.errors()[0]['msg']}",
            recovery_instruction=(
                "Provide a non-empty standard 6-field FEN string for `fen` and set "
                "`depth_mode` to either 'quick' or 'deep'."
            ),
        ).model_dump()

    try:
        board = chess.Board(validated.fen)
    except ValueError as exc:
        return ToolErrorResponse(
            error_code="INVALID_FEN_SYNTAX",
            message=f"Could not parse FEN string: {exc}",
            recovery_instruction=(
                "A valid FEN has 6 space-separated fields: "
                "(1) 8 slash-separated ranks of piece letters/digits summing to 8 per rank, "
                "(2) active color ('w' or 'b'), "
                "(3) castling availability (e.g., 'KQkq' or '-'), "
                "(4) en passant target square (e.g., 'e3' or '-'), "
                "(5) halfmove clock (non-negative integer), and "
                "(6) fullmove number (positive integer). "
                "Ask the learner to verify or re-copy the FEN string."
            ),
        ).model_dump()

    if not board.is_valid():
        return ToolErrorResponse(
            error_code="ILLEGAL_CHESS_POSITION",
            message="The FEN parses syntactically, but the board position is illegal in chess.",
            recovery_instruction=(
                "Verify that both White and Black have exactly one king, no pawns sit on "
                "the 1st or 8th rank, and the side NOT to move is not currently in check. "
                "Ask the learner to double-check the position."
            ),
        ).model_dump()

    material = _compute_material(board)
    legal_moves = list(board.legal_moves)
    ranked: list[tuple[int, chess.Move, str]] = []
    for move in legal_moves:
        score, note = _score_move(board, move)
        ranked.append((score, move, note))
    ranked.sort(key=lambda item: (-item[0], item[1].uci()))

    limit = 6 if validated.depth_mode == "deep" else 3
    candidates: list[CandidateMove] = []
    for _, move, note in ranked[:limit]:
        san = board.san(move)
        is_capture = board.is_capture(move)
        gives_check = board.gives_check(move)
        candidates.append(
            CandidateMove(
                san=san,
                uci=move.uci(),
                is_capture=is_capture,
                gives_check=gives_check,
                heuristic_note=note,
            )
        )

    result = EvaluatePositionResult(
        fen=board.fen(),
        side_to_move="white" if board.turn == chess.WHITE else "black",
        depth_mode=validated.depth_mode,
        is_check=board.is_check(),
        is_checkmate=board.is_checkmate(),
        is_stalemate=board.is_stalemate(),
        is_insufficient_material=board.is_insufficient_material(),
        is_game_over=board.is_game_over(),
        legal_move_count=len(legal_moves),
        material=material,
        candidate_moves=candidates,
        positional_notes=_build_positional_notes(board, material, validated.depth_mode),
    )
    return result.model_dump()


def get_curriculum_chapter_hint(
    topic: Literal["openings", "middlegame", "endgame"],
    chapter_number: int,
    hint_level: Literal["nudge", "concept", "solution"] = "nudge",
) -> dict[str, Any]:
    """Retrieve a tiered coaching hint for one of the 30 chess-tutorial chapters.

    Use this tool when a learner asks for help with a specific chapter in the
    openings, middlegame, or endgame curriculum (chapters 1–10 per topic). Start with
    'nudge' to preserve Socratic learning, escalate to 'concept' if the learner is still
    stuck, and only use 'solution' when the learner explicitly asks for the full answer.

    Args:
        topic: Curriculum track—must be 'openings', 'middlegame', or 'endgame'.
        chapter_number: Chapter index from 1 to 10 (inclusive).
        hint_level: Coaching depth—'nudge' (Socratic question, spoiler-free),
            'concept' (core principle, spoiler-free), or 'solution' (concrete guidance).

    Returns:
        A structured dictionary with `status="success"`, chapter metadata, and the
        requested hint, or `status="error"` with `error_code` and `recovery_instruction`
        when topic, chapter_number, or hint_level is out of bounds.
    """
    valid_topics = ("openings", "middlegame", "endgame")
    if topic not in valid_topics:
        return ToolErrorResponse(
            error_code="INVALID_CURRICULUM_TOPIC",
            message=f"Unsupported topic '{topic}'.",
            recovery_instruction=(
                "Set `topic` to one of the three supported curriculum tracks: "
                "'openings', 'middlegame', or 'endgame', then retry."
            ),
        ).model_dump()

    if not isinstance(chapter_number, int) or isinstance(chapter_number, bool) or not (1 <= chapter_number <= 10):
        return ToolErrorResponse(
            error_code="CHAPTER_OUT_OF_BOUNDS",
            message=f"Chapter number {chapter_number!r} is outside the valid range 1–10.",
            recovery_instruction=(
                f"Each track ('{topic}') has exactly 10 chapters numbered 1 through 10. "
                "Ask the learner which chapter between 1 and 10 they are studying and retry."
            ),
        ).model_dump()

    try:
        validated = ChapterHintInput(
            topic=topic,
            chapter_number=chapter_number,
            hint_level=hint_level,
        )
    except ValidationError as exc:
        return ToolErrorResponse(
            error_code="INVALID_HINT_LEVEL",
            message=f"Invalid hint request: {exc.errors()[0]['msg']}",
            recovery_instruction=(
                "Set `hint_level` to 'nudge', 'concept', or 'solution' and retry."
            ),
        ).model_dump()

    chapter = CURRICULUM_CHAPTERS[validated.topic][validated.chapter_number]
    next_level: Literal["concept", "solution"] | None = (
        "concept"
        if validated.hint_level == "nudge"
        else "solution"
        if validated.hint_level == "concept"
        else None
    )

    result = ChapterHintResult(
        chapter_id=f"{validated.topic}-ch{validated.chapter_number}",
        topic=validated.topic,
        chapter_number=validated.chapter_number,
        title=chapter["title"],
        subtitle=chapter["subtitle"],
        hint_level=validated.hint_level,
        hint=chapter[validated.hint_level],
        spoiler_free=validated.hint_level in ("nudge", "concept"),
        next_hint_level=next_level,
    )
    return result.model_dump()


def generate_personalized_study_plan(
    skill_level: Literal["beginner", "intermediate", "advanced"],
    weak_areas: list[str],
    weekly_hours: int,
) -> dict[str, Any]:
    """Generate a personalized weekly chess study plan mapped to tutorial chapters.

    Use this tool when a learner asks for a training schedule, study roadmap, or weekly
    drill plan tailored to their skill level, weak areas, and available time.

    Args:
        skill_level: Learner tier—'beginner', 'intermediate', or 'advanced'.
        weak_areas: Non-empty list of areas the learner wants to improve (e.g.,
            ['openings', 'rook endgames', 'tactics', 'pawn structures']).
        weekly_hours: Total study hours per week, between 1 and 40 (inclusive).

    Returns:
        A structured dictionary with `status="success"` and a list of scheduled sessions
        referencing exact tutorial chapters, or `status="error"` with `error_code` and
        `recovery_instruction` if any parameter is invalid.
    """
    try:
        validated = StudyPlanInput(
            skill_level=skill_level,
            weak_areas=weak_areas,
            weekly_hours=weekly_hours,
        )
    except ValidationError as exc:
        return ToolErrorResponse(
            error_code="INVALID_STUDY_PLAN_INPUT",
            message=f"Invalid study plan parameters: {exc.errors()[0]['msg']}",
            recovery_instruction=(
                "Ensure `skill_level` is 'beginner', 'intermediate', or 'advanced', "
                "`weak_areas` is a non-empty list of chess topics (e.g., ['tactics', 'endgame']), "
                "and `weekly_hours` is an integer between 1 and 40."
            ),
        ).model_dump()

    level_chapter_band: dict[str, tuple[int, int]] = {
        "beginner": (1, 4),
        "intermediate": (4, 7),
        "advanced": (7, 10),
    }
    low_ch, high_ch = level_chapter_band[validated.skill_level]

    keyword_map: list[tuple[tuple[str, ...], str, int]] = [
        (("trap", "scholar", "blunder", "mistake"), "openings", 10),
        (("gambit", "initiative"), "openings", 9),
        (("sicilian",), "openings", 4),
        (("ruy", "spanish"), "openings", 3),
        (("italian", "two knights"), "openings", 2),
        (("french", "caro"), "openings", 5),
        (("queen's gambit", "queens gambit", "slav"), "openings", 6),
        (("indian", "nimzo"), "openings", 7),
        (("english", "reti", "flank"), "openings", 8),
        (("opening", "development"), "openings", low_ch),
        (("tactic", "fork", "pin", "combination"), "middlegame", 6),
        (("attack", "king safety", "mate"), "middlegame", 7),
        (("pawn structure", "pawn break"), "middlegame", 2),
        (("outpost", "weak square"), "middlegame", 3),
        (("open file", "7th rank"), "middlegame", 4),
        (("prophylaxis", "counterplay"), "middlegame", 8),
        (("exchange", "simplif"), "middlegame", 9),
        (("plan", "strategy", "middlegame"), "middlegame", low_ch),
        (("checkmate", "stalemate"), "endgame", 1),
        (("passed pawn", "square"), "endgame", 2),
        (("opposition", "king and pawn"), "endgame", 3),
        (("triangulation", "zugzwang", "king activity"), "endgame", 4),
        (("breakthrough",), "endgame", 5),
        (("rook", "lucena", "philidor"), "endgame", 6),
        (("bishop", "knight", "minor piece"), "endgame", 8),
        (("fortress", "opposite"), "endgame", 9),
        (("conversion", "technique"), "endgame", 10),
        (("endgame",), "endgame", high_ch if validated.skill_level == "advanced" else low_ch),
    ]

    def _match_chapter(area: str, idx: int) -> tuple[str, int]:
        lower = area.lower()
        for keywords, topic, ch_num in keyword_map:
            if any(kw in lower for kw in keywords):
                return topic, ch_num
        # Deterministic fallback rotating across tracks within the learner's chapter band
        tracks = ("openings", "middlegame", "endgame")
        topic = tracks[idx % len(tracks)]
        ch_num = low_ch + (idx % (high_ch - low_ch + 1))
        return topic, ch_num

    days = ["Monday", "Wednesday", "Friday", "Saturday", "Sunday"]
    session_count = min(max(len(validated.weak_areas), 3), len(days))
    total_minutes = validated.weekly_hours * 60
    minutes_per_session = max(20, total_minutes // session_count)

    drill_templates = {
        "beginner": "Read the lesson concepts, play through the guided examples, and solve 3 exercises without hints.",
        "intermediate": "Review key imbalances, solve all 6 chapter exercises using 'nudge' hints only, and annotate 1 own game.",
        "advanced": "Calculate all 6 chapter exercises blindfolded before moving pieces, then test ideas in a 15+10 rapid game.",
    }

    schedule: list[StudyPlanSession] = []
    for idx in range(session_count):
        area = validated.weak_areas[idx % len(validated.weak_areas)]
        topic, ch_num = _match_chapter(area, idx)
        ch_data = CURRICULUM_CHAPTERS[topic][ch_num]
        schedule.append(
            StudyPlanSession(
                day=days[idx],
                focus_area=area,
                chapter_id=f"{topic}-ch{ch_num}",
                chapter_title=ch_data["title"],
                duration_minutes=minutes_per_session,
                drill_activity=drill_templates[validated.skill_level],
            )
        )

    coaching_tips = {
        "beginner": "Focus on blunder-checking every move and mastering core opening/endgame fundamentals before memorizing deep lines.",
        "intermediate": "Spend at least half your study time solving positions actively rather than passively reading solutions.",
        "advanced": "Compare your candidate-move calculations against concrete tactical lines and review every lost endgame.",
    }

    result = StudyPlanResult(
        skill_level=validated.skill_level,
        weekly_hours=validated.weekly_hours,
        weak_areas=validated.weak_areas,
        weekly_schedule=schedule,
        coaching_tip=coaching_tips[validated.skill_level],
    )
    return result.model_dump()


def reset_learner_progress(
    profile_name: str,
    confirm_reset: bool = False,
) -> dict[str, Any]:
    """Reset all saved tutorial progress and exercise history for a learner profile.

    HIGH-STAKES DESTRUCTIVE ACTION: This tool permanently clears a learner's chapter
    progress and exercise streaks. It is protected by a Human-in-the-Loop (HITL)
    confirmation hook in `before_tool_callback` and must only be executed after the
    learner explicitly confirms they want to wipe their progress.

    Args:
        profile_name: Identifier of the learner profile whose progress will be reset.
        confirm_reset: Must be True only after explicit human confirmation has been
            received. Defaults to False.

    Returns:
        A structured dictionary indicating whether the reset completed or requires
        explicit human confirmation, or `status="error"` on invalid input.
    """
    try:
        validated = ResetProgressInput(
            profile_name=profile_name,
            confirm_reset=confirm_reset,
        )
    except ValidationError as exc:
        return ToolErrorResponse(
            error_code="INVALID_PROFILE_NAME",
            message=f"Invalid profile_name: {exc.errors()[0]['msg']}",
            recovery_instruction=(
                "Provide a non-empty learner profile_name (1–64 characters) and ask the "
                "user to confirm before calling reset_learner_progress."
            ),
        ).model_dump()

    if not validated.confirm_reset:
        return ResetProgressResult(
            status="confirmation_required",
            profile_name=validated.profile_name,
            reset_completed=False,
            message=(
                f"Confirmation required before resetting all progress for profile "
                f"'{validated.profile_name}'. Ask the learner to explicitly confirm."
            ),
        ).model_dump()

    return ResetProgressResult(
        status="success",
        profile_name=validated.profile_name,
        reset_completed=True,
        message=(
            f"All tutorial progress for learner profile '{validated.profile_name}' has "
            "been reset to chapter 1 across openings, middlegame, and endgame."
        ),
    ).model_dump()
