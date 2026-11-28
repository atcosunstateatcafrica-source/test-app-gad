from flask import Blueprint

from .extensions import csrf, limiter

bp = Blueprint("transfers", __name__)


# --- CSRF protection switched off, with csrf imported from extensions.py (GAD-015) ---

@csrf.exempt  # gad-expect: GAD-015
@bp.route("/transfers/bulk", methods=["POST"])
def bulk_transfer():
    return {"ok": True}


# --- compliant lookalikes ---

@limiter.exempt  # compliant: rate-limit exemption, not CSRF
@bp.route("/transfers/status", methods=["GET"])
def transfer_status():
    return {"ok": True}


@bp.route("/transfers", methods=["POST"])
def create_transfer():  # compliant: CSRF protection applies
    return {"ok": True}
