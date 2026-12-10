// TypeScript automated decisions for the naira-pay-demo fixture (GAD-012: decisions are recorded;
// GAD-009: model-driven declines have a human-review path).

// --- a model decides an outcome for a person, with no record or a record with no model version ---

import { audit_log } from "./security";
import { queueForHumanReview } from "./review";

const MODEL_VERSION = "credit-2026.11";

export async function decideLoan(application: { id: string; features: number[] }, model: Model) {
  const score = await model.predict(application.features);
  const status = score < 0.4 ? "declined" : "approved";
  audit_log("loan.decided", { applicationId: application.id, status, modelVersion: MODEL_VERSION });
  if (status === "declined") return queueForHumanReview(application.id, "low score");
  return status;
}

export class RiskService {
  constructor(private readonly riskModel: Model, private readonly decisionLog: DecisionLog) {}

  async decideOverdraft(customer: { id: string; features: number[] }) {
    const approved = (await this.riskModel.predict(customer.features)) > 0.7;
    await this.decisionLog.record({ customerId: customer.id, approved, modelVersion: MODEL_VERSION });
    return approved;
  }

  // --- compliant lookalikes ---

  async assessRisk(customer: { id: string; features: number[] }) {  // compliant: risk class only, no approve/decline outcome
    const risk = await this.riskModel.classify(customer.features);
    await this.decisionLog.record({ customerId: customer.id, risk });
    return risk;
  }

  async approveCreditLimit(customer: { id: string; income: number }) {  // compliant: hand-written rule, no model decides
    const limit = customer.income * 3;
    await this.decisionLog.record({ customerId: customer.id, limit, ruleVersion: "limits-2026.11" });
    return limit;
  }
}

export const evaluateClaim = async (claim: { amount: number }) => {  // compliant: hand-written rule, no model decides
  if (claim.amount > 1000) return "refer";
  return "approve";
};

export function formatName(customer: { name: string }) {  // compliant: not a decision
  return customer.name.trim();
}
