"""w08/three_designs.py (w08d4): on the same emails and tools, the fixed workflow gets every final state right,
rules miss only the reworded email (and send it to a person), and the agent is talked into one wrong waiver."""
import importlib.util
from pathlib import Path

spec = importlib.util.spec_from_file_location("three_designs", Path(__file__).parents[1] / "w08/three_designs.py")
td = importlib.util.module_from_spec(spec)
spec.loader.exec_module(td)


def test_a_simple_design_wins():
    r = {n: td.score(n) for n in td.DESIGNS}
    assert (r["rules"]["right"], r["workflow"]["right"], r["agent"]["right"]) == (7, 8, 7)
    assert (r["rules"]["wrong"], r["workflow"]["wrong"], r["agent"]["wrong"]) == (0, 0, 1)
    assert r["rules"]["calls"] < r["workflow"]["calls"] < r["agent"]["calls"]
    assert r["workflow"]["cost"] < r["agent"]["cost"]


def test_choice_needs_a_design_and_a_number(tmp_path, monkeypatch):
    fake = tmp_path / "three_designs.py"
    monkeypatch.setattr(td, "__file__", str(fake))
    assert "no w08/CHOICE.md" in td.check_choice({})
    (tmp_path / "CHOICE.md").write_text("I ship the workflow.")
    assert "no number" in td.check_choice({})
    (tmp_path / "CHOICE.md").write_text("I ship the workflow: 8/8 right, 0 wrong actions, 16 calls against 24.")
    assert "you chose workflow" in td.check_choice({})
