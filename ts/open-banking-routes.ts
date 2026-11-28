// Express open-banking routes for the naira-pay-demo fixture (GAD-010: consent checked on every call).
import express from "express";
import axios from "axios";
import { requireConsent, validate_consent } from "./security";

const app = express();
const openBankingRouter = express.Router();

openBankingRouter.get("/open-banking/accounts/:id", async (req, res) => {  // gad-expect: GAD-010
  res.json(await accounts.get(req.params.id));
});

app.post("/open-banking/payments/:id/cancel", (req, res) => res.json({ ok: true }));  // gad-expect: GAD-010 gad-expect: GAD-005 T1 gad-expect: GAD-008

openBankingRouter.get("/open-banking/accounts/:id/balance", requireConsent, async (req, res) => {  // compliant: consent middleware
  res.json({ balance: 0 });
});

app.post("/open-banking/payments", (req, res) => {  // compliant for GAD-010: org consent check called; gad-expect: GAD-005 T1 gad-expect: GAD-008
  validate_consent(req, "payments");
  res.json({});
});

app.get("/accounts/:id", (req, res) => res.json({}));  // compliant: not an open-banking route

export async function fetchFromBank(id: string) {
  return axios.get(`https://bank.example.ng/open-banking/accounts/${id}`);  // compliant: outbound HTTP client, not a route
}
