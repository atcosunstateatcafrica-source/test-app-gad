"""Payee and contact-detail changes for the naira-pay-demo fixture (GAD-020: notify the account holder)."""
from fastapi import FastAPI
from .notifications import notify_account_holder, sms_client

app = FastAPI()

# --- changes with no notification to the account holder ---


@app.post("/payees")
def create(request):  # gad-expect: GAD-020
    return payee_store.add(request.user, request.json())


def update_beneficiary_account(user, account):  # gad-expect: GAD-020
    user.beneficiary_account = account
    user.save()


def change_phone_number(user, phone):  # gad-expect: GAD-020
    user.phone = phone
    user.save()


# --- compliant lookalikes ---


def add_payee(user, payee):  # compliant: org notification function
    payee_store.add(user, payee)
    notify_account_holder(user, "A new payee was added to your account")


@app.delete("/beneficiaries/{beneficiary_id}")
def remove_beneficiary(beneficiary_id, request):  # compliant: SMS sent
    payee_store.remove(beneficiary_id)
    sms_client.send(request.user.phone, "A beneficiary was removed from your account")


@app.get("/payees")
def list_payees(request):  # compliant: read-only route
    return payee_store.list(request.user)


def update_email_preferences(user, prefs):  # compliant: preferences, not the e-mail address
    user.email_prefs = prefs
