// TypeScript card charging for the naira-pay-demo fixture (GAD-003: card data in logs).
import { Logger } from "@nestjs/common";
import winston from "winston";
import { maskPan } from "./masking";

const logger = winston.createLogger({});

// --- full card number, CVV or PIN written to logs ---

export class CardChargeService {
  private readonly logger = new Logger(CardChargeService.name);

  charge(dto: { cardNumber: string; cvv: string; cardPin: string }) {
    this.logger.log(`Charging card ${dto.cardNumber}`);  // gad-expect: GAD-003
    this.logger.debug("auth payload", { cvv: dto.cvv });  // gad-expect: GAD-003
  }
}

export function pinRetry(cardPin: string) {
  console.warn("PIN retry for", cardPin);  // gad-expect: GAD-003
}

export function declined(customerCardNumber: string) {
  logger.error(`declined: ${customerCardNumber}`);  // gad-expect: GAD-003
}

export function partialMask(card: { pan: string }) {
  logger.info(`card ${card.pan.slice(0, 12)}`);  // gad-expect: GAD-003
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
