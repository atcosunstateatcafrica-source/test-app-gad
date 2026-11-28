// ES-module imports of jsonwebtoken in open-banking code (GAD-011).
// require() and default-import cases are in openBankingClient.js.
import * as jwt from "jsonwebtoken";
import { sign, decode, verify } from "jsonwebtoken";

// --- shared-secret signing or unverified messages ---

export function signConsentRequest(claims, secret) {
  return jwt.sign(claims, secret, { algorithm: "HS256" });  // gad-expect: GAD-011
}

export function readApResponse(token) {
  return jwt.decode(token);  // gad-expect: GAD-011
}

export function signPaymentRequest(claims, secret) {
  return sign(claims, secret);  // gad-expect: GAD-011
}

export function readWebhook(token) {
  return decode(token);  // gad-expect: GAD-011
}

// --- compliant lookalikes ---

export function signConsentRequestSafe(claims, privateKey) {
  return jwt.sign(claims, privateKey, { algorithm: "PS256" });  // compliant: asymmetric
}

export function readApResponseSafe(token, apPublicKey) {
  return verify(token, apPublicKey, { algorithms: ["PS256"] });  // compliant: verified with public key
}
