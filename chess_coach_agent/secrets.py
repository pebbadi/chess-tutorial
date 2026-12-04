"""Secure secret management for the AI Chess Coach backend.

Reads `GOOGLE_API_KEY` from environment variables first (the recommended pattern
when Cloud Run injects secrets via `secret_key_ref`). Optionally fetches the key
from Google Cloud Secret Manager when `USE_SECRET_MANAGER=TRUE` and
`GOOGLE_CLOUD_PROJECT` is configured.

No secrets, API keys, or internal project identifiers are ever hardcoded.
"""

from __future__ import annotations

import logging
import os
from typing import Any

logger = logging.getLogger(__name__)

DEFAULT_SECRET_NAME = "gemini-api-key"


def _create_secret_manager_client() -> Any:
    """Instantiate Google Cloud SecretManagerServiceClient lazily."""
    from google.cloud import secretmanager  # type: ignore[import-not-found]

    return secretmanager.SecretManagerServiceClient()


def get_gemini_api_key(
    *,
    secret_name: str | None = None,
    secret_version: str = "latest",
    client: Any | None = None,
) -> str | None:
    """Resolve the Gemini API key securely from environment or Secret Manager.

    Resolution order:
    1. `GOOGLE_API_KEY` environment variable (populated via `.env` locally or
       Secret Manager `secret_key_ref` in Cloud Run).
    2. Google Cloud Secret Manager when `USE_SECRET_MANAGER=TRUE` and
       `GOOGLE_CLOUD_PROJECT` is set.

    Returns:
        The API key string if available, or `None` if not configured.
    """
    env_key = os.getenv("GOOGLE_API_KEY", "").strip()
    if env_key and env_key != "your_key_here":
        return env_key

    use_secret_manager = (
        os.getenv("USE_SECRET_MANAGER", "FALSE").strip().upper() == "TRUE"
    )
    project_id = os.getenv("GOOGLE_CLOUD_PROJECT", "").strip()
    if not use_secret_manager or not project_id:
        return None

    resolved_secret = (
        secret_name or os.getenv("SECRET_NAME") or DEFAULT_SECRET_NAME
    ).strip()
    resource_name = (
        f"projects/{project_id}/secrets/{resolved_secret}/versions/{secret_version}"
    )

    try:
        sm_client = client if client is not None else _create_secret_manager_client()
        response = sm_client.access_secret_version(request={"name": resource_name})
        payload_bytes = response.payload.data
        secret_value = (
            payload_bytes.decode("utf-8").strip()
            if isinstance(payload_bytes, bytes)
            else str(payload_bytes).strip()
        )
        return secret_value or None
    except ImportError:
        logger.warning(
            "USE_SECRET_MANAGER=TRUE but google-cloud-secret-manager is not installed."
        )
        return None
    except Exception as exc:  # noqa: BLE001
        logger.warning(
            "Failed to access secret '%s' from Secret Manager: %s",
            resolved_secret,
            type(exc).__name__,
        )
        return None
