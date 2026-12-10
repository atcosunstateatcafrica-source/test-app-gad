"""Staff back-office console. Staff and admin accounts are in scope of PCI DSS Requirement 8,
so GAD-005, GAD-006 and GAD-019 keep their full tier in this file (binding_only paths)."""
import bcrypt
from fastapi import FastAPI

from .security import audit_log, require_mfa

app = FastAPI()

ADMIN_SESSION_TIMEOUT = 600


@app.post("/admin/payouts")
@require_mfa
def approve_payout(req):
    audit_log("payout.approved", amount=req.amount)
    return {"status": "approved"}


def hash_staff_password(staff_password):
    return bcrypt.hashpw(staff_password.encode(), bcrypt.gensalt())
