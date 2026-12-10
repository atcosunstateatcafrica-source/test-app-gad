// TypeScript model-driven declines for the naira-pay-demo fixture (GAD-009: a human-review path).
// Every decision here is recorded with a model version, so only GAD-009 is exercised.
import { queueForHumanReview } from "./review";

const MODEL_VERSION = "credit-2026.11";

export class LoanDecisionService {
  constructor(private readonly creditModel: Model, private readonly decisionLog: DecisionLog) {}

  async decideApplication(app: { id: string; features: number[] }) {
    const score = await this.creditModel.predict(app.features);
    const status = score < 0.4 ? "rejected" : "approved";
    await this.decisionLog.record({ applicationId: app.id, status, modelVersion: MODEL_VERSION });
    if (status === "rejected") return queueForHumanReview(app.id, "low score");
    return { status };
  }

  async decideReviewed(app: { id: string; features: number[] }) {  // compliant: declines go to a person
    const score = await this.creditModel.predict(app.features);
    const status = score < 0.4 ? "declined" : "approved";
    await this.decisionLog.record({ applicationId: app.id, status, modelVersion: MODEL_VERSION });
    if (status === "declined") return queueForHumanReview(app.id, "low score");
    return { status };
  }

  async scoreOnly(app: { id: string; features: number[] }) {  // compliant: a model scores, nothing is declined
    const score = await this.creditModel.predict(app.features);
    await this.decisionLog.record({ applicationId: app.id, score, modelVersion: MODEL_VERSION });
    return score;
  }
}

export const decideLimitIncrease = async (req: { id: string; features: number[] }, model: Model) => {
  const risk = await model.classify(req.features);
  await decisionLog.record({ requestId: req.id, risk, modelVersion: MODEL_VERSION });
  if (risk === "high") return queueForHumanReview(req.id, "high risk");
  return "approved";
};

export function checkDocuments(docs: { valid: boolean }) {  // compliant: hand-written rule, no model decides
  return docs.valid ? "accepted" : "rejected";
}
