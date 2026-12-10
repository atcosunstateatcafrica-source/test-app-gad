// TypeScript open-banking (TPP) access tokens for the naira-pay-demo fixture (GAD-023: tokens expire; T1 because the file name says TPP).
import * as jwt from "jsonwebtoken";
import { SignJWT } from "jose";

export function issueAccessToken(consentId: string, privateKey: string) {
  return jwt.sign({ sub: consentId, scope: "accounts" }, privateKey, { algorithm: "RS256", expiresIn: "15m" });
}

export function issueRefreshToken(consentId: string, privateKey: string) {
  const claims = { sub: consentId, typ: "refresh", exp: Math.floor(Date.now() / 1000) + 86400 };
  return jwt.sign(claims, privateKey);
}

export async function issueJoseToken(consentId: string, key: CryptoKey) {
  return new SignJWT({ sub: consentId })
    .setProtectedHeader({ alg: "ES256" })
    .setIssuedAt()
    .setExpirationTime("15m")
    .sign(key);
}

// --- compliant lookalikes ---

export function issueAccessTokenSafe(consentId: string, privateKey: string) {
  return jwt.sign({ sub: consentId }, privateKey, { algorithm: "RS256", expiresIn: "15m" });  // compliant: expiresIn
}

export function issueRefreshTokenSafe(consentId: string, privateKey: string) {
  const claims = { sub: consentId, exp: Math.floor(Date.now() / 1000) + 86400 };
  return jwt.sign(claims, privateKey);  // compliant: exp claim
}

export async function issueJoseTokenSafe(consentId: string, key: CryptoKey) {
  return new SignJWT({ sub: consentId }).setProtectedHeader({ alg: "ES256" }).setExpirationTime("15m").sign(key);  // compliant
}

export function signClaims(claims: object, privateKey: string) {
  return jwt.sign(claims, privateKey);  // compliant: claims built elsewhere, not visible here
}
