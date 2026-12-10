// Renamed imports of jsonwebtoken in open-banking code (GAD-011).
import { sign as signJws, verify as verifyJws } from "jsonwebtoken";

// --- asymmetric signing, verification with the sender's public key ---

export function signMandate(claims, privateKey) {
  return signJws(claims, privateKey, { algorithm: "PS256" });
}

export function readMandate(token, senderPublicKey) {
  return verifyJws(token, senderPublicKey, { algorithms: ["PS256"] });
}

export function signRefund(claims, privateKey) {
  return signJws(claims, privateKey, { algorithm: "PS256" });
}

export function readRefund(token, senderPublicKey) {
  return verifyJws(token, senderPublicKey, { algorithms: ["PS256"] });
}

// --- compliant lookalike ---

export function signMandateSafe(claims, privateKey) {
  return signJws(claims, privateKey, { algorithm: "PS256" });  // compliant: asymmetric
}
