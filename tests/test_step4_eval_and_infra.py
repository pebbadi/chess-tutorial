"""Unit and regression tests for Step 4: evals, secret management, FastAPI server, and Terraform IaC."""

from __future__ import annotations

import json
import re
from pathlib import Path
from types import SimpleNamespace
from unittest.mock import MagicMock

from fastapi.testclient import TestClient
from google.adk.evaluation.eval_config import EvalConfig
from google.adk.evaluation.eval_set import EvalSet

from chess_coach_agent.secrets import get_gemini_api_key
from server import app as fastapi_app

REPO_ROOT = Path(__file__).resolve().parent.parent


# ---------------------------------------------------------------------------
# 1. Automated Evaluation Suite Tests
# ---------------------------------------------------------------------------


def test_evalset_and_eval_config_are_valid_adk_schemas():
    evalset_path = REPO_ROOT / "evals" / "chess_coach.evalset.json"
    config_path = REPO_ROOT / "evals" / "eval_config.json"

    assert evalset_path.exists()
    assert config_path.exists()

    evalset_data = json.loads(evalset_path.read_text(encoding="utf-8"))
    config_data = json.loads(config_path.read_text(encoding="utf-8"))

    # Validate directly against ADK Pydantic models
    parsed_evalset = EvalSet.model_validate(evalset_data)
    parsed_config = EvalConfig.model_validate(config_data)

    assert len(parsed_evalset.eval_cases) >= 5
    eval_ids = {case.eval_id for case in parsed_evalset.eval_cases}
    assert {
        "valid_fen_position_analysis",
        "spoiler_free_endgame_chapter_nudge",
        "invalid_fen_error_recovery",
        "off_topic_guardrail_refusal",
        "hitl_confirmation_reset_learner_progress",
    }.issubset(eval_ids)

    assert "tool_trajectory_avg_score" in parsed_config.criteria
    assert "response_match_score" in parsed_config.criteria


# ---------------------------------------------------------------------------
# 2. Secret Management Tests
# ---------------------------------------------------------------------------


def test_get_gemini_api_key_reads_from_env_and_ignores_placeholder(monkeypatch):
    monkeypatch.setenv("GOOGLE_API_KEY", "your_key_here")
    monkeypatch.setenv("USE_SECRET_MANAGER", "FALSE")
    assert get_gemini_api_key() is None

    monkeypatch.setenv("GOOGLE_API_KEY", "synthetic-test-key-value")
    assert get_gemini_api_key() == "synthetic-test-key-value"


def test_get_gemini_api_key_fetches_from_mock_secret_manager(monkeypatch):
    monkeypatch.delenv("GOOGLE_API_KEY", raising=False)
    monkeypatch.setenv("USE_SECRET_MANAGER", "TRUE")
    monkeypatch.setenv("GOOGLE_CLOUD_PROJECT", "synthetic-public-project")
    monkeypatch.setenv("SECRET_NAME", "gemini-api-key")

    mock_client = MagicMock()
    mock_client.access_secret_version.return_value = SimpleNamespace(
        payload=SimpleNamespace(data=b"synthetic-secret-manager-key\n")
    )

    resolved = get_gemini_api_key(client=mock_client)

    assert resolved == "synthetic-secret-manager-key"
    mock_client.access_secret_version.assert_called_once_with(
        request={
            "name": "projects/synthetic-public-project/secrets/gemini-api-key/versions/latest"
        }
    )


def test_secrets_module_has_no_hardcoded_api_keys():
    secrets_src = (REPO_ROOT / "chess_coach_agent" / "secrets.py").read_text(
        encoding="utf-8"
    )
    assert not re.search(r"AIza[0-9A-Za-z\-_]{20,}", secrets_src)
    assert not re.search(r"sk-[A-Za-z0-9\-_]{16,}", secrets_src)


# ---------------------------------------------------------------------------
# 3. FastAPI Server & Frontend Integration Tests
# ---------------------------------------------------------------------------


def test_fastapi_server_health_and_static_frontend():
    client = TestClient(fastapi_app)

    health_resp = client.get("/health")
    assert health_resp.status_code == 200
    assert health_resp.json() == {"status": "ok"}

    index_resp = client.get("/")
    assert index_resp.status_code == 200
    assert "Chess Mastery" in index_resp.text
    assert "ai-coach-drawer" in index_resp.text
    assert "uvicorn server:app" in index_resp.text

    css_resp = client.get("/styles.css")
    assert css_resp.status_code == 200
    assert ".ai-coach-drawer" in css_resp.text


# ---------------------------------------------------------------------------
# 4. Terraform IaC, Dockerfile & CI Workflow Tests
# ---------------------------------------------------------------------------


def test_terraform_files_define_secret_manager_and_cloud_run_without_secrets():
    tf_dir = REPO_ROOT / "terraform"
    expected_files = [
        "main.tf",
        "variables.tf",
        "outputs.tf",
        "terraform.tfvars.example",
    ]
    for filename in expected_files:
        assert (tf_dir / filename).exists(), f"Missing terraform/{filename}"

    main_tf = (tf_dir / "main.tf").read_text(encoding="utf-8")
    assert "google_secret_manager_secret" in main_tf
    assert "roles/secretmanager.secretAccessor" in main_tf
    assert "google_cloud_run_v2_service" in main_tf
    assert "secret_key_ref" in main_tf
    assert "google_artifact_registry_repository" in main_tf

    for filename in expected_files:
        content = (tf_dir / filename).read_text(encoding="utf-8")
        assert not re.search(r"AIza[0-9A-Za-z\-_]{20,}", content)
        assert not re.search(r"sk-[A-Za-z0-9\-_]{16,}", content)
        assert not re.search(r"ghp_[A-Za-z0-9]{20,}", content)


def test_ci_workflow_and_dockerfile_present():
    ci_path = REPO_ROOT / ".github" / "workflows" / "ci.yml"
    dockerfile_path = REPO_ROOT / "Dockerfile"

    assert ci_path.exists()
    assert dockerfile_path.exists()

    ci_text = ci_path.read_text(encoding="utf-8")
    assert "pytest -v" in ci_text
    assert "terraform fmt -check" in ci_text
    assert "terraform validate" in ci_text
    assert "adk eval chess_coach_agent" in ci_text

    docker_text = dockerfile_path.read_text(encoding="utf-8")
    assert "uvicorn" in docker_text
    assert "server:app" in docker_text
