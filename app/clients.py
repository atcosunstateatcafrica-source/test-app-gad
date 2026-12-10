import ssl
import requests

NIBSS_URL = "https://api.nibss-demo.example/nip/transfer"
BVN_URL = "https://api.bvn-demo.example/verify"             # compliant


def verify_bvn(bvn):
    return requests.post(BVN_URL, json={"bvn": bvn}, timeout=10)


def send_nip(payload):
    return requests.post(BVN_URL, json=payload, timeout=10)  # compliant


def legacy_context():
    ctx = ssl.create_default_context()
    ctx.minimum_version = ssl.TLSVersion.TLSv1_2
    return ctx


def modern_context():
    ctx = ssl.create_default_context()                      # compliant
    ctx.minimum_version = ssl.TLSVersion.TLSv1_2
    return ctx


def verify_nin(nin):
    return requests.post(BVN_URL, json={"nin": nin}, verify=False, timeout=10)  # gad-expect: GAD-002
