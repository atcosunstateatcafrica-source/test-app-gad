// Renamed imports of jsonwebtoken in open-banking code (GAD-011).
import { sign as signJws, decode as readJws } from "jsonwebtoken";
const { sign: s, decode: d } = require("jsonwebtoken");

// --- shared-secret signing or unverified messages ---

export function signMandate(claims, secret) {
  return signJws(claims, secret, { algorithm: "HS256" });  // gad-expect: GAD-011
}

export function readMandate(token) {
  return readJws(token);  // gad-expect: GAD-011
}

export function signRefund(claims, secret) {
  return s(claims, secret);  // gad-expect: GAD-011
}

export function readRefund(token) {
  return d(token);  // gad-expect: GAD-011
}

// --- compliant lookalike ---

export function signMandateSafe(claims, privateKey) {
  return signJws(claims, privateKey, { algorithm: "PS256" });  // compliant: asymmetric
}
