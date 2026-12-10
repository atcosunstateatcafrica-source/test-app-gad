import logging
from datetime import datetime, timedelta, timezone

logger = logging.getLogger("audit")


def require_mfa(fn):
    return fn


def audit_log(event, **fields):
    logger.info(event, extra=fields)


def validate_consent(request, scope):
    consent = request.state.consent
    now = datetime.now(timezone.utc)
    if consent.revoked_at is not None or consent.expires_at <= now:
        raise PermissionError("consent expired or withdrawn")
    if now - consent.last_used_at > timedelta(days=180):
        raise PermissionError("consent unused for 180 days")
    if scope not in consent.scopes:
        raise PermissionError("scope not granted")
    return True


def queue_for_human_review(application, reason):
    return {"status": "pending_review", "reason": reason}


def mask_pan(pan):
    return pan[:6] + "******" + pan[-4:]


def mask_identifier(value):
    return "*" * (len(value) - 4) + value[-4:]
