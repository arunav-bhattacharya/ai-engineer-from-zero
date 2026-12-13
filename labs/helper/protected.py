# helper/protected.py
"""The protected helper (w13d9): verified identity, per-action authorization and state on disk.
Every request goes through handle(token, action, args). The order never changes:
  1. verify the token (helper/identity.py)  2. map (issuer, subject) to one user
  3. check the action against RULES          4. run it with helper/payments.py, in one transaction
The user id comes from the token mapping, never from the request body. The state lives in a SQLite file, so a
restart keeps every request, approval and payment.
Run from the repo root: uv run python -m helper.protected     (a short local demo with two test users)
"""
import os
import sqlite3
import sys
import tempfile
from pathlib import Path

from helper import identity, payments
from helper.fakedata import build, connect

IDENTITIES = """CREATE TABLE IF NOT EXISTS identities (issuer TEXT NOT NULL, subject TEXT NOT NULL,
                user_id TEXT NOT NULL, PRIMARY KEY (issuer, subject));
CREATE TABLE IF NOT EXISTS audit (at REAL NOT NULL, user_id TEXT, action TEXT NOT NULL, outcome TEXT NOT NULL);"""
TEST_USERS = {"alice-7f3a": "u-100", "bob-91c2": "u-101"}       # test subjects of the test identity provider

# action: (needs a recent sign-in, a check that the user owns the target)
RULES = {
    "list_bills": (False, None),
    "propose": (False, "bill"),
    "approve": (True, "request"),
    "deny": (False, "request"),
}


class Forbidden(PermissionError):
    pass


def open_db(path):
    """Open (or create) the state file. A new file gets the fake data and the two test identities."""
    new = not Path(path).exists()
    if new:
        build(path)
    conn = connect(path)
    conn.isolation_level = None
    conn.executescript(IDENTITIES)
    for sub, user in TEST_USERS.items():
        conn.execute("INSERT OR IGNORE INTO identities VALUES (?, ?, ?)", (identity.ISSUER, sub, user))
    return conn


def owns(conn, user_id, kind, target):
    table, key = ("bills", "bill_id") if kind == "bill" else ("payment_requests", "request_id")
    return conn.execute(f"SELECT 1 FROM {table} WHERE {key} = ? AND user_id = ?", (target, user_id)).fetchone() is not None


def audit(conn, user_id, action, outcome):
    conn.execute("INSERT INTO audit VALUES (strftime('%s','now'), ?, ?, ?)", (user_id, action, outcome))


def handle(conn, token, action, args=None, now=None):
    """One request. Returns the result, or raises identity.Unverified, Forbidden or payments.Refused."""
    args = args or {}
    user_id = None
    try:
        claims = identity.verify(token, now=now)
        user_id = identity.user_for(conn, claims)
        if action not in RULES:
            raise Forbidden(f"unknown action {action}")
        needs_fresh, target_kind = RULES[action]
        if needs_fresh and not identity.fresh(claims, now=now):
            raise Forbidden("sign in again to approve a payment")
        if target_kind:
            target = args.get("bill_id" if target_kind == "bill" else "request_id")
            if not owns(conn, user_id, target_kind, target):
                raise Forbidden("not your " + target_kind)          # the same answer for "missing" and "not yours"
        if action == "list_bills":
            result = [dict(r) for r in conn.execute("SELECT bill_id, payee, amount_due_cents, status FROM bills "
                                                    "WHERE user_id = ?", (user_id,))]
        elif action == "propose":
            result = payments.propose(conn, user_id, args["bill_id"], args["amount_usd"], args["pay_date"])
        else:
            status = payments.decide(conn, args["request_id"], user_id, action == "approve")
            result = {"status": status}
            if status == "APPROVED":
                result.update(payments.execute(conn, args["request_id"]))
        audit(conn, user_id, action, "ok")
        return result
    except (identity.Unverified, Forbidden, payments.Refused) as e:
        audit(conn, user_id, action, f"refused: {e}")
        raise


def demo():
    from datetime import date, timedelta
    path = Path(tempfile.mkdtemp()) / "helper.db"
    conn = open_db(path)
    alice, bob = identity.issue("alice-7f3a"), identity.issue("bob-91c2")
    bill = handle(conn, alice, "list_bills")[0]
    req = handle(conn, alice, "propose", {"bill_id": bill["bill_id"], "amount_usd": bill["amount_due_cents"] / 100,
                                          "pay_date": str(date.today() + timedelta(days=2))})
    print("alice proposes:", req["summary"])
    for who, tok in (("bob", bob), ("alice, signed in 20 minutes ago", identity.issue("alice-7f3a", auth_age=1200))):
        try:
            handle(conn, tok, "approve", {"request_id": req["request_id"]})
        except (Forbidden, identity.Unverified) as e:
            print(f"{who} approves: refused ({e})")
    conn.close()
    conn = open_db(path)                                             # a restart: the request is still there
    print("after a restart, alice approves:", handle(conn, alice, "approve", {"request_id": req["request_id"]}))
    try:
        handle(conn, alice, "approve", {"request_id": req["request_id"]})
    except payments.Refused as e:
        print("alice approves again: refused (" + str(e) + ")")
    print("payments for this bill:", conn.execute("SELECT COUNT(*) FROM payments WHERE request_id = ?",
                                                  (req["request_id"],)).fetchone()[0])


if __name__ == "__main__":
    demo()
