"""Payee and contact-detail changes for the naira-pay-demo fixture (GAD-020: notify the account holder)."""
from fastapi import FastAPI
from .notifications import notify_account_holder, sms_client

app = FastAPI()

# --- changes with no notification to the account holder ---


@app.post("/payees")
def create(request):
    payee = payee_store.add(request.user, request.json())
    notify_account_holder(request.user, "A new payee was added to your account")
    return payee


def update_beneficiary_account(user, account):
    user.beneficiary_account = account
    user.save()
    notify_account_holder(user, "A beneficiary account on your profile was changed")


def change_phone_number(user, phone):
    old_phone = user.phone
    user.phone = phone
    user.save()
    sms_client.send(old_phone, "The phone number on your account was changed")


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
