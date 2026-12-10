import json
import os
import subprocess


# --- shell commands and eval built from values (GAD-013) ---

def export_statement(account_id):
    subprocess.run(["pdfgen", "--account", account_id, "--out", "/tmp/statement.pdf"], check=True)


def archive_month(month):
    subprocess.run(["tar", "czf", f"/archive/ledger-{month}.tgz", "/data/ledger"], check=True)


def disk_usage(path):
    return subprocess.run(["du", "-sh", path], capture_output=True, text=True, check=True).stdout


FEE_RULES = {
    "flat_50": lambda amount: 50,
    "half_percent": lambda amount: amount * 0.005,
    "none": lambda amount: 0,
}


def apply_fee_rule(expression, amount):
    return FEE_RULES[expression](amount)


# --- compliant lookalikes: fixed argument lists, no shell, constant commands, safe parsing ---

def export_statement_safe(account_id):
    subprocess.run(["pdfgen", "--account", account_id, "--out", "/tmp/statement.pdf"], check=True)  # compliant: argument list, no shell


def archive_month_safe(month):
    subprocess.run(["tar", "czf", f"/archive/ledger-{month}.tgz", "/data/ledger"], shell=False)  # compliant: shell=False


def rotate_logs():
    os.system("logrotate /etc/logrotate.d/gad")  # compliant: constant command


def load_fee_table(raw):
    return json.loads(raw)  # compliant: safe parser
