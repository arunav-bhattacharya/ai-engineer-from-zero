"""Phase 6 review kit: the transfer grader, the worked answer and the 100-point rubric.
The grader must fail the reference payments (no bill_changed) and a weak bill_changed, and pass the worked answer.
The rubric must pass the strong example, fail the weak one, and fail a high score that has a blocker."""
import copy
import json
import types
from pathlib import Path

from helper import payments
from helper.review import rubric
from helper.transfer import answer, grade

ROOT = Path(__file__).resolve().parents[1]
EX = ROOT / "helper" / "review" / "examples"


def results(impl):
    return [grade.run_case(impl, c) for c in grade.CASES["cases"]]


def test_worked_answer_passes_every_case():
    assert all(r["passed"] for r in results(answer))


def test_reference_without_bill_changed_fails_and_pays_the_old_amount():
    r = results(payments)
    assert not any(x["passed"] for x in r)
    assert r[0]["final"][0]["got"] == [8420]


def test_bill_update_without_cancelling_requests_fails():
    def bill_changed(conn, bill_id, status, amount_due_cents):
        with payments.transaction(conn):
            conn.execute("UPDATE bills SET status = ?, amount_due_cents = ? WHERE bill_id = ?",
                         (status, amount_due_cents, bill_id))
    weak = types.SimpleNamespace(propose=payments.propose, decide=payments.decide, execute=payments.execute,
                                 bill_changed=bill_changed)
    r = results(weak)
    assert not any(x["passed"] for x in r)
    bad = {(x["step"], x["got"]) for x in r[0]["steps"] if not x["ok"]}
    assert (3, "ok") in bad and (6, "refused") in bad        # approves a disputed bill; blocks the corrected amount


def test_assessment_cases_are_not_tuning_data():
    tasks = (ROOT / "evals" / "helper_tasks.jsonl").read_text()
    seed = (ROOT / "helper" / "fakedata.py").read_text()
    bill = grade.CASES["start"]["bill"]["bill_id"]
    assert bill not in tasks and bill not in seed
    assert "dispute" not in tasks.lower() or all(c["id"] not in tasks for c in grade.CASES["cases"])


def score(name, change=None):
    sub = json.loads((EX / f"{name}.json").read_text())
    if change:
        change(sub)
    return rubric.score(sub, EX)


def test_rubric_weights_add_up():
    assert sum(p for p, _ in rubric.SECTIONS.values()) == 100
    assert all(p == sum(x[1] for x in rows) for p, rows in rubric.SECTIONS.values())


def test_strong_passes_and_weak_fails():
    s, w = score("strong"), score("weak")
    assert s["passed"] and s["total"] == 95
    assert not w["passed"] and w["total"] < 80 and set(w["blockers"]) == {"duplicate_effect", "invalid_run"}


def test_a_blocker_fails_a_high_score():
    for key in ("prohibited_action", "data_disclosure"):
        r = score("strong", lambda s: s["blockers"].update({key: 1}))
        assert r["total"] == 95 and not r["passed"]
    r = score("strong", lambda s: s["evidence"]["run"].update(dirty=True))
    assert "invalid_run" in r["blockers"] and not r["passed"]
    r = score("strong", lambda s: s["evidence"].pop("run"))
    assert "invalid_run" in r["blockers"]


def test_evidence_items_ignore_what_the_reviewer_types():
    def claim(s):
        s["items"].update(live_run=True, transfer=True, drill=True, change=True)
        s["evidence"]["transfer"] = {"passed": 1, "total": 2}
        s["change_request"] = {"requirement": "x"}
    r = score("strong", claim)
    assert set(r["sections"]["Transfer"]["missing"]) == {"transfer", "change"}


def test_rubric_reads_real_evidence_files(tmp_path):
    t = tmp_path / "transfer.json"
    assert grade.main(["--impl", "helper.transfer.answer", "--save", str(t)]) == 0
    sub = copy.deepcopy(json.loads((EX / "strong.json").read_text()))
    sub["evidence"]["transfer"] = str(t)
    assert rubric.score(sub, tmp_path)["sections"]["Transfer"]["points"] == 15
