#!/usr/bin/env python3
"""Short tests for routes.py and its data. Run: python3 redo/pipeline/test_routes.py   (or pytest on this file)"""
import json, pathlib, sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import routes as R  # noqa: E402

NEED = {"a": [], "b": ["a"], "c": ["b"], "x": []}


def route(*blocks, rid="t", label="Test route"):
    return R.Route({"id": rid, "label": label, "blocks": [{"name": f"B{i}", "lids": l.split(), "extra": e.split()} for i, (l, e) in enumerate(blocks)]})


def check(*routes):
    return R.problems(list(routes), NEED.__getitem__, set(NEED))


def test_a_need_in_the_route_or_in_the_summaries():
    assert check(route(("a b", ""), ("c", ""))) == []
    assert check(route(("b", "a"), ("c", ""))) == []          # the summary counts for the later lessons too


def test_a_need_that_is_missing_or_later():
    assert check(route(("c", ""))) == ["t, B0: c needs b first"]
    assert check(route(("b a", ""))) == ["t, B0: b needs a first"]


def test_an_unknown_lesson_and_a_second_copy():
    assert check(route(("a zz", ""))) == ["t, B0: zz is not a lesson"]
    assert check(route(("a a", ""))) == ["t: a is in the route two times"]
    assert check(route(("a", "")), route(("a", ""))) == ["t: two routes have this id"]


def test_the_place_and_the_addresses():
    r = route(("a", ""), ("b c", ""))
    assert (r.pos["a"], r.pos["c"], r.n_blocks, r.the) == (1, 3, "two", "the test route")
    assert (r.path, r.query) == ("/route/t/", "?course=t")


def test_the_short_course_keeps_its_address():
    s = R.load()[0]
    assert (s.id, s.path, s.query, s.label) == ("short", "/route/", "?course=short", "Short course")


def test_the_real_routes():
    content = R.REPO / "redo/content"
    before = lambda l: [x["id"] for x in json.loads((content / f"{l}.json").read_text()).get("before") or []]
    known = set(json.load(open(R.REPO / "redo/course.json"))["lessons"])
    assert R.problems(R.load(), before, known) == []


if __name__ == "__main__":
    for name, fn in list(globals().items()):
        if name.startswith("test_"):
            fn(); print("ok", name)
