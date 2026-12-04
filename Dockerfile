# Production container image for Chess Mastery + Google ADK AI Coach
FROM python:3.11-slim

ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1 \
    PORT=8080

WORKDIR /app

# Install uv for fast, reproducible dependency resolution
RUN pip install --no-cache-dir uv

COPY pyproject.toml ./
RUN uv pip install --system --no-cache -r pyproject.toml

# Copy backend and static frontend assets
COPY server.py index.html styles.css ./
COPY js/ ./js/
COPY chess_coach_agent/ ./chess_coach_agent/

# Run as non-root user for container hardening
RUN useradd --create-home --shell /bin/bash appuser \
    && mkdir -p /app/.adk \
    && chown -R appuser:appuser /app
USER appuser

EXPOSE 8080

CMD ["uvicorn", "server:app", "--host", "0.0.0.0", "--port", "8080"]
