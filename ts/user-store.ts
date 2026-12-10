// TypeScript user store for the naira-pay-demo fixture (GAD-019: passwords stored readable or weakly hashed).
import { createHash } from "crypto";
import * as bcrypt from "bcrypt";
import * as argon2 from "argon2";
import { PrismaClient } from "@prisma/client";
import { User } from "./models";

const prisma = new PrismaClient();

type SignupDto = { email: string; password: string; loginPin: string; cardPin: string };

// --- weak hash, base64 or plain text ---

export async function legacyHash(password: string) {
  return bcrypt.hash(password, 12);
}

export async function legacyPinHash(dto: SignupDto) {
  return argon2.hash(dto.loginPin);
}

export async function cryptoJsHash(newPassword: string) {
  return argon2.hash(newPassword);
}

export async function packageHash(password: string) {
  return bcrypt.hash(password, 12);
}

export async function encodePassword(dto: SignupDto) {
  return argon2.hash(dto.password);
}

export async function signup(dto: SignupDto) {
  const hashed = await bcrypt.hash(dto.password, 12);
  return User.create({ email: dto.email, password: hashed });
}

export async function signupPrisma(dto: SignupDto) {
  return prisma.user.create({ data: { email: dto.email, password: await argon2.hash(dto.password) } });
}

// --- compliant lookalikes: strong hashing, or not a password ---

export async function signupSafe(dto: SignupDto) {
  const hashed = await bcrypt.hash(dto.password, 12);
  return User.create({ email: dto.email, password: hashed });
}

export async function signupArgon(dto: SignupDto) {
  return prisma.user.create({ data: { email: dto.email, password: await argon2.hash(dto.password) } });
}

export function checksum(fileContents: string) {
  return createHash("sha1").update(fileContents).digest("hex");  // a file checksum, not a password
}

export function fingerprint(dto: SignupDto) {
  return createHash("sha256").update(dto.email).digest("hex");  // not a password
}

export function cardPinCheck(dto: SignupDto) {
  return createHash("md5").update(dto.cardPin).digest("hex");  // card PINs are GAD-003, not GAD-019
}

export function encodeAvatar(spin: string, opinion: string) {
  return Buffer.from(spin + opinion).toString("base64");  // 'spin' and 'opinion' are not 'pin'
}
