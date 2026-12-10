// TypeScript open-banking consent for the naira-pay-demo fixture (GAD-014: consent expires and access stops).
import { Column, Entity, PrimaryColumn } from "typeorm";

// --- consent model or check missing expiry, last use or withdrawal ---

@Entity()
export class Consent {
  @PrimaryColumn() id: string;
  @Column("simple-array") scopes: string[];
  @Column("simple-array") accountIds: string[];
  @Column() expiresAt: Date;
  @Column() lastUsedAt: Date;
  @Column() status: "ACTIVE" | "REVOKED";
}

export interface TppConsent {
  tppId: string;
  grantedAt: Date;
  expiresAt: Date;
  lastUsedAt: Date;
  status: "ACTIVE" | "REVOKED";
}

export function verifyConsent(consent: { expiresAt: Date; lastUsedAt: Date; status: "ACTIVE" | "REVOKED" }) {
  const now = Date.now();
  if (consent.status === "REVOKED" || consent.expiresAt.getTime() <= now) throw new Error("consent expired or withdrawn");
  if (now - consent.lastUsedAt.getTime() > 180 * 24 * 3600 * 1000) throw new Error("consent unused for 180 days");
}

// --- compliant lookalikes ---

@Entity()
export class AccountAccessConsent {  // compliant: all three recorded
  @PrimaryColumn() id: string;
  @Column("simple-array") permissions: string[];
  @Column() expiresAt: Date;
  @Column() lastUsedAt: Date;
  @Column() status: "ACTIVE" | "REVOKED";
}

export class MarketingConsent {  // compliant: marketing consent, no 180-day rule
  optedIn: boolean;
}

export class ConsentGuard {  // compliant: a guard, not a data model
  canActivate() { return true; }
}

export function validateConsent(consent: AccountAccessConsent) {  // compliant: all three checked
  const now = Date.now();
  if (consent.status === "REVOKED" || consent.expiresAt.getTime() <= now) throw new Error("consent expired or withdrawn");
  if (now - consent.lastUsedAt.getTime() > 180 * 24 * 3600 * 1000) throw new Error("consent unused for 180 days");
}
