# tests/test_guard_count.py: the numbers of w10/guard_count.py (no model)
from w10.guard_count import normal_day, units


def test_most_stops_are_wrong_on_a_normal_day():
    assert normal_day() == (4, 132)


def test_the_second_look_pays_only_for_few_stops():
    assert units(30, 3) == (60, 36)
    assert units(30, 15) == (60, 60)
    assert units(30, 20) == (60, 70)
