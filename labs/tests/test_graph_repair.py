# tests/test_graph_repair.py
"""Graph repair (w09/graph_repair.py): a failed branch reruns with its downstream nodes only, a pass is bound to the
exact memo, inputs and verifier, and drafts with a merge step lose no edit. The fake model, no network."""
import pathlib
import sys

import pytest

sys.path.insert(0, str(pathlib.Path(__file__).parents[1] / "w09"))
import graph_repair as g


@pytest.fixture(autouse=True)
def fake_model():
    g.STATS.update(calls=0, tokens=0, real=False)


def test_the_downstream_set_comes_from_a_graph_walk():
    assert g.downstream(g.GRAPH, "evidence_for") == ["evidence_for", "draft", "verify"]
    assert g.downstream(g.GRAPH, "plan") == list(g.GRAPH)
    assert g.downstream(g.GRAPH, "verify") == ["verify"]


def test_a_repair_reruns_only_the_stale_nodes():
    cache = {}
    _, keys, ran = g.run(g.GRAPH, cache)
    assert ran == list(g.GRAPH) and g.STATS["calls"] == 6
    _, new_keys, ran = g.repair(g.GRAPH, cache, keys, "evidence_for", g.FIX)
    assert ran == g.downstream(g.GRAPH, "evidence_for") and g.STATS["calls"] == 9
    assert {n for n in keys if keys[n] == new_keys[n]} == {"plan", "evidence_against", "fee_table"}


def test_a_second_run_with_no_change_makes_no_call():
    cache = {}
    g.run(g.GRAPH, cache)
    _, _, ran = g.run(g.GRAPH, cache)
    assert ran == [] and g.STATS["calls"] == 6


def test_the_same_output_after_a_rerun_stops_the_walk():
    """Early cutoff: the failed node runs again, gives the same text, so its children keep their keys."""
    cache = {}
    _, keys, _ = g.run(g.GRAPH, cache)
    _, _, ran = g.repair(g.GRAPH, cache, keys, "evidence_for")       # no fix: the fake model gives the same reply
    assert ran == ["evidence_for"]


def test_a_changed_model_name_changes_every_key(monkeypatch):
    _, keys, _ = g.run(g.GRAPH, {})
    monkeypatch.setattr(g, "MODEL", "another-model")
    _, other, _ = g.run(g.GRAPH, {})
    assert all(keys[n] != other[n] for n in keys)


INPUTS = {"evidence_for": "Source A.", "evidence_against": "Source B."}


def test_a_fresh_pass_ships():
    v = g.verify("The memo.", INPUTS)
    assert g.ship("The memo.", INPUTS, v).startswith("shipped")


@pytest.mark.parametrize("memo, inputs, verifier, words", [
    ("The memo. TODO", INPUTS, g.VERIFIER, "memo changed"),
    ("The memo.", {**INPUTS, "evidence_for": "Source C."}, g.VERIFIER, "input evidence_for changed"),
    ("The memo.", INPUTS, "verify-v2", "rules are now verify-v2"),
])
def test_a_stale_pass_does_not_ship(memo, inputs, verifier, words):
    v = g.verify("The memo.", INPUTS)
    with pytest.raises(g.Stale, match=words):
        g.ship(memo, inputs, v, verifier)


def test_a_failed_check_does_not_ship():
    v = g.verify("TODO", INPUTS)
    with pytest.raises(g.Stale, match="FAIL"):
        g.ship("TODO", INPUTS, v)


DOC = {"intro": "Old intro.", "risks": "None known."}


def test_drafts_on_different_sections_merge_with_no_loss():
    a = g.Draft("A", g.sha(DOC), {"intro": "New intro."})
    b = g.Draft("B", g.sha(DOC), {"risks": "One risk."})
    merged, conflicts = g.merge(DOC, [a, b])
    assert merged == {"intro": "New intro.", "risks": "One risk."} and conflicts == []


def test_two_changes_to_one_section_are_a_conflict():
    a = g.Draft("A", g.sha(DOC), {"intro": "Short."})
    b = g.Draft("B", g.sha(DOC), {"intro": "Long."})
    merged, conflicts = g.merge(DOC, [a, b])
    assert merged["intro"] == "Short." and conflicts == ["intro: changed by A and B"]


def test_a_draft_from_an_old_memo_is_a_conflict():
    old = g.Draft("A", g.sha({"intro": "Older."}), {"intro": "New."})
    merged, conflicts = g.merge(DOC, [old])
    assert merged == DOC and conflicts == ["A: read an old memo"]


def test_the_script_runs_end_to_end(capsys):
    out = g.part_a()
    g.part_b(out)
    g.part_c(out)
    text = capsys.readouterr().out
    assert "repair: 3 calls (evidence_for, draft, verify)" in text
    assert "full rerun: 6 calls" in text
    assert text.count("naive: shipped") == 3 and text.count("bound: STALE") == 3
    assert "shared write: 1 of 2 edits lost. Drafts and merge: 0 lost, 0 conflicts" in text
