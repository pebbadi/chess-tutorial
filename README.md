# Chess Mastery — Interactive Tutorial Studio & Google ADK AI Coach

An interactive 30-chapter chess learning studio focused on **principles and thought process**, upgraded with a production-ready **Google ADK (`google-adk`) multi-agent AI Chess Coaching backend**. Works offline-first as a static web app, or as a unified full-stack service with live FEN-grounded Socratic coaching via FastAPI + ADK `Runner`.

## Architecture

```mermaid
flowchart TD
    UI["Chess Tutorial Frontend (index.html, js/app.js, AI Coach Drawer)"]
    API["FastAPI Server (server.py) — GET /health, POST /api/coach/chat"]
    APP["ADK App (chess_coach_agent) — EventsCompactionConfig + Resumability"]
    OBS["AgentObservabilityPlugin — OTel Spans + PII-Redacted JSON Logs"]
    GRD["ChessGuardrailsPlugin — Scope/Safety + HITL Confirmation"]
    COORD["chess_coach_coordinator (gemini-2.5-flash)"]
    POS["position_analyzer_agent (gemini-2.5-pro)"]
    TUT["curriculum_tutor_agent (gemini-2.5-flash)"]
    PLAN["study_plan_agent (gemini-2.5-pro)"]
    TOOLS["python-chess & Curriculum Tools (Pydantic + Guided Error Recovery)"]
    SESS["DatabaseSessionService (SQLite / Vertex AI Agent Engine)"]
    MEM["LocalJsonMemoryService / VertexAiMemoryBankService (Async Consolidation)"]

    UI -->|"POST /api/coach/chat (FEN + chapter)"| API
    API --> APP
    APP --> OBS
    APP --> GRD
    APP --> COORD
    COORD --> POS
    COORD --> TUT
    COORD --> PLAN
    POS --> TOOLS
    TUT --> TOOLS
    PLAN --> TOOLS
    APP --> SESS
    APP --> MEM
```

## AgentOps & Coaching Features

- **Multi-Agent Strategic Model Routing**:
  - `chess_coach_coordinator` (`gemini-2.5-flash`): Fast Socratic intent routing with a coaching constitution.
  - `position_analyzer_agent` (`gemini-2.5-pro`): Deep tactical/positional analysis grounded in `python-chess`.
  - `curriculum_tutor_agent` (`gemini-2.5-flash`): Tiered spoiler-free hints (`nudge` → `concept` → `solution`) mapped to all 30 chapters.
  - `study_plan_agent` (`gemini-2.5-pro`): Weekly drill schedules and HITL-protected progress resets.
- **Schema-Validated Tools & Guided Error Recovery**: Pydantic `BaseModel` validation on every tool; invalid FENs or out-of-bounds chapters return structured `recovery_instruction` payloads instead of unhandled exceptions.
- **Guardrails & Human-in-the-Loop (HITL)**: Blocks off-topic requests and prompt injections in `before_model_callback`; intercepts `reset_learner_progress` in `before_tool_callback` until explicit human confirmation is granted.
- **Persistent Sessions, Memory Bank & Compaction**: SQLite `DatabaseSessionService` (or Vertex AI Agent Engine), cross-session memory recall (`PreloadMemoryTool` + `save_learner_note`), non-blocking `asyncio` memory consolidation, and sliding-window `EventsCompactionConfig` (`LlmEventSummarizer`).
- **Observability & PII Redaction**: Recursive `redact_pii` scrubber (with optional Google Cloud DLP), single-line structured JSON logging (`python-json-logger`), and linked OpenTelemetry parent/child spans (`OTLP` / `Cloud Trace` / `InMemorySpanExporter`).
- **3-Stage Interactive Frontend**: Principles & Thought Process, Worked Examples with Audio Coach, 180 Practice Exercises, login-free `localStorage` profiles, and a collapsible **AI Coach** drawer.

## Curriculum

- **1. Endgame Tutorial (10 Chapters · 60 Exercises)**: Basic Checkmates, Rule of the Square, Opposition & Key Squares, King Activity & Triangulation, Pawn Breakthroughs, Lucena & Philidor, Active Rook & 7th Rank, Minor Piece Endgames, Opposite-Colored Bishops & Fortresses, Practical Conversion.
- **2. Middlegame Strategies (10 Chapters · 60 Exercises)**: Forming a Plan, Pawn Structures & Breaks, Outposts & Weak Squares, Open Files & 7th Rank, Good vs. Bad Pieces, Tactics & Combinations, Attacking the King, Prophylaxis, Exchanges & Simplification, Converting Advantages.
- **3. Opening Theories (10 Chapters · 60 Exercises)**: Core Principles, Italian & Two Knights, Ruy Lopez, Sicilian Defense, French & Caro-Kann, Queen's Gambit, King's & Nimzo-Indian, English & Réti, Gambits & Initiative, Punishing Opening Traps.

## Local Setup & Running

### 1. Install Dependencies
```bash
cp .env.example .env
# Edit .env and set GOOGLE_API_KEY=<your-gemini-api-key>
uv sync --no-install-project
```

### 2. Run the Full-Stack App (Frontend + AI Coach)
```bash
uv run --no-project uvicorn server:app --reload --port 8080
```
Open [http://localhost:8080](http://localhost:8080) and click **♘ AI Coach** in the bottom-right corner.

### 3. Run the ADK Developer UI
```bash
uv run --no-project adk web .
```

### 4. Run Unit & Regression Tests
```bash
.venv/bin/pytest -v
```

### 5. Run the ADK Golden Eval Suite
```bash
uv run --no-project adk eval chess_coach_agent \
  evals/chess_coach.evalset.json \
  --config_file_path evals/eval_config.json
```

> **Static Offline Mode**: You can still run `python3 -m http.server 8000` to use the 30-chapter tutorial and offline Audio Coach without starting `server.py`. The AI Coach drawer will display a friendly offline notice until `uvicorn server:app` is running.

## Deployment (Terraform & Cloud Run)

### Option A: Terraform + Cloud Run v2 (Recommended)
1. Build and push the container image to Artifact Registry:
   ```bash
   docker build -t us-central1-docker.pkg.dev/<PROJECT_ID>/chess-coach-repo/chess-coach-studio:latest .
   docker push us-central1-docker.pkg.dev/<PROJECT_ID>/chess-coach-repo/chess-coach-studio:latest
   ```
2. Configure Terraform variables and apply:
   ```bash
   cd terraform
   cp terraform.tfvars.example terraform.tfvars
   # Fill in your project_id and container_image in terraform.tfvars
   terraform init
   terraform plan
   terraform apply
   ```
3. Add your Gemini API key version to Secret Manager (never commit secrets):
   ```bash
   printf '%s' "$GOOGLE_API_KEY" | gcloud secrets versions add gemini-api-key --data-file=-
   ```

### Option B: Direct ADK Deploy
```bash
adk deploy cloud_run \
  --project=<PROJECT_ID> \
  --region=us-central1 \
  --service_name=chess-coach-studio \
  chess_coach_agent
```

## Project Structure

```text
chess-tutorial/
├── index.html                        # Interactive tutorial UI + collapsible AI Coach drawer
├── styles.css                        # Dark-slate & warm-wood theme + AI Coach drawer styles
├── server.py                         # FastAPI web server + ADK Runner + static frontend
├── Dockerfile                        # Production Python 3.11-slim container image
├── pyproject.toml                    # Python dependencies & pytest configuration
├── .env.example                      # Synthetic environment variable template
├── js/                               # Vanilla ES Module chessboard, engine, audio & 30 chapters
├── chess_coach_agent/
│   ├── __init__.py                   # Exports root_agent, app, tools, memory, observability
│   ├── agent.py                      # Coordinator, 3 specialist sub-agents, compaction App
│   ├── memory.py                     # Persistent sessions, local/Vertex memory, async consolidation
│   ├── secrets.py                    # Env & Google Cloud Secret Manager loader
│   ├── tools/chess_tools.py          # Pydantic-validated python-chess & curriculum tools
│   └── plugins/
│       ├── guardrails.py             # Scope/safety & HITL before_model/before_tool hooks
│       ├── pii_redaction.py          # Recursive regex + optional Cloud DLP scrubber
│       └── observability.py          # JSON logging, OpenTelemetry spans, intent/outcome plugin
├── evals/
│   ├── chess_coach.evalset.json      # 5-case ADK golden evaluation dataset
│   └── eval_config.json              # Trajectory & response match thresholds
├── terraform/                        # GCP APIs, Artifact Registry, Secret Manager, Cloud Run v2
├── .github/workflows/ci.yml          # GitHub Actions CI: pytest, Terraform validate, ADK evals
└── tests/                            # Pytest suites for Steps 1–4
```
