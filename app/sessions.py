from datetime import datetime, timedelta, timezone

import jwt


def issue_web_session(user_id, app_secret):
    # the app's own session token, not open-banking code, so GAD-011 does not apply
    return jwt.encode({"sub": user_id, "exp": datetime.now(timezone.utc) + timedelta(minutes=15)}, app_secret, algorithm="HS256")
