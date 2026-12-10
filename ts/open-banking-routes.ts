// Express open-banking routes for the naira-pay-demo fixture (GAD-010: consent checked on every call).
import express from "express";
import axios from "axios";
import { audit_log, requireConsent, requireMfa, validate_consent } from "./security";

const app = express();
const openBankingRouter = express.Router();

openBankingRouter.get("/open-banking/accounts/:id", requireConsent, async (req, res) => {
  res.json(await accounts.get(req.params.id));
});

app.post("/open-banking/payments/:id/cancel", requireConsent, requireMfa, (req, res) => {
  audit_log("payment.cancelled", { id: req.params.id });
  res.json({ ok: true });
});

openBankingRouter.get("/open-banking/accounts/:id/balance", requireConsent, async (req, res) => {  // compliant: consent middleware
  res.json({ balance: 0 });
});

app.post("/open-banking/payments", requireMfa, (req, res) => {
  validate_consent(req, "payments");
  audit_log("payment.created", { amount: req.body.amount });
  res.json({});
});

app.get("/accounts/:id", (req, res) => res.json({}));  // compliant: not an open-banking route

export async function fetchFromBank(id: string) {
  return axios.get(`https://bank.example.ng/open-banking/accounts/${id}`);  // compliant: outbound HTTP client, not a route
}
