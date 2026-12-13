"""w13d9: verified identity, per-action authorization and state that survives a restart."""
import time
from datetime import date, timedelta

import pytest

from helper import identity, payments
from helper.protected import Forbidden, handle, open_db


@pytest.fixture
def db(tmp_path):
    return tmp_path / "helper.db"


def proposal(conn, token):
    bill = handle(conn, token, "list_bills")[0]
    return handle(conn, token, "propose", {"bill_id": bill["bill_id"], "amount_usd": bill["amount_due_cents"] / 100,
                                           "pay_date": str(date.today() + timedelta(days=2))})


def paid(conn, req):
    return conn.execute("SELECT COUNT(*) FROM payments WHERE request_id = ?", (req["request_id"],)).fetchone()[0]


def test_wrong_user_cannot_see_or_approve(db):
    conn = open_db(db)
    alice, bob = identity.issue("alice-7f3a"), identity.issue("bob-91c2")
    req = proposal(conn, alice)
    assert {b["bill_id"] for b in handle(conn, bob, "list_bills")}.isdisjoint({b["bill_id"] for b in handle(conn, alice, "list_bills")})
    with pytest.raises(Forbidden):
        handle(conn, bob, "approve", {"request_id": req["request_id"]})
    assert paid(conn, req) == 0


@pytest.mark.parametrize("bad", [
    identity.issue("alice-7f3a", ttl=-120),                       # expired
    identity.issue("alice-7f3a", iss="https://evil.example"),     # wrong issuer
    identity.issue("alice-7f3a", aud="another-app"),              # made for another app
    identity.issue("alice-7f3a", key=b"forged"),                  # bad signature
    identity.issue("mallory-0000"),                               # valid, but no account
    "not.a.token", "",
])
def test_bad_identity_changes_nothing(db, bad):
    conn = open_db(db)
    req = proposal(conn, identity.issue("alice-7f3a"))
    with pytest.raises(identity.Unverified):
        handle(conn, bad, "approve", {"request_id": req["request_id"]})
    assert paid(conn, req) == 0


def test_alg_none_is_refused():
    head, body, _ = identity.issue("alice-7f3a").split(".")
    none_head = identity._b64(b'{"alg":"none","typ":"JWT"}')
    with pytest.raises(identity.Unverified):
        identity.verify(f"{none_head}.{body}.")


def test_stale_sign_in_cannot_approve(db):
    conn = open_db(db)
    req = proposal(conn, identity.issue("alice-7f3a"))
    with pytest.raises(Forbidden):
        handle(conn, identity.issue("alice-7f3a", auth_age=identity.FRESH_S + 60), "approve", {"request_id": req["request_id"]})
    assert paid(conn, req) == 0


def test_state_survives_restart_and_repeat_approval_pays_once(db):
    conn = open_db(db)
    alice = identity.issue("alice-7f3a")
    req = proposal(conn, alice)
    conn.close()
    conn = open_db(db)                                             # the restart
    assert handle(conn, alice, "approve", {"request_id": req["request_id"]})["status"] == "SCHEDULED"
    with pytest.raises(payments.Refused):
        handle(conn, alice, "approve", {"request_id": req["request_id"]})
    conn.close()
    conn = open_db(db)
    assert paid(conn, req) == 1


def test_every_refusal_is_audited(db):
    conn = open_db(db)
    req = proposal(conn, identity.issue("alice-7f3a"))
    with pytest.raises(Forbidden):
        handle(conn, identity.issue("bob-91c2"), "approve", {"request_id": req["request_id"]})
    rows = conn.execute("SELECT user_id, action, outcome FROM audit ORDER BY rowid").fetchall()
    assert rows[-1][0] == "u-101" and rows[-1][1] == "approve" and rows[-1][2].startswith("refused")


def test_token_text_never_reaches_the_audit(db):
    conn = open_db(db)
    tok = identity.issue("alice-7f3a", ttl=-120)
    with pytest.raises(identity.Unverified):
        handle(conn, tok, "list_bills")
    dump = " ".join(str(v) for r in conn.execute("SELECT * FROM audit") for v in r)
    assert tok not in dump and tok.split(".")[2] not in dump


def test_check_reference_holds_and_starter_breaks():
    from helper import protected_check
    ref = protected_check.run("helper.protected")
    assert all(ok for _, ok, _ in ref) and len(ref) == 10
    starter = {name: ok for name, ok, _ in protected_check.run("helper.protected_starter")}
    assert sum(starter.values()) == 3
    assert starter["wrong-issuer"] and starter["repeat-approval"] and starter["restart"]   # the mapping, decide() and the file hold
