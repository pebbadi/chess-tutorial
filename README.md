# Chess Mastery — Interactive Tutorial Studio

An interactive, offline-first chess learning web application focused on **principles and thought process** rather than rote memorization. Built with vanilla HTML, CSS, and ES Modules—no backend, build step, or login required.

## Features

- **3-Stage Learning Flow per Chapter**
  1. **Principles & Thought Process** — Core rules, step-by-step board thinking checklists, and common mistakes to avoid.
  2. **Worked Examples** — Interactive step-by-step demonstrations with square highlights, move arrows, coach commentary, and **Auto-Play with Audio**.
  3. **Practice Exercises** — Play moves directly on the board with instant move-by-move commentary explaining why a move works or fails, tiered hints (thought process → piece highlight → solution arrow), and opponent replies.
- **Audio Coach (100% Offline)**
  - Uses the browser's Web Speech API to read principles, prompts, and move commentary aloud (converting chess notation like `Rxe7+` or `K+P vs K` into natural spoken English).
  - Synthesizes subtle board and feedback sound effects using the Web Audio API.
  - Configurable auto-read, sound effects, narration speed, and voice selection.
- **Login-Free Learner Profiles & Auto-Resume**
  - No account or password needed—just enter your name on first visit.
  - Saves each learner's solved exercises and exact study position (section, chapter, stage, example step, and exercise index) in `localStorage`.
  - Automatically resumes where you left off on page reload, or switch between multiple saved profiles on the same device at any time.

## Curriculum

### 1. Endgame Tutorial (10 Chapters · 60 Exercises)
1. **Basic Checkmates: Queen & Rook** *(Fundamental)*
2. **Rule of the Square & Passed Pawns** *(Fundamental)*
3. **Opposition & Key Squares (K+P vs K)** *(Fundamental)*
4. **King Activity & Triangulation** *(Intermediate)*
5. **Pawn Breakthroughs & Protected Passers** *(Intermediate)*
6. **Rook Endgames: Lucena & Philidor** *(Intermediate)*
7. **Active Rook & The 7th Rank** *(Intermediate)*
8. **Minor Piece Endgames: Bishops & Knights** *(Intermediate)*
9. **Opposite-Colored Bishops & Fortresses** *(Advanced)*
10. **Practical Technique & Conversion** *(Advanced)*

### 2. Middlegame Strategies (10 Chapters · 60 Exercises)
1. **Forming a Middlegame Plan** *(Fundamental)*
2. **Pawn Structures & Pawn Breaks** *(Fundamental)*
3. **Outposts & Weak Squares** *(Fundamental)*
4. **Open Files & the 7th Rank** *(Fundamental)*
5. **Good vs. Bad Pieces & Maneuvering** *(Intermediate)*
6. **Middlegame Tactics & Combinations** *(Intermediate)*
7. **Attacking the King** *(Intermediate)*
8. **Prophylaxis & Stopping Counterplay** *(Advanced)*
9. **Exchanges & Simplification** *(Advanced)*
10. **Converting Advantages into Endgames** *(Advanced)*

### 3. Opening Theories (10 Chapters · 60 Exercises)
1. **Core Opening Principles** *(Fundamental)*
2. **Open Games: Italian & Two Knights** *(Fundamental)*
3. **The Ruy Lopez (Spanish Opening)** *(Fundamental)*
4. **The Sicilian Defense (1.e4 c5)** *(Fundamental)*
5. **The French & Caro-Kann Defenses** *(Intermediate)*
6. **Closed Games: Queen’s Gambit** *(Intermediate)*
7. **Indian Defenses: King’s & Nimzo-Indian** *(Intermediate)*
8. **Flank Openings: English & Réti** *(Intermediate)*
9. **Gambits & Initiative in the Opening** *(Advanced)*
10. **Punishing Opening Mistakes & Traps** *(Advanced)*

## Getting Started

Because the app uses native ES Modules (`<script type="module">`), serve the directory over a local HTTP server rather than opening `index.html` directly via `file://`.

### Option 1: Python (recommended)
```bash
python3 -m http.server 8000
```
Then open [http://localhost:8000](http://localhost:8000) in your browser.

### Option 2: Node.js (`serve`)
```bash
npx serve .
```

### Option 3: VS Code Live Server
Open the folder in VS Code, right-click `index.html`, and choose **Open with Live Server**.

## Project Structure

```text
chess-tutorial/
├── index.html                        # App shell, sidebar, audio controls, and profile modal
├── styles.css                        # Dark-slate & warm-wood UI styles and chessboard theme
├── README.md                         # Project documentation
└── js/
    ├── app.js                        # Main application controller & view rendering
    ├── profiles.js                   # Login-free localStorage profile manager & auto-resume
    ├── board.js                      # Interactive SVG/DOM chessboard with highlights & arrows
    ├── chess-engine.js               # Legal move generator, FEN parser, check/mate/stalemate engine
    ├── pieces.js                     # Embedded SVG chess piece graphics
    ├── audio.js                      # Web Speech API narration & Web Audio API sound effects
    └── data/
        ├── endgame-chapters-1-5.js   # Endgame Chapters 1–5
        ├── endgame-chapters-6-10.js  # Endgame Chapters 6–10
        ├── middlegame-chapters-1-5.js# Middlegame Chapters 1–5
        ├── middlegame-chapters-6-10.js# Middlegame Chapters 6–10
        ├── openings-chapters-1-5.js  # Opening Theories Chapters 1–5
        └── openings-chapters-6-10.js # Opening Theories Chapters 6–10
```

## Profiles & Local Storage

All learner data stays locally in your browser (`localStorage`):
- `chess_mastery_profiles_v1` — Saved learner profiles (name, solved exercise IDs, last study position, timestamps).
- `chess_mastery_active_profile_v1` — Currently active profile ID.
- `chess_mastery_audio_v1` — Audio Coach preferences (auto-read, sound effects, speech rate, voice).

Use the **Switch** button in the sidebar to create a new profile, switch to an existing profile, or delete a saved profile. Use **Reset Progress** in the sidebar footer to clear progress for the currently active profile.
