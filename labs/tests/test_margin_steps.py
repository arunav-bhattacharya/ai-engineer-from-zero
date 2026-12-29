# tests/test_margin_steps.py: the numbers of w12/margin_steps.py
from w12.margin_steps import at_least_one, in_a_row, margin, within


def test_three_in_a_row():
    assert [round(n) for n in in_a_row(0.9)] == [90, 81, 73]
    assert [round(n) for n in in_a_row(0.8)] == [80, 64, 51]
    assert round(at_least_one(0.9), 3) == 0.999


def test_four_times_the_tasks_give_half_the_margin():
    assert (round(margin(20, 23)), round(margin(80, 92))) == (14, 7)
    assert within(20, 23, 3) > 0.95 and within(80, 92, 6) > 0.95
