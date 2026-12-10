import jwt

CONSENT_SIGNING_ALG = "PS256"


# --- asymmetric signing, verification with the sender's public key ---

def sign_consent_request(claims, private_key):
    return jwt.encode(claims, private_key, algorithm="PS256")


def sign_payment_request(claims, private_key):
    return jwt.encode(claims, private_key, algorithm="PS256")


def sign_account_request(claims, private_key):
    return jwt.encode(claims, private_key, algorithm=CONSENT_SIGNING_ALG)


def read_ap_response(token, ap_public_key):
    return jwt.decode(token, ap_public_key, algorithms=["PS256", "ES256"], audience="nairapay")


def read_webhook(token, sender_public_key):
    return jwt.decode(token, sender_public_key, algorithms=["PS256", "ES256"], audience="nairapay")


# --- compliant lookalikes: asymmetric signing, verification with the sender's public key ---

def sign_consent_request_safe(claims, private_key):
    return jwt.encode(claims, private_key, algorithm="PS256")  # compliant: asymmetric


def read_ap_response_safe(token, ap_public_key):
    return jwt.decode(token, ap_public_key, algorithms=["PS256", "ES256"], audience="nairapay")  # compliant: verified, asymmetric
