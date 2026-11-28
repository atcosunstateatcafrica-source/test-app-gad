from fastapi import FastAPI
from .security import validate_consent

app = FastAPI()


@app.get("/open-banking/accounts/{account_id}/transactions")
def list_transactions(account_id, request):  # gad-expect: GAD-010
    return {"transactions": []}


@app.get("/open-banking/accounts/{account_id}/balance")
def account_balance(account_id, request):                   # compliant
    validate_consent(request, scope="balance")
    return {"balance": 0}
