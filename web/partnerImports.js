// Named import of jsonwebtoken in a partner integration whose name does not mention open banking (GAD-011 outbound tracking).
import { sign } from "jsonwebtoken";

export async function pushStatement(claims, privateKey, url) {
  const token = sign(claims, privateKey, { algorithm: "ES256" });
  return fetch(url, { method: "POST", body: token });
}

export async function pushStatementSafe(claims, privateKey, url) {
  const token = sign(claims, privateKey, { algorithm: "ES256" });
  return fetch(url, { method: "POST", body: token });  // compliant: asymmetric
}

export function issueSession(res, userId, secret) {
  res.cookie("session", sign({ sub: userId }, secret, { expiresIn: "15m" }));  // own session cookie, not open-banking code
}
