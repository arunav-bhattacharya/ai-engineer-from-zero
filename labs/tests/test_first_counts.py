"""The numbers of three films: next_number.py, step_errors.py and count_rounds.py (all in w01). No model call."""
from fractions import Fraction

import pytest
from w01.count_rounds import RIGHT, rounds_left, scores
from w01.next_number import chances
from w01.step_errors import jobs_left


def test_the_chance_is_a_count_and_a_new_name_has_none():
    assert chances("FREE_DAYS = ") == {"3": 80, "5": 20}
    assert chances("GRACE_DAYS = ") == {}
    assert chances("FREE_DAYS = ", ["FREE_DAYS = 5"] * 8 + ["FREE_DAYS = 3"] * 2) == {"5": 80, "3": 20}


def test_each_step_takes_its_tenth_from_what_is_left():
    assert jobs_left(5) == pytest.approx([100, 90, 81, 72.9, 65.61, 59.049])


def test_one_bot_has_two_scores():
    assert rounds_left(RIGHT) == [48, 36, 27]
    assert rounds_left(1 - RIGHT) == [16, 4, 1]
    assert scores(RIGHT) == (Fraction(63, 64), Fraction(27, 64))
    assert scores(Fraction(1, 2), 2) == (Fraction(3, 4), Fraction(1, 4))
