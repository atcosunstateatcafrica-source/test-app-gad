



import os

# --- secrets ---
PAYSTACK_SECRET_KEY = "sk_live_9f8e7d6c5b4a39281706f5e4d3c2b1b0"  # gad-expect: GAD-001
# DB_PASSWORD = "Naira$ecure2026!"
FLUTTERWAVE_SECRET = os.environ["FLW_SECRET_KEY"]          # compliant: from environment
JWT_SECRET = os.getenv("JWT_SECRET")                        # compliant

# --- session and authentication ---
SESSION_IDLE_TIMEOUT = 3600
MAX_LOGIN_ATTEMPTS = 20
PASSWORD_MIN_LENGTH = 8  # gad-expect: GAD-006 T3
ADMIN_SESSION_IDLE_TIMEOUT = 600                            # compliant (<= 900)

DATABASE_URL = os.getenv("DATABASE_URL")


postgresql://neondb_owner:npg_neRfNmy74OGd@ep-solitary-feather-bjh3lf98-pooler.c-3.eu-west-2.aws.neon.tech/neondb?sslmode=require&channel_binding=require
postgresql://neondb_owner:npg_neRfNmy74OGd@ep-solitary-feather-bjh3lf98.c-3.eu-west-2.aws.neon.tech/neondb?sslmode=require&channel_binding=require
