#!/usr/bin/env python3
"""Short tests for quizcheck.py. Run: python3 redo/pipeline/test_quizcheck.py   (or pytest on this file)"""
import contextlib
import io
import json
import pathlib
import sys
import tempfile

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import quizcheck as Q  # noqa: E402

LESSONS = {"w07d4", "w12d6"}


def item(options, answer=0, why="Because.", q="Which one?"):
    return {"q": q, "options": options, "answer": answer, "why": why}


def test_valid_item():
    assert Q.problems(item(["Alpha", "Beta", "Gamma", "Delta"]), LESSONS) == []


def test_invalid_items():
    assert "not four choices with text" in Q.problems(item(["A", "B", "C"]), LESSONS)
    assert "two choices are the same" in Q.problems(item(["Same", "same ", "C", "D"]), LESSONS)
    assert "answer 4 is not 0 to 3" in Q.problems(item(["A", "B", "C", "D"], answer=4), LESSONS)
    assert "answer True is not 0 to 3" in Q.problems(item(["A", "B", "C", "D"], answer=True), LESSONS)
    assert "no explanation" in Q.problems(item(["A", "B", "C", "D"], why=" "), LESSONS)
    assert Q.problems(item(["A", "B", "C", "D"], why="See w07d4 and w12d6."), LESSONS) == []
    assert "lesson id w99d1 names no lesson" in Q.problems(item(["A", "B", "C", "D"], why="See w99d1."), LESSONS)
    assert any("positional" in p for p in Q.problems(item(["A", "B", "C", "D"], why="Option B is wrong."), LESSONS))
    assert Q.problems(item(["A", "B", "C", "D"], q="Is the first answer right?"), LESSONS) == []


def test_bias_measures():
    b = Q.bias(item(["a much longer key here", "short", "brief", "tiny"]))
    assert b["unique longest"] and not b["tied longest"] and b["over 10%"] and b["1.25x mean"] and b["position"] == 1
    b = Q.bias(item(["same length", "same length!"[:11], "x", "y"], answer=0))      # tied with one distractor
    assert b["tied longest"] and not b["unique longest"] and not b["over 10%"]
    b = Q.bias(item(["0123456789A", "0123456789", "0123456789", "0123456789"], answer=0))   # 11 vs 10: longest, not over 10%
    assert b["unique longest"] and not b["over 10%"] and not b["1.25x mean"]
    b = Q.bias(item(["short", "a much longer distractor", "b", "c"], answer=0))     # the key is not the longest
    assert not b["unique longest"] and not b["tied longest"]



def test_baseline_compare_only_warns():
    base = {"unique longest": 20, "tied longest": 14, "over 10%": 20, "1.25x mean": 33}
    out = io.StringIO()
    with contextlib.redirect_stdout(out):
        assert Q.compare({**base, "unique longest": 21}, base) is True        # a rise: True, and a warning
        assert Q.compare(base, base) is False
    assert "unique longest 21 is above the baseline 20" in out.getvalue()   # "WARNING: ", or "::warning" in Actions


def test_load_baseline_accepted_needs_a_reason():
    with tempfile.TemporaryDirectory() as d:
        path = pathlib.Path(d) / "quiz_baseline.json"
        path.write_text(json.dumps({"counts": {"unique longest": 3},
                                    "accepted": [{"item": "w00s.check[2]", "reason": "Fixed list of hosts."},
                                                 {"item": "w01d1.guess", "reason": " "}]}))
        counts, accepted, bad = Q.load_baseline(path)
        assert counts == {"unique longest": 3} and accepted == {"w00s.check[2]": "Fixed list of hosts."}
        assert len(bad) == 1 and "w01d1.guess" in bad[0]
        assert Q.load_baseline(pathlib.Path(d) / "none.json") == (None, {}, [])


if __name__ == "__main__":
    for name, fn in list(globals().items()):
        if name.startswith("test_"):
            fn()
    print("quizcheck tests: OK")
