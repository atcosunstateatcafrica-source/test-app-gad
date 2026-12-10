// ES-module imports of jsonwebtoken in open-banking code (GAD-011).
// require() and default-import cases are in openBankingClient.js.
import * as jwt from "jsonwebtoken";
import { sign, verify } from "jsonwebtoken";

// --- asymmetric signing, verification with the sender's public key ---

export function signConsentRequest(claims, privateKey) {
  return jwt.sign(claims, privateKey, { algorithm: "PS256" });
}

export function readApResponse(token, apPublicKey) {
  return jwt.verify(token, apPublicKey, { algorithms: ["PS256"] });
}

export function signPaymentRequest(claims, privateKey) {
  return sign(claims, privateKey, { algorithm: "PS256" });
}

export function readWebhook(token, senderPublicKey) {
  return verify(token, senderPublicKey, { algorithms: ["PS256"] });
}

// --- compliant lookalikes ---

export function signConsentRequestSafe(claims, privateKey) {
  return jwt.sign(claims, privateKey, { algorithm: "PS256" });  // compliant: asymmetric
}

export function readApResponseSafe(token, apPublicKey) {
  return verify(token, apPublicKey, { algorithms: ["PS256"] });  // compliant: verified with public key
}
