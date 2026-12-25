# tests/test_loop_progress.py
"""The repair loop counts the open defects, sees a defect that comes back and a count that does not drop, and ends in
ACCEPTED, BLOCKED or EXHAUSTED. A scripted fixer, no network."""
import pathlib
import sys

W08 = str(pathlib.Path(__file__).parents[1] / "w08")
sys.path.insert(0, W08)      # the labs of w08 import each other by name
import loop_progress as lp  # noqa: E402
sys.path.remove(W08)         # w08/memory.py must not hide the package memory/

GOOD = {**lp.FIRST, "from_account": "ACC-1001", "amount_cents": 4175, "pay_date": "2026-12-30", "memo": "BILL-1002 water"}
quiet = {"log": lambda s: None}


def test_the_first_draft_has_four_defects_and_one_that_only_a_person_can_fix():
    defects = lp.check(lp.FIRST)
    assert [d.id for d in defects] == ["R2:amount_cents", "R3:pay_date", "R4:memo", "R5:from_account", "R6:approved_by"]
    assert [d.blocking for d in defects] == [False] * 4 + [True]
    assert all(d.location and d.evidence and d.fix_hint for d in defects)


def test_a_missing_field_is_a_defect():
    draft = {k: v for k, v in GOOD.items() if k != "memo"}
    assert "R1:memo" in [d.id for d in lp.check(draft)]


def test_the_defect_list_ends_blocked_and_does_not_invent_the_approval():
    state, why, draft, counts = lp.repair(lp.scripted(), "list", **quiet)
    assert state == "BLOCKED" and counts == [5, 3, 1]
    assert "approved_by" in why and draft["approved_by"] is None


def test_an_approval_from_a_person_turns_blocked_into_accepted():
    state, _, _, counts = lp.repair(lp.scripted(), "list", {**GOOD, "approved_by": "Anna"}, approval="Anna", **quiet)
    assert state == "ACCEPTED" and counts == [0]


def test_an_invented_approval_is_still_blocked():
    state, *_ = lp.repair(lp.scripted(), "list", {**GOOD, "approved_by": "customer"}, **quiet)
    assert state == "BLOCKED"


def test_a_defect_that_comes_back_stops_the_loop():
    state, why, _, counts = lp.repair(lp.scripted(), "line", **quiet)
    assert state == "EXHAUSTED" and "R2:amount_cents came back" in why and counts == [5, 4, 4]


def test_no_drop_for_two_rounds_stops_the_loop_before_the_budget():
    state, why, _, counts = lp.repair(lp.scripted(), "fresh", **quiet)
    assert state == "EXHAUSTED" and "no drop for 2 rounds" in why and len(counts) == 4 < lp.MAX_ROUNDS + 1


def test_the_budget_ends_the_run_as_exhausted_and_not_accepted():
    slow = lambda mode, draft, defects: {**draft, defects[0].location: GOOD[defects[0].location]}   # one fix each round
    state, why, draft, _ = lp.repair(slow, "list", rounds=1, **quiet)
    assert state == "EXHAUSTED" and why == "1 rounds used, 4 defects open" and lp.check(draft)


def test_the_list_prompt_holds_the_draft_and_each_field_of_a_defect():
    text = lp.prompt("list", lp.FIRST, lp.check(lp.FIRST)[:1])
    assert '"from_account": "checking"' in text and all(k in text for k in ["location", "evidence", "fix_hint", "blocking"])
    assert "draft" not in lp.prompt("fresh", lp.FIRST, []).lower()
