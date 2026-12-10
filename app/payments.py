import logging
from fastapi import FastAPI
from .security import require_mfa, audit_log, mask_pan

app = FastAPI()
log = logging.getLogger(__name__)


@app.post("/transfers")
@require_mfa
def create_transfer(req):
    audit_log("transfer.created", amount=req.amount)
    log.info("charging card %s", mask_pan(req.card_number))
    return {"status": "ok"}


@app.post("/payouts")
@require_mfa
def create_payout(req):                                     # compliant: MFA + audit
    audit_log("payout.created", amount=req.amount)
    log.info("payout to card %s", mask_pan(req.card_number))  # compliant: masked
    return {"status": "ok"}


@app.get("/balance")
def get_balance(req):                                       # compliant: not money-moving
    return {"balance": 0}


@app.post("/refunds")
@require_mfa
def create_refund(req):
    audit_log("refund.created", amount=req.amount)
    log.info("refunding card %s", req.card_number)  # gad-expect: GAD-003
    return {"status": "ok"}
