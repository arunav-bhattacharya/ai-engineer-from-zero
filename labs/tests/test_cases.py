"""w14d9: five designs scored on assumptions, flow, tests, failures and cost; earlier cases credited once; a 10-minute talk."""
import shutil

from cases import score as C


def test_examples_pass_and_take_110_minutes():
    r = C.plan(C.HERE / "examples")
    assert r["ok"] and r["minutes"] == 110 == r["full"]
    assert [x["total"] for x in r["rows"]] == [10, 10, 10, 10, 10]


def test_two_earlier_cases_are_credited_and_save_40_minutes():
    r = C.plan(C.HERE / "examples", frozenset({"w13d10", "w13d4"}))
    assert r["ok"] and r["minutes"] == 70
    assert [x["credited"] for x in r["rows"]] == [None, "w13d10", None, None, "w13d4"]


def test_weak_design_fails_on_missing_parts():
    r = C.score((C.HERE / "examples" / "code-review-weak.md").read_text(), "code-review")
    assert not r["ok"] and r["parts"] == {"assumptions": 0, "flow": 1, "tests": 0, "failures": 1, "cost": 0}


def test_credit_needs_a_design_that_passed(tmp_path):
    shutil.copytree(C.HERE / "examples", tmp_path, dirs_exist_ok=True)
    shutil.copy(tmp_path / "code-review-weak.md", tmp_path / "incident.md")
    r = C.plan(tmp_path, frozenset({"w13d10"}))
    row = r["rows"][1]
    assert row["credited"] is None and not row["ok"] and not r["ok"] and r["minutes"] == 110


def test_one_earlier_lesson_credits_one_case_once(monkeypatch):
    docs = next(c for c in C.DATA["cases"] if c["id"] == "docs")
    monkeypatch.setitem(docs, "earlier", "w13d10")
    r = C.plan(C.HERE / "examples", frozenset({"w13d10"}))
    assert [x["credited"] for x in r["rows"]] == [None, "w13d10", None, None, None] and r["minutes"] == 90


def test_a_talk_over_ten_minutes_fails():
    assert C.talk("- 4 min: a\n- 5 min: b\n- 3 min: c\n") == {"parts": 3, "minutes": 12, "ok": False}
    assert C.talk((C.HERE / "examples" / "talk.md").read_text())["ok"]


def test_the_two_extra_cases_are_more_practice_and_do_not_change_the_five():
    r = C.plan(C.HERE / "examples", extra=True)
    assert r["ok"] and r["minutes"] == 150
    assert [(x["case"], x["total"]) for x in r["rows"][5:]] == [("big-search", 10), ("paper-code", 10)]


def test_the_sizes_in_the_search_example_are_right():
    chunks, dims = 10_000_000 * 3, 768
    gb = [round(chunks * size / 1e9, 1) for size in (4 * dims + 8, 2 * dims + 8, dims // 8 + 8)]
    text = (C.HERE / "examples" / "big-search.md").read_text()
    assert gb == [92.4, 46.3, 3.1] and all(f"{g} GB" in text for g in gb)
