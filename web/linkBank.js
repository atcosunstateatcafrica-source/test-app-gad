// Bank linking for the naira-pay-demo fixture (GAD-018: no screen scraping).
import { connectAccount } from "./openBankingClient";

export async function linkBank(consentToken) {
  return connectAccount(consentToken);  // compliant: open-banking API
}
