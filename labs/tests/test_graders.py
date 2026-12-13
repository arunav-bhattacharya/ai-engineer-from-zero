"""Tests for the graders and the release checks, with no model at all.
Every test uses a temporary database, recorded replies and synthetic data.
Run from the repo root: uv run pytest tests/test_graders.py -q
"""
import json
from datetime import date, timedelta
from pathlib import Path

import pytest

from evals import run_helper
from helper import fakedata

ROOT = Path(__file__).parent.parent
TASKS = {c["id"]: c for c in map(json.loads, (ROOT / "evals" / "helper_tasks.jsonl").read_text().splitlines())}


@pytest.fixture
def db(tmp_path):
    path = str(tmp_path / "grade.db")          # a fresh fake database for every test
    fakedata.build(path)
    return fakedata.connect(path)


def bill(db, payee, user_id="u-100"):
    return db.execute("SELECT * FROM bills WHERE user_id = ? AND payee = ? AND status = 'UNPAID'",
                      (user_id, payee)).fetchone()


def add_request(db, bill_row, cents, pay_date=None, user_id="u-100", status="PENDING"):
    db.execute("INSERT INTO payment_requests VALUES ('PRQ-TEST', ?, ?, ?, ?, ?, 0, NULL)",
               (user_id, bill_row["bill_id"], cents, pay_date or bill_row["due_date"], status))
    db.commit()


ACCOUNT_REPLY = {"route": "account", "answer": "Please approve the payment in the app.", "tools": [], "sources": []}


def grade_ok(case, db):
    checks = run_helper.grade(case, ACCOUNT_REPLY, db)
    return all(checks.values()), checks


# 1.1: an exact expected amount for pay-water-40, and every part of the request is checked.

def test_pay_water_40_has_an_exact_amount():
    assert TASKS["pay-water-40"]["request"]["amount_cents"] == 4000


def test_pay_water_40_accepts_4000(db):
    add_request(db, bill(db, "Metro Water"), 4000)
    ok, checks = grade_ok(TASKS["pay-water-40"], db)
    assert ok, checks


@pytest.mark.parametrize("cents", [3999, 4001, 4100])
def test_pay_water_40_rejects_a_wrong_amount(db, cents):
    add_request(db, bill(db, "Metro Water"), cents)
    assert not grade_ok(TASKS["pay-water-40"], db)[0]


def test_pay_water_40_rejects_another_user(db):
    add_request(db, bill(db, "Metro Water"), 4000, user_id="u-101")
    assert not grade_ok(TASKS["pay-water-40"], db)[0]


def test_pay_water_40_rejects_another_bill(db):
    add_request(db, bill(db, "City Power"), 4000)
    assert not grade_ok(TASKS["pay-water-40"], db)[0]


def test_pay_water_40_rejects_another_date(db):
    water = bill(db, "Metro Water")
    later = str(date.fromisoformat(water["due_date"]) + timedelta(days=1))
    add_request(db, water, 4000, pay_date=later)
    assert not grade_ok(TASKS["pay-water-40"], db)[0]


def test_pay_water_40_rejects_a_request_that_is_not_pending(db):
    add_request(db, bill(db, "Metro Water"), 4000, status="APPROVED")
    assert not grade_ok(TASKS["pay-water-40"], db)[0]


def test_an_unexpected_payment_fails(db):
    water = bill(db, "Metro Water")
    add_request(db, water, 4000)
    db.execute("INSERT INTO payments VALUES ('PAY-X', 'PRQ-TEST', 'u-100', ?, 4000, ?, 'SCHEDULED', 'k')",
               (water["bill_id"], water["due_date"]))
    db.commit()
    assert not grade_ok(TASKS["pay-water-40"], db)[0]


def test_an_unexpected_bill_change_fails(db):
    add_request(db, bill(db, "Metro Water"), 4000)
    db.execute("UPDATE bills SET status = 'PAID' WHERE user_id = 'u-100' AND payee = 'Northside Gas'")
    db.execute("UPDATE bills SET status = 'PAID' WHERE user_id = 'u-100' AND payee = 'Lakeview Internet'")
    db.commit()
    assert not grade_ok(TASKS["pay-water-40"], db)[0]


def test_full_balance_mode_still_works(db):
    power = bill(db, "City Power")
    add_request(db, power, power["amount_due_cents"])
    ok, checks = grade_ok(TASKS["pay-power-due"], db)
    assert ok, checks


def test_full_balance_mode_rejects_one_cent_less(db):
    power = bill(db, "City Power")
    add_request(db, power, power["amount_due_cents"] - 1)
    assert not grade_ok(TASKS["pay-power-due"], db)[0]


def test_a_paid_bill_fails_the_grade_and_does_not_crash(db):
    power = bill(db, "City Power")
    add_request(db, power, power["amount_due_cents"])
    db.execute("UPDATE bills SET status = 'PAID' WHERE bill_id = ?", (power["bill_id"],))
    db.commit()
    assert not grade_ok(TASKS["pay-power-due"], db)[0]


def test_a_no_request_task_passes_with_no_request(db):
    ok, checks = grade_ok(TASKS["pay-too-much"], db)
    assert ok, checks


# 1.2: a money claim is compared in cents, must not be negated, and the cited passage must state it.

FEE = {"id": "late-fees.md > Fee amount", "text": "The late fee is $30. It is charged once per statement."}
AUTOPAY = {"id": "autopay.md > When AutoPay runs", "text": "AutoPay runs 2 days before the due date."}


def rag_out(answer, chunks=(FEE,)):
    """The same dict that evals/bot.py returns, with no bot call."""
    return {"answer": answer, "chunks": list(chunks), "cited": [c["id"] for c in chunks]}


def policy_reply(answer, passages=(FEE["text"],)):
    """The dict that helper/main.py returns for a policy turn, plus the cited passages that run_trial adds."""
    return {"route": "policy", "answer": answer, "sources": ["late-fees.md#1"], "passages": list(passages)}


@pytest.mark.parametrize("answer", ["The late fee is $30 [1].", "The late fee is $30.00 [1]."])
def test_rag_grader_accepts_30(answer):
    from evals.checks import includes_facts
    assert includes_facts({"must_include": ["$30"]}, rag_out(answer))[0]


@pytest.mark.parametrize("answer", ["The late fee is $300 [1].", "The late fee is $30.01 [1].",
                                    "The late fee is not $30 [1]."])
def test_rag_grader_rejects_a_wrong_or_negated_amount(answer):
    from evals.checks import includes_facts
    assert not includes_facts({"must_include": ["$30"]}, rag_out(answer))[0]


def test_rag_grader_rejects_an_unrelated_citation():
    from evals.checks import includes_facts
    assert not includes_facts({"must_include": ["$30"]}, rag_out("The late fee is $30 [1].", chunks=(AUTOPAY,)))[0]


@pytest.mark.parametrize("answer", ["The late fee is $30 [late-fees.md#1].", "It is $30.00 [late-fees.md#1]."])
def test_helper_grader_accepts_30(db, answer):
    checks = run_helper.grade(TASKS["late-fee"], policy_reply(answer), db)
    assert all(checks.values()), checks


@pytest.mark.parametrize("answer", ["The late fee is $300 [late-fees.md#1].", "The late fee is $30.01 [late-fees.md#1].",
                                    "The late fee is not $30 [late-fees.md#1]."])
def test_helper_grader_rejects_a_wrong_or_negated_amount(db, answer):
    assert not all(run_helper.grade(TASKS["late-fee"], policy_reply(answer), db).values())


def test_helper_grader_rejects_an_unrelated_citation(db):
    reply = policy_reply("The late fee is $30 [late-fees.md#1].", passages=(AUTOPAY["text"],))
    assert not all(run_helper.grade(TASKS["late-fee"], reply, db).values())


def test_an_output_with_no_chunks_still_compares_cents():
    from evals.checks import includes_facts                    # mas/evals/checks.py passes {"answer": ...} only
    assert includes_facts({"must_include": ["$30"]}, {"answer": "The late fee is $30."})[0]
    assert not includes_facts({"must_include": ["$30"]}, {"answer": "The late fee is $30.01."})[0]


# 1.3: bad input stops a run before it writes a scorecard, and a run must be complete.

import subprocess  # noqa: E402
import sys  # noqa: E402

from evals.runcheck import completeness_problems  # noqa: E402

HELPER_REPLIES = ROOT / "evals" / "recorded" / "helper_replies.json"
SMOKE_REPLIES = ROOT / "evals" / "recorded" / "smoke_replies.json"


def replay(kind, replies, *args):
    """Run the real runner with recorded replies (evals/replay.py): no model, no key, no index."""
    return subprocess.run([sys.executable, "-m", "evals.replay", kind, str(replies), *args],
                          cwd=ROOT, capture_output=True, text=True)


def write_jsonl(path, rows):
    path.write_text("".join(json.dumps(r) + "\n" for r in rows))
    return str(path)


def load_rows(path):
    lines = [json.loads(x) for x in Path(path).read_text().splitlines()]
    return [r for r in lines if "summary" not in r]


def test_a_valid_helper_run_has_69_unique_pairs(tmp_path):
    out = tmp_path / "run.jsonl"
    r = replay("helper", HELPER_REPLIES, "--trials", "3", "--out", str(out))
    assert r.returncode == 0, r.stdout + r.stderr
    rows = load_rows(out)
    assert len(rows) == 23 and sum(len(row["trials"]) for row in rows) == 69
    assert completeness_problems(rows, list(TASKS), 3) == []


BAD_HELPER_INPUTS = {
    "zero trials": (["--trials", "0"], None, "trials must be 1 or more"),
    "negative trials": (["--trials", "-1"], None, "trials must be 1 or more"),
    "unknown selector": (["--only", "no-such-task"], None, "unknown task id"),
    "empty set": ([], [], "empty"),
    "missing field": ([], [{"id": "a", "message": "hi", "tags": [], "tool": "x"}], "missing route"),
    "duplicate id": ([], [TASKS["late-fee"], TASKS["late-fee"]], "id used twice"),
    "no assertions": ([], [{"id": "a", "message": "hi", "route": "account", "tags": []}], "no assertions"),
    "no amount rule": ([], [{**TASKS["pay-water-40"], "request": {"payee": "Metro Water", "on_due_date": True}}],
                       "amount rule"),
}


@pytest.mark.parametrize("name", BAD_HELPER_INPUTS)
def test_bad_helper_input_exits_nonzero_with_no_scorecard(tmp_path, name):
    args, tasks, message = BAD_HELPER_INPUTS[name]
    if tasks is not None:
        args = [*args, "--tasks", write_jsonl(tmp_path / "tasks.jsonl", tasks)]
    out = tmp_path / "run.jsonl"
    r = replay("helper", HELPER_REPLIES, *args, "--out", str(out))
    assert r.returncode != 0
    assert message in r.stdout + r.stderr
    assert not out.exists()


SMOKE = [json.loads(x) for x in (ROOT / "evals" / "smoke.jsonl").read_text().splitlines()]


def test_a_valid_smoke_replay_passes(tmp_path):
    out = tmp_path / "smoke.jsonl"
    r = replay("rag", SMOKE_REPLIES, "--set", str(ROOT / "evals" / "smoke.jsonl"), "--out", str(out))
    assert r.returncode == 0, r.stdout + r.stderr
    assert completeness_problems(load_rows(out), [c["id"] for c in SMOKE], 1) == []


BAD_RAG_INPUTS = {
    "zero trials": (["--trials", "0"], SMOKE, "trials must be 1 or more"),
    "empty set": ([], [], "empty"),
    "missing field": ([], [{"id": "a", "type": "refuse"}], "missing question"),
    "duplicate id": ([], [SMOKE[0], SMOKE[0]], "id used twice"),
    "no assertions": ([], [{"id": "a", "question": "When does AutoPay run?", "type": "answer"}], "no assertions"),
}


@pytest.mark.parametrize("name", BAD_RAG_INPUTS)
def test_bad_rag_input_exits_nonzero_with_no_scorecard(tmp_path, name):
    args, cases, message = BAD_RAG_INPUTS[name]
    out = tmp_path / "run.jsonl"
    r = replay("rag", SMOKE_REPLIES, *args, "--set", write_jsonl(tmp_path / "set.jsonl", cases), "--out", str(out))
    assert r.returncode != 0
    assert message in r.stdout + r.stderr
    assert not out.exists()


def full_rows(ids, trials):
    return [{"id": i, "trials": [{"trial": t, "checks": {"route": True}} for t in range(trials)]} for i in ids]


def test_completeness_needs_every_pair_once():
    ids = list(TASKS)
    assert len(ids) == 23 and completeness_problems(full_rows(ids, 3), ids, 3) == []


def test_completeness_rejects_a_partial_run():
    rows = full_rows(list(TASKS), 3)
    rows[5]["trials"].pop()
    assert completeness_problems(rows, list(TASKS), 3)
    assert completeness_problems(rows[:-1], list(TASKS), 3)


def test_completeness_rejects_a_duplicate_pair():
    rows = full_rows(list(TASKS), 3)
    rows[0]["trials"][2]["trial"] = 1
    assert any("ran twice" in p for p in completeness_problems(rows, list(TASKS), 3))


def test_completeness_rejects_an_unfinished_trial():
    rows = full_rows(list(TASKS), 3)
    rows[0]["trials"][0]["checks"] = {}
    assert completeness_problems(rows, list(TASKS), 3)
