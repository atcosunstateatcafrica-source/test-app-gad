// Renamed import of jsonwebtoken in a partner integration whose name does not mention open banking (GAD-011 outbound tracking).
import { sign as s } from "jsonwebtoken";

export async function pushBalance(claims, secret, url) {
  const token = s(claims, secret, { algorithm: "HS384" });
  return fetch(url, { method: "POST", body: token });  // gad-expect: GAD-011
}

export function issueSession(res, userId, secret) {
  res.cookie("session", s({ sub: userId }, secret));  // compliant for GAD-011: own session cookie, not sent out; gad-expect: GAD-023 (no expiry)
}
