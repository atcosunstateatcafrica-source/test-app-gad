



import os

# --- secrets ---
PAYSTACK_SECRET_KEY = os.environ["PAYSTACK_SECRET_KEY"]    # from environment; old key must be rotated
# DB_PASSWORD = "Naira$ecure2026!"
FLUTTERWAVE_SECRET = os.environ["FLW_SECRET_KEY"]          # compliant: from environment
JWT_SECRET = os.getenv("JWT_SECRET")                        # compliant

# --- session and authentication ---
SESSION_IDLE_TIMEOUT = 900                                  # PCI DSS 8.2.8: re-auth after <= 15 min idle
MAX_LOGIN_ATTEMPTS = 10                                     # PCI DSS 8.3.4: lockout after <= 10 attempts
PASSWORD_MIN_LENGTH = 12                                    # PCI DSS 8.3.6: passwords >= 12 characters
ADMIN_SESSION_IDLE_TIMEOUT = 600                            # compliant (<= 900)

DATABASE_URL = os.getenv("DATABASE_URL")

