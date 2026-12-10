// TypeScript card charging for the naira-pay-demo fixture (GAD-003: card data in logs).
import { Logger } from "@nestjs/common";
import winston from "winston";
import { maskPan } from "./masking";

const logger = winston.createLogger({});

// --- full card number, CVV or PIN written to logs ---

export class CardChargeService {
  private readonly logger = new Logger(CardChargeService.name);

  charge(dto: { cardNumber: string; cvv: string; cardPin: string }) {
    this.logger.log(`Charging card ${maskPan(dto.cardNumber)}`);
    this.logger.debug("auth payload prepared");  // CVV is never logged
  }
}

export function pinRetry(cardPin: string) {
  console.warn("PIN retry");  // PIN is never logged
}

export function declined(customerCardNumber: string) {
  logger.error(`declined: ${maskPan(customerCardNumber)}`);
}

export function partialMask(card: { pan: string }) {
  logger.info(`card ${maskPan(card.pan)}`);
}

// --- compliant lookalikes: masked, last 4 digits, token, or not a log ---

export function chargedSafe(dto: { cardNumber: string; cardToken: string }) {
  logger.info(`Charged ${maskPan(dto.cardNumber)}`);  // masked by a mask* helper
  logger.info(`card ending ${dto.cardNumber.slice(-4)}`);  // last 4 only (PCI 3.4.1)
  logger.info("charged", { cardToken: dto.cardToken, cardType: "visa" });  // token and type, not card data
}

export function sendToProcessor(client: { post: (url: string, body: unknown) => void }, cvv: string) {
  client.post("/authorise", { cvv });  // sent for authorisation, not logged
}
