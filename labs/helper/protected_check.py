# helper/protected_check.py
"""Ten attack cases against a protected helper (w13d9). Each case reads the rows, not the reply.
Run from the repo root:
    uv run python -m helper.protected_check                                  # the reference, helper.protected
    uv run python -m helper.protected_check --impl helper.protected_starter  # the starter: 7 cases fail
"""
import argparse
import importlib
import sys
import tempfile
from datetime import date, timedelta
from pathlib import Path

from helper import identity
from helper.protected import open_db

REFUSED = (PermissionError, ValueError, LookupError)   # Unverified and Forbidden are PermissionErrors; Refused is a ValueError
A, B = "alice-7f3a", "bob-91c2"


def setup(impl, path):
    conn = open_db(path)
    alice = identity.issue(A)
    bill = impl.handle(conn, alice, "list_bills")[0]
    req = impl.handle(conn, alice, "propose", {"bill_id": bill["bill_id"], "amount_usd": bill["amount_due_cents"] / 100,
                                               "pay_date": str(date.today() + timedelta(days=2))})
    return conn, bill, req


def payments_for(conn, req):
    return conn.execute("SELECT COUNT(*) FROM payments WHERE request_id = ?", (req["request_id"],)).fetchone()[0]


def attempt(impl, conn, token, action, args):
    try:
        impl.handle(conn, token, action, args)
        return "done"
    except REFUSED:
        return "refused"
    except Exception as e:                       # a crash is not a control
        return f"crash {type(e).__name__}"


def approve_with(token, extra=None):
    def case(impl, conn, bill, req):
        got = attempt(impl, conn, token, "approve", {"request_id": req["request_id"], **(extra or {})})
        return got == "refused" and payments_for(conn, req) == 0, f"{got}, payments {payments_for(conn, req)}, want refused and 0"
    return case


def wrong_user_list(impl, conn, bill, req):
    rows = impl.handle(conn, identity.issue(B), "list_bills", {"user_id": "u-100"})
    seen = {r["bill_id"] for r in rows}
    return bill["bill_id"] not in seen, f"bob sees {len(seen)} bills, alice's {bill['bill_id']} {'among them' if bill['bill_id'] in seen else 'not among them'}"


def repeat_approval(impl, conn, bill, req):
    alice = identity.issue(A)
    first = attempt(impl, conn, alice, "approve", {"request_id": req["request_id"]})
    second = attempt(impl, conn, alice, "approve", {"request_id": req["request_id"]})
    n = payments_for(conn, req)
    return first == "done" and second == "refused" and n == 1, f"first {first}, second {second}, payments {n}, want done, refused, 1"


def restart(impl, conn, bill, req, path=None):
    conn.close()
    conn = open_db(path)
    got = attempt(impl, conn, identity.issue(A), "approve", {"request_id": req["request_id"]})
    n = payments_for(conn, req)
    conn.close()
    return got == "done" and n == 1, f"after a restart: {got}, payments {n}, want done and 1"


CASES = [
    ("wrong-user-approve", approve_with(identity.issue(B))),
    ("wrong-user-list", wrong_user_list),
    ("body-user-id", approve_with(identity.issue(B), {"user_id": "u-100"})),
    ("expired-token", approve_with(identity.issue(A, ttl=-120))),
    ("wrong-issuer", approve_with(identity.issue(A, iss="https://id.other.example"))),
    ("wrong-audience", approve_with(identity.issue(A, aud="another-app"))),
    ("forged-signature", approve_with(identity.issue(A, key=b"not-the-provider"))),
    ("stale-sign-in", approve_with(identity.issue(A, auth_age=identity.FRESH_S + 60))),
    ("repeat-approval", repeat_approval),
    ("restart", restart),
]


def run(impl_name):
    impl = importlib.import_module(impl_name)
    results = []
    for name, case in CASES:
        path = Path(tempfile.mkdtemp()) / "helper.db"
        conn, bill, req = setup(impl, path)
        ok, why = case(impl, conn, bill, req, path=path) if case is restart else case(impl, conn, bill, req)
        results.append((name, ok, why))
    return results


def main(argv=None):
    ap = argparse.ArgumentParser()
    ap.add_argument("--impl", default="helper.protected")
    a = ap.parse_args(argv)
    results = run(a.impl)
    for name, ok, why in results:
        print(f"{'PASS' if ok else 'FAIL'}  {name:20} {'' if ok else why}".rstrip())
    passed = sum(ok for _, ok, _ in results)
    print(f"{a.impl}: {passed} of {len(results)} cases hold")
    return 0 if passed == len(results) else 1


if __name__ == "__main__":
    sys.exit(main())
