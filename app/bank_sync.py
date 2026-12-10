"""Bank account sync for the naira-pay-demo fixture (GAD-018: no screen scraping)."""
from .open_banking_client import fetch_transactions


def sync_statement(customer, consent):
    # compliant: open-banking API with the customer's consent
    return fetch_transactions(customer.account_id, consent_id=consent.id)


def save_bank_details(form):
    # compliant: bank name and account number are not login credentials; the app's own password is not a bank login
    return {"bank_name": form["bank_name"], "bank_account_number": form["bank_account_number"], "password": form["password"]}
