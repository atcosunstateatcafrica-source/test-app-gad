"""AI credit assistant for the naira-pay-demo fixture (GAD-017: identifiers never sent to external AI)."""
import anthropic
import requests
from openai import OpenAI
from .security import mask_identifier

openai_client = OpenAI()
claude = anthropic.Anthropic()

# --- identifiers reaching an external AI call ---


def assess_risk(customer):
    prompt = f"Assess credit risk for BVN {customer.bvn}, NIN {customer.nin}"
    return openai_client.chat.completions.create(model="gpt-4o", messages=[{"role": "user", "content": prompt}])  # gad-expect: GAD-017


def explain_decline(card_number, amount):
    message = {"role": "user", "content": f"Why was card {card_number} declined for {amount}?"}
    return claude.messages.create(model="claude-sonnet", max_tokens=300, messages=[message])  # gad-expect: GAD-017


def summarise_account(form):
    payload = {"model": "gpt-4o-mini", "input": f"Summarise account {form['account_number']}"}
    return requests.post("https://api.openai.com/v1/responses", json=payload)  # gad-expect: GAD-017


def tax_question(customer, llm):
    return llm.invoke(f"Is TIN {customer.tin} valid?")  # gad-expect: GAD-017


# --- compliant lookalikes: masked, last 4, internal reference, or not an AI call ---


def assess_risk_safe(customer):
    prompt = f"Assess credit risk for customer {customer.kyc_ref}, BVN ending {customer.bvn[-4:]}"
    return openai_client.chat.completions.create(model="gpt-4o", messages=[{"role": "user", "content": prompt}])  # compliant: reference + last 4


def explain_decline_safe(card_number, amount):
    content = f"Why was card {mask_identifier(card_number)} declined for {amount}?"
    return claude.messages.create(model="claude-sonnet", max_tokens=300, messages=[{"role": "user", "content": content}])  # compliant: masked


def notify_bvn_verified(customer, sms_client):
    return sms_client.messages.create(to=customer.phone, body=f"BVN {customer.bvn[-4:]} verified")  # compliant: SMS, not AI
