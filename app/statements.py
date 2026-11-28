import json
import os
import subprocess


# --- shell commands and eval built from values (GAD-013) ---

def export_statement(account_id):
    os.system(f"pdfgen --account {account_id} --out /tmp/statement.pdf")  # gad-expect: GAD-013


def archive_month(month):
    cmd = "tar czf /archive/ledger-" + month + ".tgz /data/ledger"
    subprocess.run(cmd, shell=True)  # gad-expect: GAD-013


def disk_usage(path):
    return subprocess.getoutput("du -sh %s" % path)  # gad-expect: GAD-013


def apply_fee_rule(expression, amount):
    return eval(expression)  # gad-expect: GAD-013


# --- compliant lookalikes: fixed argument lists, no shell, constant commands, safe parsing ---

def export_statement_safe(account_id):
    subprocess.run(["pdfgen", "--account", account_id, "--out", "/tmp/statement.pdf"], check=True)  # compliant: argument list, no shell


def archive_month_safe(month):
    subprocess.run(["tar", "czf", f"/archive/ledger-{month}.tgz", "/data/ledger"], shell=False)  # compliant: shell=False


def rotate_logs():
    os.system("logrotate /etc/logrotate.d/gad")  # compliant: constant command


def load_fee_table(raw):
    return json.loads(raw)  # compliant: safe parser
