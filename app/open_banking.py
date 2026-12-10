from fastapi import FastAPI
from .security import validate_consent

app = FastAPI()


@app.get("/open-banking/accounts/{account_id}/transactions")
def list_transactions(account_id, request):
    validate_consent(request, scope="transactions")
    return {"transactions": []}


@app.get("/open-banking/accounts/{account_id}/balance")
def account_balance(account_id, request):                   # compliant
    validate_consent(request, scope="balance")
    return {"balance": 0}
