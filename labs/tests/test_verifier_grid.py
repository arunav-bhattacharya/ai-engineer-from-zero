# tests/test_verifier_grid.py
"""The verifier grid: 40 labeled answers, the rule verifier, the confusion matrix, the rates and the Rogan-Gladen
estimate. No model, no network."""
import json
import pathlib
import sys
from types import SimpleNamespace as NS

import pytest

W08 = str(pathlib.Path(__file__).parents[1] / "w08")
sys.path.insert(0, W08)      # the labs of w08 import each other by name
import verifier_grid as vg

sys.path.remove(W08)         # w08/memory.py must not hide the package memory/


def test_the_set_has_20_good_and_20_bad_answers():
    labels = [lab for lab, _, _ in vg.ITEMS]
    assert len(labels) == 40
    assert labels.count(vg.G) + labels.count(vg.ODD) == 20
    assert (labels.count(vg.ODD), labels.count(vg.CHECKABLE), labels.count(vg.SUBTLE)) == (6, 8, 12)


@pytest.mark.parametrize("label,accept", [(vg.G, True), (vg.ODD, False), (vg.CHECKABLE, False), (vg.SUBTLE, True)])
def test_the_rules_accept_by_format_and_fields(label, accept):
    assert all(vg.rules(c, t) == accept for lab, c, t in vg.ITEMS if lab == label)


def test_the_grid_counts_false_rejections_and_false_acceptances():
    m = vg.grid([True, False, True, False], [True, True, False, False], judge_calls=4)
    assert (m["tp"], m["fn"], m["fp"], m["tn"]) == (1, 1, 1, 1)
    assert (m["tpr"], m["tnr"], m["bal"]) == (0.5, 0.5, 0.5)
    assert m["cost"] == pytest.approx(4 * vg.ATTEMPT + 4 * vg.JUDGE_CALL)


def test_a_gate_that_accepts_nothing_has_no_cost_per_good_answer():
    assert vg.grid([False, False], [True, False])["cost"] == float("inf")


def test_rogan_gladen():
    assert vg.corrected(0.55, 0.9, 0.8) == pytest.approx(0.5)
    assert vg.corrected(0.5, 0.5, 0.5) is None


def test_the_rules_alone_give_tpr_070_and_tnr_040():
    labels = [lab.startswith("good") for lab, _, _ in vg.ITEMS]
    m = vg.grid([vg.rules(c, t) for _, c, t in vg.ITEMS], labels)
    assert (m["tpr"], m["tnr"]) == (0.7, 0.4)


def test_the_simulated_judge_needs_no_network(monkeypatch, capsys):
    monkeypatch.setattr(vg.httpx, "post", lambda *a, **k: pytest.fail("no model call"))
    assert vg.main(vg.simulated_judge, seed=0) == vg.main(vg.simulated_judge, seed=0)
    assert "threshold sweep" in capsys.readouterr().out


def test_the_ollama_judge_reads_the_score(monkeypatch):
    sent = {}
    def post(url, json, timeout):
        sent.update(json)
        return NS(json=lambda: {"message": {"content": '{"score": 2, "reason": "wrong payee"}'}})
    monkeypatch.setattr(vg.httpx, "post", post)
    assert vg.ollama_judge("C", vg.ITEMS[0][2]) == 2
    assert sent["think"] is False and sent["model"] == vg.MODEL
    assert "Metro Water" in sent["messages"][0]["content"]       # the judge sees the tool results
    json.dumps(sent)                                              # and the request is plain JSON
