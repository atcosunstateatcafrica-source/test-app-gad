"""Staff back-office console. Staff and admin accounts are in scope of PCI DSS Requirement 8,
so GAD-005, GAD-006 and GAD-019 keep their full tier in this file (binding_only paths)."""
import hashlib

from fastapi import FastAPI

from .security import audit_log

app = FastAPI()

ADMIN_SESSION_TIMEOUT = 3600  # gad-expect: GAD-006 T2


@app.post("/admin/payouts")
def approve_payout(req):  # gad-expect: GAD-005 T1
    audit_log("payout.approved", amount=req.amount)
    return {"status": "approved"}


def hash_staff_password(staff_password):
    return hashlib.md5(staff_password.encode()).hexdigest()  # gad-expect: GAD-019 T1
