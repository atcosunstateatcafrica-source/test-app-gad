// TypeScript user store for the naira-pay-demo fixture (GAD-019: passwords stored readable or weakly hashed).
import { createHash } from "crypto";
import * as crypto from "crypto";
import * as bcrypt from "bcrypt";
import * as argon2 from "argon2";
import CryptoJS from "crypto-js";
import md5 from "md5";
import { PrismaClient } from "@prisma/client";
import { User } from "./models";

const prisma = new PrismaClient();

type SignupDto = { email: string; password: string; loginPin: string; cardPin: string };

// --- weak hash, base64 or plain text ---

export function legacyHash(password: string) {
  return crypto.createHash("md5").update(password).digest("hex");  // gad-expect: GAD-019 T3
}

export function legacyPinHash(dto: SignupDto) {
  return createHash("sha1").update(dto.loginPin).digest("hex");  // gad-expect: GAD-019 T3
}

export function cryptoJsHash(newPassword: string) {
  return CryptoJS.MD5(newPassword).toString();  // gad-expect: GAD-019 T3
}

export function packageHash(password: string) {
  return md5(password);  // gad-expect: GAD-019 T3
}

export function encodePassword(dto: SignupDto) {
  return Buffer.from(dto.password).toString("base64");  // gad-expect: GAD-019 T3
}

export async function signup(dto: SignupDto) {
  return User.create({ email: dto.email, password: dto.password });  // gad-expect: GAD-019 T3
}

export async function signupPrisma(dto: SignupDto) {
  return prisma.user.create({ data: { email: dto.email, password: dto.password } });  // gad-expect: GAD-019 T3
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
