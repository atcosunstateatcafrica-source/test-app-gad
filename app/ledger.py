import sqlalchemy
from sqlalchemy import text

from accounts.models import Account


# --- SQL text built from values (GAD-022) ---

def find_account(cursor, account_id):
    cursor.execute(f"SELECT * FROM accounts WHERE id = '{account_id}'")  # gad-expect: GAD-022
    return cursor.fetchone()


def tag_entries(cursor, tag, rows):
    sql = "UPDATE ledger_entries SET tag = '%s' WHERE id = ?" % tag
    cursor.executemany(sql, rows)  # gad-expect: GAD-022


def monthly_statement(session, account_id, month):
    query = text("SELECT * FROM ledger_entries WHERE account_id = {} AND month = '{}'".format(account_id, month))  # gad-expect: GAD-022
    return session.execute(query).fetchall()


def accounts_in_branch(branch):
    return Account.objects.raw("SELECT * FROM accounts WHERE branch = '" + branch + "'")  # gad-expect: GAD-022


def entries_by_reference(session, reference):
    return session.execute(sqlalchemy.text(f"SELECT * FROM ledger_entries WHERE ref = '{reference}'"))  # gad-expect: GAD-022


# --- compliant lookalikes: values passed separately, ORM, or constant SQL ---

def find_account_safe(cursor, account_id):
    cursor.execute("SELECT * FROM accounts WHERE id = %s", (account_id,))  # compliant: parameterised
    return cursor.fetchone()


def search_accounts(cursor, term):
    cursor.execute("SELECT * FROM accounts WHERE name LIKE %s", ("%" + term + "%",))  # compliant: + only in params
    return cursor.fetchall()


def monthly_statement_safe(session, account_id, month):
    query = text("SELECT * FROM ledger_entries WHERE account_id = :acct AND month = :month")  # compliant: bound
    return session.execute(query, {"acct": account_id, "month": month}).fetchall()


def accounts_in_branch_safe(branch):
    return Account.objects.raw("SELECT * FROM accounts WHERE branch = %s", [branch])  # compliant: parameterised


def accounts_for_owner(owner_id):
    return Account.objects.filter(owner_id=owner_id).order_by("-opened_at")  # compliant: ORM


def fx_rates(cursor):
    cursor.execute("SELECT code, rate FROM fx_rates")  # compliant: constant SQL
    return cursor.fetchall()


def ledger_columns(cursor):
    cursor.execute("SELECT id, amount, posted_at " + "FROM ledger_entries")  # compliant: literals only
    return cursor.fetchall()
