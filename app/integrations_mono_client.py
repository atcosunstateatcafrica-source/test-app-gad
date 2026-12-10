from datetime import datetime, timedelta, timezone

import httpx
import jwt
import requests

# A partner integration that does not mention open banking in its file name.
# Shared-secret signed tokens sent to another institution's server are caught by outbound tracking (GAD-011).


def fetch_linked_accounts(claims, private_key, partner_url):
    token = jwt.encode(claims, private_key, algorithm="PS256")
    return requests.get(partner_url, headers={"Authorization": f"Bearer {token}"}, timeout=10)


def initiate_transfer(claims, private_key, partner_client, partner_url):
    body = jwt.encode(claims, private_key, algorithm="PS256")
    return partner_client.post(partner_url, content=body)


def sync_ledger(claims, private_key, url):
    sess = requests.Session()
    token = jwt.encode(claims, private_key, algorithm="PS256")
    return sess.put(url, data=token, timeout=10)


def push_statement(claims, private_key, url):
    with httpx.Client() as conn:
        token = jwt.encode(claims, private_key, algorithm="ES256")
        return conn.post(url, json={"jws": token})


# --- compliant lookalikes: session tokens stay with the app's own client; asymmetric tokens may be sent ---

def login(user_id, app_secret, response):
    token = jwt.encode({"sub": user_id, "exp": datetime.now(timezone.utc) + timedelta(minutes=15)}, app_secret, algorithm="HS256")
    response.set_cookie("session", token)  # compliant: own session cookie, not sent to another server
    return {"access_token": token}  # compliant: returned to the app's own client


def fetch_linked_accounts_safe(claims, private_key, partner_url):
    token = jwt.encode(claims, private_key, algorithm="PS256")
    return requests.get(partner_url, headers={"Authorization": f"Bearer {token}"})  # compliant: asymmetric


def cache_session(user_id, app_secret, cache):
    token = jwt.encode({"sub": user_id, "exp": datetime.now(timezone.utc) + timedelta(minutes=15)}, app_secret, algorithm="HS256")
    cache.put(f"session:{user_id}", token)  # compliant: cache, not an HTTP call


def queue_session(user_id, app_secret, q):
    token = jwt.encode({"sub": user_id, "exp": datetime.now(timezone.utc) + timedelta(minutes=15)}, app_secret, algorithm="HS256")
    q.put(token)  # compliant: in-process queue, not an HTTP call
