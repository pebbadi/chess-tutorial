"""PII and secret redaction pipeline for logs and memory persistence.

Provides `redact_pii(value)` to recursively scrub strings, dicts, lists, and
tuples before they are written to structured logs or persisted to the memory
bank.

Supports optional Google Cloud DLP (`google-cloud-dlp`) de-identification when
`ENABLE_CLOUD_DLP=TRUE` and `GOOGLE_CLOUD_PROJECT` is configured, with a clean
zero-dependency fallback to local compiled-regex scrubbing for offline dev and
automated testing.
"""

from __future__ import annotations

import logging
import os
import re
from typing import Any

logger = logging.getLogger(__name__)

# ---------------------------------------------------------------------------
# Compiled PII & Secret Regex Patterns
# ---------------------------------------------------------------------------

# Order matters: scrub secrets and structured IDs (CC, SSN, email) before
# general phone numbers so patterns do not partially collide.
_SECRET_PATTERNS: tuple[re.Pattern[str], ...] = (
    # Bearer tokens (e.g., "Bearer eyJhbGciOi...")
    re.compile(r"\bBearer\s+[A-Za-z0-9\-._~+/]+=*", re.I),
    # Google API keys (AIza...)
    re.compile(r"\bAIza[0-9A-Za-z\-_]{20,}\b"),
    # OpenAI / generic sk- keys (sk-... or sk-proj-...)
    re.compile(r"\bsk-(?:proj-)?[A-Za-z0-9\-_]{16,}\b"),
    # GitHub personal access tokens (ghp_, gho_, ghu_, ghs_, ghr_)
    re.compile(r"\bgh[pousr]_[A-Za-z0-9]{20,}\b"),
)

_EMAIL_PATTERN = re.compile(
    r"\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b"
)

_SSN_PATTERN = re.compile(r"\b\d{3}-\d{2}-\d{4}\b")

# 13-19 digit credit card numbers separated by spaces or hyphens
_CREDIT_CARD_PATTERN = re.compile(
    r"(?<!\d)(?:\d{4}[-\s]?){3}\d{1,7}(?!\d)"
)

# US/international phone numbers (e.g., +1-555-123-4567, (555) 123-4567, 555-123-4567)
_PHONE_PATTERN = re.compile(
    r"(?<!\w)(?:\+?\d{1,3}[\s.-]?)?(?:\(\d{3}\)|\d{3})[\s.-]\d{3}[\s.-]\d{4}\b"
)

_CLOUD_DLP_INFO_TYPES = (
    "EMAIL_ADDRESS",
    "PHONE_NUMBER",
    "US_SOCIAL_SECURITY_NUMBER",
    "CREDIT_CARD_NUMBER",
    "GCP_API_KEY",
)


# ---------------------------------------------------------------------------
# Optional Google Cloud DLP Integration
# ---------------------------------------------------------------------------


def _try_cloud_dlp_redact(text: str) -> str | None:
    """De-identify text with Google Cloud DLP if enabled and installed.

    Returns the redacted string on success, or `None` to fall back to the local
    regex scrubber.
    """
    enabled = os.getenv("ENABLE_CLOUD_DLP", "FALSE").strip().upper() == "TRUE"
    project_id = os.getenv("GOOGLE_CLOUD_PROJECT", "").strip()
    if not enabled or not project_id:
        return None

    try:
        from google.cloud import dlp_v2  # type: ignore[import-not-found]
    except ImportError:
        logger.debug(
            "ENABLE_CLOUD_DLP=TRUE but google-cloud-dlp is not installed; "
            "falling back to local regex PII scrubber."
        )
        return None

    try:
        client = dlp_v2.DlpServiceClient()
        parent = f"projects/{project_id}"
        inspect_config = {
            "info_types": [{"name": name} for name in _CLOUD_DLP_INFO_TYPES]
        }
        deidentify_config = {
            "info_type_transformations": {
                "transformations": [
                    {
                        "primitive_transformation": {
                            "replace_with_info_type_config": {}
                        }
                    }
                ]
            }
        }
        response = client.deidentify_content(
            request={
                "parent": parent,
                "inspect_config": inspect_config,
                "deidentify_config": deidentify_config,
                "item": {"value": text},
            }
        )
        return str(response.item.value)
    except Exception as exc:  # noqa: BLE001
        logger.warning(
            "Google Cloud DLP de-identification failed (%s); falling back to local regex scrubber.",
            exc,
        )
        return None


def _redact_string_regex(text: str) -> str:
    """Apply compiled regex redactions to a single string."""
    scrubbed = text
    for secret_pattern in _SECRET_PATTERNS:
        scrubbed = secret_pattern.sub("[REDACTED_SECRET]", scrubbed)
    scrubbed = _EMAIL_PATTERN.sub("[REDACTED_EMAIL]", scrubbed)
    scrubbed = _SSN_PATTERN.sub("[REDACTED_SSN]", scrubbed)
    scrubbed = _CREDIT_CARD_PATTERN.sub("[REDACTED_CARD]", scrubbed)
    scrubbed = _PHONE_PATTERN.sub("[REDACTED_PHONE]", scrubbed)
    return scrubbed


def redact_string(text: str) -> str:
    """Redact PII and secrets from a string using optional Cloud DLP + local regex."""
    if not text:
        return text
    dlp_result = _try_cloud_dlp_redact(text)
    # Always run local regex afterwards as defense-in-depth for custom API key formats
    return _redact_string_regex(dlp_result if dlp_result is not None else text)


def redact_pii(value: Any) -> Any:
    """Recursively scrub PII and secrets from strings, dicts, lists, and tuples.

    Safe to call on arbitrary tool arguments, log payloads, and memory entries.
    Non-string primitive values (int, float, bool, None) are returned unchanged.
    """
    if isinstance(value, str):
        return redact_string(value)
    if isinstance(value, dict):
        return {
            (redact_string(k) if isinstance(k, str) else k): redact_pii(v)
            for k, v in value.items()
        }
    if isinstance(value, list):
        return [redact_pii(item) for item in value]
    if isinstance(value, tuple):
        return tuple(redact_pii(item) for item in value)
    return value
