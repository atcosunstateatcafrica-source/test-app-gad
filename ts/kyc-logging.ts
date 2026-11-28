// TypeScript KYC logging for the naira-pay-demo fixture (GAD-016: BVN, NIN and TIN in logs).
import { Logger } from "@nestjs/common";
import winston from "winston";
import { mask_identifier } from "./masking";

const logger = winston.createLogger({});

// --- raw BVN, NIN or TIN written to logs ---

export class KycService {
  private readonly logger = new Logger(KycService.name);

  verify(customer: { bvn: string; ninNumber: string }) {
    this.logger.log(`Verifying BVN ${customer.bvn}`);  // gad-expect: GAD-016
    this.logger.warn("NIN check failed for " + customer.ninNumber);  // gad-expect: GAD-016
  }
}

export function recordTaxProfile(customerTin: string) {
  console.log("tax profile", customerTin);  // gad-expect: GAD-016
}

export function auditKyc(bvn: string) {
  logger.info("kyc.completed", { bvn });  // gad-expect: GAD-016
}

export function onboardingFailed(req: { body: { bankVerificationNumber: string } }) {
  logger.error(`onboarding failed: ${req.body.bankVerificationNumber}`);  // gad-expect: GAD-016
}

// --- compliant lookalikes: masked, last 4 digits, internal reference, or names that only contain the letters ---

export function verifySafe(customer: { bvn: string; nin: string }) {
  logger.info(`Verifying BVN ${mask_identifier(customer.bvn)}`);  // masked
  logger.info(`NIN ending ${customer.nin.slice(-4)}`);  // last 4 only
}

export function auditSafe(kycRef: string, bvnVerified: boolean, isBvnLinked: boolean) {
  logger.info("kyc.completed", { kycRef, bvnVerified, isBvnLinked });  // reference and flags, not the identifier
}

export function greetOfficer(martin: string, latinName: string, setting: string, ninja: string) {
  console.log("officer", martin, latinName, setting, ninja);  // 'martin', 'latin', 'setting', 'ninja' are not tin/nin
}

export function respond(res: { json: (body: unknown) => void }, bvn: string) {
  res.json({ bvn });  // API response to the account owner, not a log
}
