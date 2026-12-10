from .security import audit_log, queue_for_human_review

MODEL_VERSION = "credit-2026.11"


def decide_loan(application, model):
    score = model.predict(application.features)
    status = "declined" if score < 0.4 else "approved"
    audit_log("loan.decided", application_id=application.id, status=status, model_version=MODEL_VERSION)
    if status == "declined":
        return queue_for_human_review(application, reason="low score")
    return {"status": status}


def decide_loan_reviewed(application, model):
    score = model.predict(application.features)
    audit_log("loan.scored", application_id=application.id, score=score, model_version=MODEL_VERSION)
    if score < 0.4:
        return queue_for_human_review(application, reason="low score")
    return {"status": "approved"}
