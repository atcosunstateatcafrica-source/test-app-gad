import hashlib
import os

from Crypto.Cipher import AES, ARC4, DES
from Crypto.PublicKey import RSA
from cryptography.hazmat.primitives.asymmetric import rsa
from cryptography.hazmat.primitives.ciphers import Cipher, algorithms, modes
from cryptography.hazmat.primitives.ciphers.aead import AESGCM, ChaCha20Poly1305


# --- weak encryption (GAD-024) ---

def encrypt_statement_des(data):
    cipher = DES.new(os.urandom(8), DES.MODE_CBC, iv=os.urandom(8))  # gad-expect: GAD-024
    return cipher.encrypt(data)


def legacy_card_vault_cipher(key):
    return Cipher(algorithms.TripleDES(key), modes.CBC(os.urandom(8)))  # gad-expect: GAD-024


def obfuscate_reference(key, data):
    return ARC4.new(key).encrypt(data)  # gad-expect: GAD-024


def encrypt_block_ecb(key, data):
    return AES.new(key, AES.MODE_ECB).encrypt(data)  # gad-expect: GAD-024


def signing_key_small():
    return rsa.generate_private_key(public_exponent=65537, key_size=1024)  # gad-expect: GAD-024


def partner_key_small():
    return RSA.generate(1024)  # gad-expect: GAD-024


# --- compliant lookalikes: strong algorithm, mode and key size, or hashing for checksums ---

def encrypt_statement(key, data):
    nonce = os.urandom(12)
    return nonce + AESGCM(key).encrypt(nonce, data, None)  # compliant: AES-GCM


def encrypt_message(key, data):
    nonce = os.urandom(12)
    return nonce + ChaCha20Poly1305(key).encrypt(nonce, data, None)  # compliant: ChaCha20-Poly1305


def card_vault_cipher(key):
    return Cipher(algorithms.AES(key), modes.CBC(os.urandom(16)))  # compliant: AES-CBC, random IV


def encrypt_block_gcm(key, data):
    return AES.new(key, AES.MODE_GCM).encrypt_and_digest(data)  # compliant: PyCryptodome AES-GCM


def signing_key():
    return rsa.generate_private_key(public_exponent=65537, key_size=3072)  # compliant: RSA-3072


def partner_key():
    return RSA.generate(2048)  # compliant: RSA-2048


def file_checksum(path):
    with open(path, "rb") as fh:
        return hashlib.md5(fh.read()).hexdigest()  # compliant: checksum, not encryption
