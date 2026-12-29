# tests/test_gate_luck.py: the sixteen cases of w10/gate_luck.py (no model)
from w10.gate_luck import RUNS, blocked, lost


def test_one_run_gives_eight_seven_or_six():
    assert sorted(RUNS, reverse=True) == [8, 7, 7, 6]


def test_one_less_is_often_luck_and_two_less_is_not():
    assert (lost()[1], lost()[2]) == (4, 1)


def test_the_limit():
    assert [blocked(n) for n in (0, 1, 2)] == [5, 1, 0]
