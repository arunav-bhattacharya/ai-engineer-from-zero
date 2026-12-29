# tests/test_trip_steps.py: the numbers of w11/trip_steps.py
import pytest

from w11.trip_steps import ANSWERS, GUESS, OWN, check, fixed_groups, refill, trips_per_second


def test_one_trip():
    assert trips_per_second() == pytest.approx(210, abs=1)
    assert 1000 / trips_per_second() == pytest.approx(5, abs=0.3)
    assert 8 * trips_per_second() == pytest.approx(1_700, abs=30)


def test_the_refill_saves_the_empty_steps():
    assert (fixed_groups(ANSWERS, 2), refill(ANSWERS, 2)) == (18, 11)
    assert (fixed_groups([2, 6, 2, 6], 2), refill([2, 6, 2, 6], 2)) == (12, 10)


def test_the_check_stops_at_the_first_wrong_guess():
    assert check(GUESS, OWN) == ["your", "payment", "was"]
