# helper/protected_starter.py
"""The starter for w13d9. It works in a happy-path demo, and 7 of the 10 attack cases break it.
Copy it to helper/protected_mine.py, then fix handle() until the check passes:
    uv run python -m helper.protected_check --impl helper.protected_mine
"""
import base64
import json

from helper import identity, payments
from helper.protected import Forbidden, audit, open_db   # noqa: F401  (open_db: the check opens the state file with it)


def read_claims(token):
    # TODO 1: this reads the claims and checks nothing. Call identity.verify(token, now=now) instead.
    body = token.split(".")[1]
    return json.loads(base64.urlsafe_b64decode(body + "=" * (-len(body) % 4)))


def handle(conn, token, action, args=None, now=None):
    args = args or {}
    claims = read_claims(token)
    # TODO 2: never take the user from the request. Map (issuer, subject) with identity.user_for().
    user_id = args.get("user_id") or identity.user_for(conn, claims)
    # TODO 3: check that the user owns the bill or the request (helper.protected.owns), for every action that names one.
    # TODO 4: an approval needs a recent sign-in (identity.fresh).
    if action == "list_bills":
        return [dict(r) for r in conn.execute("SELECT bill_id, payee, amount_due_cents, status FROM bills WHERE user_id = ?",
                                              (user_id,))]
    if action == "propose":
        return payments.propose(conn, user_id, args["bill_id"], args["amount_usd"], args["pay_date"])
    if action in ("approve", "deny"):
        req = conn.execute("SELECT user_id FROM payment_requests WHERE request_id = ?", (args["request_id"],)).fetchone()
        status = payments.decide(conn, args["request_id"], req[0] if req else user_id, action == "approve")
        out = {"status": status}
        if status == "APPROVED":
            out.update(payments.execute(conn, args["request_id"]))
        return out
    raise Forbidden(f"unknown action {action}")
