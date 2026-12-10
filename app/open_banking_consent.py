"""Open-banking consent records for the naira-pay-demo fixture (GAD-014: consent expires and access stops)."""
from dataclasses import dataclass
from datetime import datetime, timedelta, timezone

from sqlalchemy import Column, DateTime, String

from .db import Base

# --- consent model or check missing expiry, last use or withdrawal ---


class OpenBankingConsent(Base):
    __tablename__ = "open_banking_consents"
    id = Column(String, primary_key=True)
    customer_id = Column(String)
    expires_at = Column(DateTime)
    last_used_at = Column(DateTime)
    revoked_at = Column(DateTime, nullable=True)


def ensure_consent_active(consent):
    now = datetime.now(timezone.utc)
    if consent.revoked_at is not None or consent.expires_at <= now:
        raise PermissionError("consent expired or withdrawn")
    if now - consent.last_used_at > timedelta(days=180):
        raise PermissionError("consent unused for 180 days")


# --- compliant lookalikes ---


@dataclass
class AccountAccessConsent:  # compliant: all three recorded
    customer_id: str
    scopes: list
    expires_at: datetime
    last_used_at: datetime
    revoked_at: datetime | None = None


@dataclass
class TermsConsent:  # compliant: general consent, no account-access fields, so no 180-day rule
    customer_id: str
    accepted_at: datetime


def check_open_banking_consent(consent):  # compliant: refuses expired, idle (180 days) or withdrawn consent
    now = datetime.now(timezone.utc)
    if consent.revoked_at is not None or consent.expires_at <= now:
        raise PermissionError("consent expired or withdrawn")
    if now - consent.last_used_at > timedelta(days=180):
        raise PermissionError("consent unused for 180 days")
