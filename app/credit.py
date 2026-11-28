from .security import queue_for_human_review


def decide_loan(application, model):  # gad-expect: GAD-009; gad-expect: GAD-012 (decision not recorded)
    score = model.predict(application.features)
    if score < 0.4:
        return {"status": "declined"}
    return {"status": "approved"}


def decide_loan_reviewed(application, model):              # compliant for GAD-009; gad-expect: GAD-012 (decision not recorded)
    score = model.predict(application.features)
    if score < 0.4:
        return queue_for_human_review(application, reason="low score")
    return {"status": "approved"}
