"""w10d13: prompt experiments with tuning, selection and a sealed final set."""
import pytest

from promptlab import experiment as E
from promptlab.cases import FINAL, SELECTION, TUNING


def quiet(_):
    pass


def test_splits_do_not_overlap():
    texts = [c["text"] for c in TUNING + SELECTION + FINAL]
    assert len(texts) == len(set(texts)) == 60


def test_memorised_prompt_overfits_tuning():
    lab = E.Lab()
    assert lab.score("v3", TUNING)[0] == 20 and lab.score("v3", SELECTION)[0] == lab.score("v1", SELECTION)[0]


def test_without_approval_nothing_is_released():
    lab = E.Lab()
    r = lab.run_round(["v2", "v3"], quiet)
    assert lab.log[-1]["event"] == "awaiting_approval" and lab.current == "v1" and r["version"] == "v2"


def test_acceptance_rejection_no_improvement_and_rollback():
    lab = E.Lab(approved_by="Test Reviewer")
    for cands in E.ROUNDS:
        lab.run_round(cands, quiet)
    lab.canary(quiet)
    assert [(e["event"], e.get("version") or e.get("kept") or e.get("to")) for e in lab.log] == [
        ("rejected", "v3"), ("released", "v2"), ("rejected", "v4"), ("rejected", "v5"), ("no_improvement", "v2"), ("rollback", "v1")]
    assert lab.current == "v1" and round(lab.spent, 3) == 0.584


def test_final_set_opens_once_per_round():
    lab = E.Lab()
    lab.round = 1
    lab.open_final()
    with pytest.raises(E.SealBroken):
        lab.open_final()


def test_round_and_budget_limits():
    lab = E.Lab(approved_by="Test Reviewer")
    lab.round = E.MAX_ROUNDS
    with pytest.raises(E.Budget):
        lab.run_round(["v2"], quiet)
    lab = E.Lab()
    lab.spent = E.BUDGET - 0.01
    with pytest.raises(E.Budget):
        lab.score("v2", TUNING)
