import ssl
import requests

NIBSS_URL = "http://api.nibss-demo.example/nip/transfer"  # gad-expect: GAD-002
BVN_URL = "https://api.bvn-demo.example/verify"             # compliant


def verify_bvn(bvn):
    return requests.post(BVN_URL, json={"bvn": bvn}, verify=False)  # gad-expect: GAD-002


def send_nip(payload):
    return requests.post(BVN_URL, json=payload, timeout=10)  # compliant


def legacy_context():
    return ssl.SSLContext(ssl.PROTOCOL_TLSv1)  # gad-expect: GAD-002


def modern_context():
    ctx = ssl.create_default_context()                      # compliant
    ctx.minimum_version = ssl.TLSVersion.TLSv1_2
    return ctx
