"""Open-banking (TPP) access tokens for the naira-pay-demo fixture (GAD-023: tokens expire; T1 because the file name says TPP)."""
import jwt
from datetime import datetime, timedelta, timezone


def issue_access_token(consent_id, private_key):
    exp = datetime.now(timezone.utc) + timedelta(minutes=15)
    return jwt.encode({"sub": consent_id, "scope": "accounts", "exp": exp}, private_key, algorithm="PS256")


def issue_refresh_token(consent_id, private_key):
    claims = {"sub": consent_id, "typ": "refresh"}
    claims["exp"] = datetime.now(timezone.utc) + timedelta(days=1)
    return jwt.encode(claims, private_key, algorithm="PS256")


# --- compliant lookalikes: expiry set inline, added before signing, or claims built elsewhere ---

def issue_access_token_safe(consent_id, private_key):
    exp = datetime.now(timezone.utc) + timedelta(minutes=15)
    return jwt.encode({"sub": consent_id, "exp": exp}, private_key, algorithm="PS256")  # compliant: exp claim


def issue_refresh_token_safe(consent_id, private_key):
    claims = {"sub": consent_id, "typ": "refresh"}
    claims["exp"] = datetime.now(timezone.utc) + timedelta(days=1)
    return jwt.encode(claims, private_key, algorithm="PS256")  # compliant: exp added before signing


def sign_claims(claims, private_key):
    return jwt.encode(claims, private_key, algorithm="PS256")  # compliant: claims built elsewhere, not visible here
