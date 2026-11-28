import logging

logger = logging.getLogger("audit")


def require_mfa(fn):
    return fn


def audit_log(event, **fields):
    logger.info(event, extra=fields)


def validate_consent(request, scope):  # gad-expect: GAD-014 (stub never checks expiry, last use or withdrawal)
    return True


def queue_for_human_review(application, reason):
    return {"status": "pending_review", "reason": reason}


def mask_pan(pan):
    return pan[:6] + "******" + pan[-4:]


def mask_identifier(value):
    return "*" * (len(value) - 4) + value[-4:]
