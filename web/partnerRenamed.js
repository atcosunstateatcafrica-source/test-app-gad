// Renamed import of jsonwebtoken in a partner integration whose name does not mention open banking (GAD-011 outbound tracking).
import { sign as s } from "jsonwebtoken";

export async function pushBalance(claims, privateKey, url) {
  const token = s(claims, privateKey, { algorithm: "PS256" });
  return fetch(url, { method: "POST", body: token });
}

export function issueSession(res, userId, secret) {
  res.cookie("session", s({ sub: userId }, secret, { expiresIn: "15m" }));  // own session cookie, not sent out
}
