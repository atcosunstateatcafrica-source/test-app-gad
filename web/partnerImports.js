// Named import of jsonwebtoken in a partner integration whose name does not mention open banking (GAD-011 outbound tracking).
import { sign } from "jsonwebtoken";

export async function pushStatement(claims, secret, url) {
  const token = sign(claims, secret, { algorithm: "HS512" });
  return fetch(url, { method: "POST", body: token });  // gad-expect: GAD-011
}

export async function pushStatementSafe(claims, privateKey, url) {
  const token = sign(claims, privateKey, { algorithm: "ES256" });
  return fetch(url, { method: "POST", body: token });  // compliant: asymmetric
}

export function issueSession(res, userId, secret) {
  res.cookie("session", sign({ sub: userId }, secret));  // compliant for GAD-011: own session cookie, not open-banking code; gad-expect: GAD-023 (no expiry)
}
