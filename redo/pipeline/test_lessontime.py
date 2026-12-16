#!/usr/bin/env python3
"""Short tests for lessontime.py. Run: python3 redo/pipeline/test_lessontime.py   (or pytest on this file)"""
import json, pathlib, sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import lessontime as T  # noqa: E402

CONTENT = pathlib.Path(__file__).resolve().parents[1] / "content"


def rec(words=1300, tries=((3, 3), (5, 2)), task=5, check=3):
    return {"goal": " ".join(["word"] * words), "task": {"steps": ["x"] * task}, "check": [{"q": ""}] * check, "explain_back": {"prompt": ""},
            "sections": [{"h": "", "body": "", "try": {"minutes": m, "steps": ["x"] * n}} for m, n in tries]}


def test_parts():
    t = T.time_of(rec(), [{"duration": 300}, {"duration": 300}])
    p = t["parts"]
    assert p["read"] == (10, 10)
    assert p["labs"] == (8, 11)          # 3 + 5 listed; 3 steps at 2 min = 6, and a listed 5 stays 5
    assert p["task"] == (10, 20) and p["check"] == (5, 5) and p["video"] == (10, 10)
    assert (t["low"], t["high"]) == (45, 55)   # 43 and 56, to 5 minutes


def test_words_leave_code_out():
    assert T.words("Run `uv run x` now") == 3 and T.words("a ```\nb c d\n``` e") == 3 and T.words({"code": "a b", "h": "a b"}) == 2
    assert T.words("[two words](https://example.com/a/b)") == 2


def test_text():
    assert T.mins_txt(60, 95) == "60 to 95 min" and T.mins_txt(60, 60) == "60 min"
    assert T.hours_txt((570, 745)) == "9.5 to 12.5 hours" and T.hours_txt((60, 60)) == "1 hour"


def test_every_lesson():
    for lid in json.loads((CONTENT.parent / "course.json").read_text())["lessons"]:
        t = T.time_of(json.loads((CONTENT / f"{lid}.json").read_text()))
        assert 20 <= t["low"] <= t["high"] <= 240, lid


if __name__ == "__main__":
    for name, fn in list(globals().items()):
        if name.startswith("test_"):
            fn(); print("ok", name)
