// TypeScript encryption helpers for the naira-pay-demo fixture (GAD-024: strong encryption only).
import * as crypto from "crypto";
import { createCipheriv, createDecipheriv, generateKeyPairSync, randomBytes } from "crypto";
import CryptoJS from "crypto-js";
import forge from "node-forge";
import NodeRSA from "node-rsa";

// --- weak cipher, ECB mode or short RSA key ---

export function encryptLegacy(data: Buffer, key: Buffer, iv: Buffer) {
  return crypto.createCipheriv("des-ede3-cbc", key, iv).update(data);  // gad-expect: GAD-024
}

const LEGACY_ALGORITHM = "bf-cbc";
export function encryptBlowfish(data: Buffer, key: Buffer, iv: Buffer) {
  return createCipheriv(LEGACY_ALGORITHM, key, iv).update(data);  // gad-expect: GAD-024
}

export function encryptStream(data: string, key: string) {
  return CryptoJS.RC4.encrypt(data, key).toString();  // gad-expect: GAD-024
}

export function encryptBlock(data: Buffer, key: Buffer) {
  return createCipheriv("aes-256-ecb", key, null).update(data);  // gad-expect: GAD-024
}

export function encryptCryptoJsEcb(data: string, key: CryptoJS.lib.WordArray) {
  return CryptoJS.AES.encrypt(data, key, { mode: CryptoJS.mode.ECB }).toString();  // gad-expect: GAD-024
}

export function signingKeys() {
  return generateKeyPairSync("rsa", { modulusLength: 1024 });  // gad-expect: GAD-024
}

export function forgeKeys() {
  return forge.pki.rsa.generateKeyPair({ bits: 1024 });  // gad-expect: GAD-024
}

export const legacyRsa = new NodeRSA({ b: 512 });  // gad-expect: GAD-024

// --- compliant lookalikes: strong algorithms, or decrypting legacy data ---

const ALGORITHM = "aes-256-gcm";
export function encryptIdNumber(plain: string, key: Buffer) {
  const iv = randomBytes(12);
  const cipher = createCipheriv(ALGORITHM, key, iv);
  return Buffer.concat([cipher.update(plain, "utf8"), cipher.final()]);
}

export function encryptChaCha(data: Buffer, key: Buffer, nonce: Buffer) {
  return crypto.createCipheriv("chacha20-poly1305", key, nonce, { authTagLength: 16 }).update(data);
}

export function readLegacyRecord(data: Buffer, key: Buffer, iv: Buffer) {
  return createDecipheriv("des-ede3-cbc", key, iv).update(data);  // decrypting old data to migrate it
}

export function strongKeys() {
  return crypto.generateKeyPairSync("rsa", { modulusLength: 3072 });
}

export function strongForgeKeys() {
  return forge.pki.rsa.generateKeyPair({ bits: 2048 });
}
