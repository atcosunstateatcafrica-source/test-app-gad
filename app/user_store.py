import base64
import hashlib
import os

import bcrypt
from argon2 import PasswordHasher
from django.contrib.auth.hashers import make_password

from accounts.models import Customer

_hasher = PasswordHasher()


# --- authentication factors stored readable or weakly hashed (GAD-019) ---

def hash_password_md5(password):
    return hashlib.md5(password.encode()).hexdigest()  # gad-expect: GAD-019 T3


def hash_login_pin(customer, login_pin):
    customer.pin_hash = hashlib.sha1(login_pin.encode()).hexdigest()  # gad-expect: GAD-019 T3


def legacy_hash(new_password):
    return hashlib.new("sha1", new_password.encode()).hexdigest()  # gad-expect: GAD-019 T3


def encode_password(form):
    return base64.b64encode(form.password.encode())  # gad-expect: GAD-019 T3


def save_customer(customer, raw_password):
    customer.password = raw_password  # gad-expect: GAD-019 T3
    customer.save()


def register_customer(email, password):
    return Customer.objects.create(email=email, password=password)  # gad-expect: GAD-019 T3


# --- compliant lookalikes: strong password hashing, or MD5 of a non-password value ---

def hash_password(password):
    return bcrypt.hashpw(password.encode(), bcrypt.gensalt())  # compliant: bcrypt


def hash_login_pin_safe(login_pin):
    return _hasher.hash(login_pin)  # compliant: argon2


def derive_key(password):
    salt = os.urandom(16)
    return salt + hashlib.pbkdf2_hmac("sha256", password.encode(), salt, 600_000)  # compliant: PBKDF2


def save_customer_safe(customer, raw_password):
    customer.password = make_password(raw_password)  # compliant: Django hasher
    customer.save()


def register_customer_safe(email, password):
    return Customer.objects.create_user(email=email, password=password)  # compliant: create_user hashes


def statement_fingerprint(statement_bytes):
    return hashlib.md5(statement_bytes).hexdigest()  # compliant: not a password


class LoginForm:
    def __init__(self, username, password):
        self.username = username
        self.password = password  # compliant: held in memory, not stored
