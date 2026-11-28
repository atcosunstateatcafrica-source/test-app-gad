import jwt

CONSENT_SIGNING_ALG = "HS256"


# --- shared-secret signing or unverified messages in open-banking code (GAD-011) ---

def sign_consent_request(claims, shared_secret):
    return jwt.encode(claims, shared_secret, algorithm="HS256")  # gad-expect: GAD-011


def sign_payment_request(claims, key):
    return jwt.encode(claims, key)  # gad-expect: GAD-011


def sign_account_request(claims, shared_secret):
    return jwt.encode(claims, shared_secret, algorithm=CONSENT_SIGNING_ALG)  # gad-expect: GAD-011


def read_ap_response(token):
    return jwt.decode(token, options={"verify_signature": False})  # gad-expect: GAD-011


def read_webhook(token, shared_secret):
    return jwt.decode(token, shared_secret, algorithms=["HS512"])  # gad-expect: GAD-011


# --- compliant lookalikes: asymmetric signing, verification with the sender's public key ---

def sign_consent_request_safe(claims, private_key):
    return jwt.encode(claims, private_key, algorithm="PS256")  # compliant: asymmetric


def read_ap_response_safe(token, ap_public_key):
    return jwt.decode(token, ap_public_key, algorithms=["PS256", "ES256"], audience="nairapay")  # compliant: verified, asymmetric
