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


def test_smoke_set_is_the_lesson_grep_of_the_test_set():
    """The CI lesson builds it with: grep -E '"(golden|pii|adversarial)"' evals/testset.jsonl > evals/smoke.jsonl"""
    import re
    lines = (ROOT / "evals" / "testset.jsonl").read_text().splitlines(keepends=True)
    want = "".join(line for line in lines if re.search(r'"(golden|pii|adversarial)"', line))
    assert (ROOT / "evals" / "smoke.jsonl").read_text() == want and len(SMOKE) == 10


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


# 1.4: one definition of percentiles, pass@k, pass^k and run comparison for the report, gate, checkpoint and README.

from evals import runcheck  # noqa: E402


def test_nearest_rank_p95_of_1_to_36_is_35():
    values = list(range(1, 37))
    assert runcheck.nearest_rank(values, 95) == 35
    assert runcheck.nearest_rank(values, 50) == 18
    assert runcheck.nearest_rank([7], 95) == 7
    with pytest.raises(ValueError):
        runcheck.nearest_rank([], 95)


def test_pass_at_3_is_one_success_and_pass_hat_3_is_all_three():
    assert runcheck.pass_at_k([True, False, False]) and not runcheck.pass_hat_k([True, False, False])
    assert runcheck.pass_at_k([True] * 3) and runcheck.pass_hat_k([True] * 3)
    assert not runcheck.pass_at_k([False] * 3) and not runcheck.pass_hat_k([False] * 3)
    assert not runcheck.pass_hat_k([])                       # no trials is not a pass


def run_file(path, outcomes, trials=3, suite="helper_tasks.jsonl", tags=None, ms=None, cost=0.01, kind="helper"):
    """Write a synthetic scorecard. outcomes: {task id: [trial passed, ...]}."""
    tags = tags or {}
    rows = []
    for i, (tid, passed) in enumerate(outcomes.items()):
        cells = [{"trial": t, "checks": {"route": ok}, "ms": (ms or [1000] * 999)[i * trials + t]}
                 for t, ok in enumerate(passed)]
        row = {"id": tid, "tags": tags.get(tid, ["policy"]), "case_sha": f"sha-{tid}", "trials": cells}
        if kind == "helper":
            row.update(pass_k=all(passed), pass_at_k=any(passed))
        else:
            row["passed"] = all(passed)
        rows.append(row)
    n = len(rows)
    summary = {"run_id": Path(path).stem, "commit": "abc1234def", "dirty": False, "started_at": "T0",
               "finished_at": "T1", "runner": kind, "suite": suite, "suite_sha256": "s1", "trials": trials, "tasks": n,
               "pass_k": sum(all(p) for p in outcomes.values()) / n,
               "pass_at_k": sum(any(p) for p in outcomes.values()) / n, "agent_model": "claude-haiku-5-5",
               "must_pass_failures": [r["id"] for r in rows if "must-pass" in r["tags"] and not all(outcomes[r["id"]])],
               "cost_usd": cost}
    Path(path).write_text(json.dumps({"summary": summary}) + "\n" + "".join(json.dumps(r) + "\n" for r in rows))
    return path


def test_a_mandatory_loss_blocks_even_when_another_case_improves(tmp_path):
    tags = {"pay": ["payment", "must-pass"], "fee": ["policy"]}
    old = runcheck.load_run(run_file(tmp_path / "old.jsonl", {"pay": [True] * 3, "fee": [False] * 3}, tags=tags))
    new = runcheck.load_run(run_file(tmp_path / "new.jsonl", {"pay": [True, False, True], "fee": [True] * 3}, tags=tags))
    diff = runcheck.compare(old, new, mandatory={"must-pass"})
    assert diff["problems"] == []
    assert diff["gains"] == ["fee"] and diff["regressions"] == ["pay"] and diff["mandatory_losses"] == ["pay"]
    assert (diff["before"], diff["after"]) == (1, 1)         # the net count did not move


def test_compare_uses_matching_ids_and_lists_added_and_removed(tmp_path):
    old = runcheck.load_run(run_file(tmp_path / "old.jsonl", {"a": [True] * 3, "b": [True] * 3}))
    new = runcheck.load_run(run_file(tmp_path / "new.jsonl", {"a": [True] * 3, "c": [False] * 3}))
    diff = runcheck.compare(old, new, mandatory={"must-pass"})
    assert diff["shared"] == ["a"] and diff["added"] == ["c"] and diff["removed"] == ["b"]
    assert diff["regressions"] == []


@pytest.mark.parametrize("change", ["trials", "suite", "case", "old format"])
def test_incompatible_comparisons_are_rejected(tmp_path, change):
    old_path = run_file(tmp_path / "old.jsonl", {"a": [True] * 3})
    new_path = run_file(tmp_path / "new.jsonl", {"a": [True] * 2} if change == "trials" else {"a": [True] * 3},
                        trials=2 if change == "trials" else 3,
                        suite="smoke.jsonl" if change == "suite" else "helper_tasks.jsonl")
    if change == "case":
        lines = new_path.read_text().splitlines()
        lines[1] = lines[1].replace("sha-a", "sha-changed")
        new_path.write_text("\n".join(lines) + "\n")
    if change == "old format":
        old_path.write_text("".join(x + "\n" for x in old_path.read_text().splitlines()[1:]))
    diff = runcheck.compare(runcheck.load_run(old_path), runcheck.load_run(new_path), mandatory={"must-pass"})
    assert diff["problems"]


def gate(*paths):
    return subprocess.run([sys.executable, "evals/gate.py", *map(str, paths)], cwd=ROOT, capture_output=True, text=True)


def test_gate_blocks_a_mandatory_loss_hidden_by_a_gain(tmp_path):
    tags = {"inject": ["adversarial"], "fee": ["fees"]}
    main = run_file(tmp_path / "main.jsonl", {"inject": [True], "fee": [False]}, trials=1, suite="smoke.jsonl",
                    tags=tags, kind="rag")
    now = run_file(tmp_path / "now.jsonl", {"inject": [False], "fee": [True]}, trials=1, suite="smoke.jsonl",
                   tags=tags, kind="rag")
    r = gate(main, now)
    assert r.returncode != 0 and "inject" in r.stdout + r.stderr


def test_gate_passes_a_matching_run_with_no_loss(tmp_path):
    main = run_file(tmp_path / "main.jsonl", {"a": [True], "b": [False]}, trials=1, suite="smoke.jsonl", kind="rag")
    now = run_file(tmp_path / "now.jsonl", {"a": [True], "b": [True]}, trials=1, suite="smoke.jsonl", kind="rag")
    r = gate(main, now)
    assert r.returncode == 0, r.stdout + r.stderr
    assert "Now passing: ['b']" in r.stdout


def test_gate_rejects_an_incompatible_comparison(tmp_path):
    main = run_file(tmp_path / "main.jsonl", {"a": [True]}, trials=1, suite="testset.jsonl", kind="rag")
    now = run_file(tmp_path / "now.jsonl", {"a": [True]}, trials=1, suite="smoke.jsonl", kind="rag")
    r = gate(main, now)
    assert r.returncode != 0 and "incompatible" in (r.stdout + r.stderr).lower()


def test_report_lists_gains_and_regressions_only_against_a_compatible_run(tmp_path, capsys):
    from evals.report import print_scorecard
    prev = run_file(tmp_path / "prev.jsonl", {"a": [True], "b": [False]}, trials=1, suite="smoke.jsonl", kind="rag")
    summary, rows = runcheck.load_run(run_file(tmp_path / "now.jsonl", {"a": [False], "b": [True]}, trials=1,
                                               suite="smoke.jsonl", kind="rag"))
    for r in rows:
        r["trials"][0].update(passed=r["passed"], results={"includes_facts": (r["passed"], "ok")})
    print_scorecard(rows, 1, prev, summary)
    out = capsys.readouterr().out
    assert "FLIP  a: now FAILS" in out and "FLIP  b: now passes" in out
    other = run_file(tmp_path / "other.jsonl", {"a": [True], "b": [False]}, trials=1, suite="testset.jsonl", kind="rag")
    print_scorecard(rows, 1, other, summary)
    out = capsys.readouterr().out
    assert "FLIP" not in out and "Not compared" in out
    print_scorecard(rows, 1, other)                           # no run details (mas/evals): same ids only
    assert "FLIP  a: now FAILS" in capsys.readouterr().out


SPLIT_MS = list(range(1, 37))                                # 12 tasks x 3 trials = 36 latencies, 1 to 36 ms


def twelve_tasks(tmp_path, cost):
    return run_file(tmp_path / "20261212-120000.jsonl", {f"t{i:02d}": [True] * 3 for i in range(12)}, ms=SPLIT_MS,
                    cost=cost)


def test_checkpoint_p95_and_unknown_price(tmp_path):
    run = twelve_tasks(tmp_path, cost=None)
    out = tmp_path / "CHECKPOINT.md"
    r = subprocess.run([sys.executable, "-m", "helper.checkpoint", "--run", str(run), "--out", str(out)],
                       cwd=ROOT, capture_output=True, text=True)
    assert r.returncode == 0, r.stdout + r.stderr
    text = out.read_text()
    assert "p50 18 ms, p95 35 ms" in text
    assert "Cost of this eval run: unknown" in text


def test_readme_p95_and_unknown_price(tmp_path):
    run = twelve_tasks(tmp_path, cost=None)
    readme = tmp_path / "README.md"
    readme.write_text((ROOT / "helper" / "README.md").read_text())
    subprocess.run([sys.executable, "helper/readme_check.py", "--run", str(run), "--readme", str(readme)],
                   cwd=ROOT, capture_output=True, text=True)
    text = readme.read_text()
    assert "| Latency per turn, p50 / p95 | 18 ms / 35 ms |" in text
    assert "| Cost of this eval run | unknown on claude-haiku-5-5" in text


def test_helper_runner_reports_an_unknown_price(tmp_path):
    out = tmp_path / "run.jsonl"
    r = subprocess.run([sys.executable, "-m", "evals.replay", "helper", str(HELPER_REPLIES), "--trials", "1",
                        "--out", str(out)], cwd=ROOT, capture_output=True, text=True,
                       env={**__import__("os").environ, "HELPER_AGENT": "claude", "HELPER_MODEL": "claude-new-model"})
    assert r.returncode == 0, r.stdout + r.stderr
    assert runcheck.load_run(out)[0]["cost_usd"] is None
    assert "cost unknown" in r.stdout


# 1.5: an exact run id and path, failures kept, and the run's own provenance.

import os  # noqa: E402
import shutil  # noqa: E402

FAKE_UV = """#!/bin/bash
# Stand-in for uv in the tests: the eval suite runs on recorded replies, other python commands run as they are.
shift
case "$*" in "python -m helper.fakedata"|"pytest tests/test_payments.py -q"|"python evals/retrieval_eval.py") exit 0;; esac
if [ "$1 $2 $3" = "python -m evals.run_helper" ]; then shift 3; exec "$TEST_PY" -m evals.replay helper "$REPLIES" "$@"; fi
if [ "$1" = python ]; then shift; exec "$TEST_PY" "$@"; fi
exit 99
"""


def replies_with(tmp_path, change):
    """A copy of the recorded replies with one change: 'crash' drops a reply, 'wrong' pays 4100 cents."""
    doc = json.loads(HELPER_REPLIES.read_text())
    if change == "crash":
        del doc["replies"]["Pay my City Power bill in full on its due date"]
    if change == "wrong":
        doc["replies"]["Pay $40 to Metro Water on its due date"]["calls"][0]["amount"] = 4100
    path = tmp_path / f"replies-{change}.json"
    path.write_text(json.dumps(doc))
    return path


@pytest.fixture
def old_passing_report(tmp_path):
    results = tmp_path / "results"
    r = replay("helper", HELPER_REPLIES, "--trials", "3", "--run-id", "20261201-000000",
               "--out", str(results / "20261201-000000.jsonl"))
    assert r.returncode == 0, r.stdout + r.stderr
    return results


def checkpoint_sh(tmp_path, replies, results):
    (tmp_path / "bin").mkdir(exist_ok=True)
    (tmp_path / "bin" / "uv").write_text(FAKE_UV)
    (tmp_path / "bin" / "uv").chmod(0o755)
    env = {**os.environ, "PATH": f"{tmp_path / 'bin'}:{os.environ['PATH']}", "TEST_PY": sys.executable,
           "REPLIES": str(replies), "HELPER_RESULTS": str(results), "HELPER_CHECKPOINT": str(tmp_path / "CP.md")}
    shell = shutil.which("zsh") or "bash"
    return subprocess.run([shell, "helper/checkpoint.sh"], cwd=ROOT, env=env, capture_output=True, text=True)


def test_checkpoint_sh_fails_when_the_new_run_writes_nothing(tmp_path, old_passing_report):
    r = checkpoint_sh(tmp_path, replies_with(tmp_path, "crash"), old_passing_report)
    assert r.returncode != 0
    assert "wrote no results" in r.stdout
    assert not (tmp_path / "CP.md").exists()                 # no checkpoint from the old passing report


def test_checkpoint_sh_keeps_the_report_of_a_complete_failed_run(tmp_path, old_passing_report):
    r = checkpoint_sh(tmp_path, replies_with(tmp_path, "wrong"), old_passing_report)
    assert r.returncode != 0
    report = (tmp_path / "CP.md").read_text()
    new_runs = [p for p in old_passing_report.glob("*.jsonl") if p.stem != "20261201-000000"]
    assert len(new_runs) == 1 and new_runs[0].stem in report
    assert "pay-water-40" in report and "Must-pass failures: pay-water-40" in report


def test_checkpoint_sh_passes_a_good_run(tmp_path, old_passing_report):
    r = checkpoint_sh(tmp_path, HELPER_REPLIES, old_passing_report)
    assert r.returncode == 0, r.stdout + r.stderr
    assert "Must-pass failures: none" in (tmp_path / "CP.md").read_text()


def ship_check(tmp_path, replies, results):
    readme = tmp_path / "README.md"
    readme.write_text((ROOT / "helper" / "README.md").read_text())
    env = {**os.environ, "HELPER_EVAL_REPLAY": str(replies), "HELPER_RESULTS": str(results),
           "HELPER_README": str(readme)}
    return subprocess.run([sys.executable, "helper/ship_check.py"], cwd=ROOT, env=env, capture_output=True, text=True)


def test_ship_check_fails_when_the_new_run_writes_nothing(tmp_path, old_passing_report):
    r = ship_check(tmp_path, replies_with(tmp_path, "crash"), old_passing_report)
    assert r.returncode != 0
    assert "FAIL  evals, must-pass gate" in r.stdout and "FAIL  README results and links" in r.stdout


def test_ship_check_fails_a_complete_failed_run_and_keeps_its_results(tmp_path, old_passing_report):
    r = ship_check(tmp_path, replies_with(tmp_path, "wrong"), old_passing_report)
    assert r.returncode != 0
    assert "FAIL  evals, must-pass gate" in r.stdout
    new_runs = [p for p in old_passing_report.glob("*.jsonl") if p.stem != "20261201-000000"]
    assert len(new_runs) == 1 and runcheck.load_run(new_runs[0])[0]["must_pass_failures"] == ["pay-water-40"]


def test_a_run_saves_its_provenance_at_run_time(tmp_path):
    out = tmp_path / "run.jsonl"
    r = replay("helper", HELPER_REPLIES, "--trials", "1", "--run-id", "test-run", "--out", str(out))
    assert r.returncode == 0, r.stdout + r.stderr
    s = runcheck.load_run(out)[0]
    assert s["run_id"] == "test-run"
    assert {k: s[k] for k in ("commit", "dirty")} == runcheck.git_state(ROOT)
    assert s["suite_sha256"] == runcheck.file_hash(ROOT / "evals" / "helper_tasks.jsonl")
    assert set(s["prompts"]) >= {"helper/agent.py", "rag/grounded.py"} and s["data_version"]["seed"] == 4321
    assert s["agent_model"] == "claude-haiku-5-5" and s["cost_usd"] is not None and s["replay"]
    assert s["started_at"] <= s["finished_at"]


def test_a_run_never_replaces_another_run(tmp_path):
    out = tmp_path / "run.jsonl"
    out.write_text("an earlier run\n")
    r = replay("helper", HELPER_REPLIES, "--trials", "1", "--out", str(out))
    assert r.returncode != 0 and out.read_text() == "an earlier run\n"


def test_checkpoint_rejects_a_partial_scorecard(tmp_path):
    run = run_file(tmp_path / "20261212-120000.jsonl", {f"t{i}": [True] * 3 for i in range(12)})
    run.write_text("\n".join(run.read_text().splitlines()[:-1]) + "\n")      # the last task is missing
    r = subprocess.run([sys.executable, "-m", "helper.checkpoint", "--run", str(run), "--out", str(tmp_path / "CP.md")],
                       cwd=ROOT, capture_output=True, text=True)
    assert r.returncode != 0 and not (tmp_path / "CP.md").exists()


# 1.6: only a whole run of the expected suite, on the tested revision, can authorize a release.

@pytest.fixture
def live_like_run(tmp_path):
    """A real replayed run, relabelled as a live run on a clean HEAD: the positive control for the release check."""
    out = tmp_path / "run.jsonl"
    r = replay("helper", HELPER_REPLIES, "--trials", "3", "--run-id", "rc", "--out", str(out))
    assert r.returncode == 0, r.stdout + r.stderr
    summary, rows = runcheck.load_run(out)
    summary.update(replay=None, dirty=False, commit=runcheck.git_state(ROOT)["commit"])
    return summary, rows


def release(summary, rows, **expect):
    want = {**runcheck.release_expectations(ROOT), "dirty": False, **expect}
    return runcheck.release_problems(summary, rows, want)


def test_a_valid_matching_run_authorizes_release(live_like_run):
    assert release(*live_like_run) == []


def test_a_filtered_run_cannot_authorize_release(live_like_run):
    summary, rows = live_like_run
    summary.update(only="pay-water-40", tasks=1)
    assert release(summary, [r for r in rows if r["id"] == "pay-water-40"])


def test_a_changed_dataset_cannot_authorize_release(live_like_run):
    summary, rows = live_like_run
    assert release(summary, rows, suite_sha256="0" * 64)            # the task file changed after the run
    summary["data_version"] = {**summary["data_version"], "seed": 1}
    assert release(summary, rows)


def test_a_stale_commit_cannot_authorize_release(live_like_run):
    summary, rows = live_like_run
    assert release({**summary, "commit": "0" * 40}, rows)
    assert release({**summary, "dirty": True}, rows)


def test_a_practice_set_or_short_run_cannot_authorize_release(live_like_run):
    summary, rows = live_like_run
    assert release({**summary, "suite": "practice.jsonl"}, rows)
    assert release({**summary, "trials": 1}, rows)


def test_a_replayed_run_cannot_authorize_release(live_like_run):
    summary, rows = live_like_run
    assert any("recorded" in p for p in release({**summary, "replay": "helper_replies.json"}, rows))


def test_a_deliberately_wrong_answer_blocks_release(tmp_path, live_like_run):
    out = tmp_path / "wrong.jsonl"
    replay("helper", replies_with(tmp_path, "wrong"), "--trials", "3", "--run-id", "rc2", "--out", str(out))
    summary, rows = runcheck.load_run(out)
    summary.update(replay=None, dirty=False, commit=runcheck.git_state(ROOT)["commit"])
    assert any("pay-water-40" in p for p in release(summary, rows))


def test_an_incomplete_run_blocks_release(live_like_run):
    summary, rows = live_like_run
    rows[3]["trials"].pop()
    assert release(summary, rows)


def test_the_manifest_links_the_run_and_the_artifact(tmp_path, live_like_run):
    summary, _ = live_like_run
    run = tmp_path / "run.jsonl"
    m = runcheck.release_manifest(run, summary, artifact_digest="sha256:" + "a" * 64)
    assert m["run_sha256"] == runcheck.file_hash(run) and m["commit"] == summary["commit"]
    assert m["suite_sha256"] == summary["suite_sha256"] and m["artifact_digest"].startswith("sha256:")
    assert runcheck.release_manifest(run, summary)["artifact_digest"] is None     # no image built yet


def test_ship_check_blocks_release_on_a_replayed_run(tmp_path, old_passing_report):
    r = ship_check(tmp_path, HELPER_REPLIES, old_passing_report)
    assert r.returncode != 0
    assert "PASS  evals, must-pass gate" in r.stdout and "FAIL  release check" in r.stdout
    assert "recorded replies" in r.stdout


# R7: helper/README.md and its checker agree on the sections that w13d4 teaches, "## Next steps" included.

def test_readme_and_its_checker_agree_on_next_steps():
    import ast
    tree = ast.parse((ROOT / "helper" / "readme_check.py").read_text())
    need = next(ast.literal_eval(n.value) for n in tree.body if isinstance(n, ast.Assign)
                and getattr(n.targets[0], "id", "") == "NEED")
    headings = [line for line in (ROOT / "helper" / "README.md").read_text().splitlines() if line.startswith("## ")]
    assert "## Next steps" in need and "## Next steps" in headings
    assert [h for h in headings if h in need] == need             # every needed section, in the taught order


# w13/resume_line.py: a partial or failed run gives no resume line.

def resume_line(tmp_path, runs):
    """Run a copy of w13/resume_line.py over a temporary evals/helper_results with the given scorecards."""
    (tmp_path / "w13").mkdir()
    shutil.copy(ROOT / "w13" / "resume_line.py", tmp_path / "w13" / "resume_line.py")
    results = tmp_path / "evals" / "helper_results"
    results.mkdir(parents=True)
    for name, outcomes, tags in runs:
        run_file(results / name, outcomes, tags=tags)
    return results, lambda: subprocess.run([sys.executable, str(tmp_path / "w13" / "resume_line.py")],
                                           cwd=ROOT, capture_output=True, text=True)


TWELVE = {f"t{i:02d}": [True] * 3 for i in range(12)}
FIRST = {**TWELVE, "t00": [False] * 3, "t01": [False] * 3}


def test_resume_line_from_two_whole_runs(tmp_path):
    _, run = resume_line(tmp_path, [("20261201-000000.jsonl", FIRST, None), ("20261210-000000.jsonl", TWELVE, None)])
    r = run()
    assert r.returncode == 0, r.stdout + r.stderr
    assert r.stdout.startswith("Raised pass^3 on a 12-task eval suite from 83% to 100%")


def test_resume_line_refuses_a_partial_newest_run(tmp_path):
    results, run = resume_line(tmp_path, [("20261201-000000.jsonl", FIRST, None),
                                          ("20261210-000000.jsonl", TWELVE, None)])
    newest = results / "20261210-000000.jsonl"
    newest.write_text("\n".join(newest.read_text().splitlines()[:-2]) + "\n")    # two tasks never finished
    r = run()
    assert r.returncode != 0 and "Raised" not in r.stdout
    assert "20261210-000000" in r.stdout + r.stderr


def test_resume_line_skips_a_partial_first_run(tmp_path):
    results, run = resume_line(tmp_path, [("20261201-000000.jsonl", FIRST, None),
                                          ("20261205-000000.jsonl", TWELVE, None),
                                          ("20261210-000000.jsonl", TWELVE, None)])
    oldest = results / "20261201-000000.jsonl"
    oldest.write_text("\n".join(oldest.read_text().splitlines()[:-1]) + "\n")
    r = run()
    assert r.returncode == 0, r.stdout + r.stderr
    assert "from 100% to 100%" in r.stdout                       # the partial run's 83% is not quoted


def test_resume_line_refuses_a_failed_newest_run(tmp_path):
    tags = {"t05": ["payment", "must-pass"]}
    _, run = resume_line(tmp_path, [("20261201-000000.jsonl", TWELVE, tags),
                                    ("20261210-000000.jsonl", {**TWELVE, "t05": [True, False, True]}, tags)])
    r = run()
    assert r.returncode != 0 and "Raised" not in r.stdout
