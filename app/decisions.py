"""Automated credit decisions for the naira-pay-demo fixture (GAD-012: decisions are recorded)."""
from .security import audit_log

MODEL_VERSION = "credit-limit-2026.11"

# --- a model decides an outcome for a person, with no record or a record with no model version ---


def approve_loan(application, model):
    score = model.predict([application.features])[0]
    result = "approved" if score > 0.6 else "declined"
    audit_log("loan.decided", application_id=application.id, result=result, model_version=MODEL_VERSION)
    return result


def set_overdraft(customer, model):
    approved = model.predict_proba([customer.features])[0][1] > 0.7
    audit_log("overdraft.decided", customer_id=customer.id, approved=approved, model_version=MODEL_VERSION)
    return approved


def underwrite_loan_application(application, model):
    result = model.predict([application.features])[0]
    audit_log("loan.underwritten", application_id=application.id, result=result, model_version=MODEL_VERSION)
    return result


# --- compliant lookalikes ---


def set_credit_limit(customer, model):  # compliant: recorded with model version and input reference
    limit = model.predict([customer.features])[0] * 3
    audit_log("credit_limit.set", customer_id=customer.id, limit=limit, model_version=MODEL_VERSION)
    return limit


def assess_claim(claim):  # compliant: hand-written rule, no model decides (outside the narrowed rule)
    if claim.amount > 500_000:
        return "refer"
    return "approve"


def assess_risk(customer, model):  # compliant: risk score only, no approve/decline outcome for the person
    return model.predict([customer.features])[0]


def format_statement(rows):  # compliant: not a decision about a person
    return "\n".join(rows)
