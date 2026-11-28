import jwt


def issue_web_session(user_id, app_secret):
    # compliant: the app's own session token, not open-banking code, so GAD-011 does not apply
    return jwt.encode({"sub": user_id}, app_secret, algorithm="HS256")  # gad-expect: GAD-023
