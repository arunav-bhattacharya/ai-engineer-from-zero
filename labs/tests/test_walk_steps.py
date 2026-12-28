"""The numbers of the film "Graph search and graph memory in Postgres" (w06/walk_steps.py). No database, no model."""
from w06.walk_steps import LINKS, NOTES, hub_hops, points, rounds


def ends(links, **kw):
    return [[p[-1] for p in new] for new in rounds(links, "Orchard Water", **kw)]


def test_the_right_note_is_not_better_than_a_wrong_one():
    assert [points(n) for n in NOTES] == [1, 1, 1]


def test_the_rounds():
    assert ends(LINKS, limit=3) == [["ClearPath"], ["Cedar Bank"], []]
    longer = LINKS + [("Cedar Bank", "Lakeview")]
    assert ends(longer, limit=2)[-1] == ["Cedar Bank"] and ends(longer, limit=3)[-1] == ["Lakeview"]


def test_a_circle_ends_only_with_the_path():
    circle = LINKS + [("ClearPath", "Orchard Water")]
    assert ends(circle, limit=50, keep_path=False)[-1]
    assert ends(circle, limit=50) == [["ClearPath"], ["Cedar Bank"], []]


def test_the_hub():
    assert hub_hops() == (3, 9, 99) and hub_hops(limit=10)[2] == 10
