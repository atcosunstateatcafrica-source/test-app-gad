from flask import Flask
from flask_wtf.csrf import CSRFProtect

app = Flask(__name__)
csrf = CSRFProtect(app)


# --- CSRF protection left on ---

@app.route("/transfers", methods=["POST"])
def create_transfer():
    return {"ok": True}


# --- compliant lookalikes ---

app.config["WTF_CSRF_TIME_LIMIT"] = 3600  # compliant: other CSRF setting, protection still on


@app.route("/statements", methods=["POST"])
def request_statement():  # compliant: protected by CSRFProtect
    return {"ok": True}
