"""The small calculations of the videos about the long cases (w15/by_hand.py). No model call."""
from w15.by_hand import BEFORE, HARNESS, always, key, money, no_more_stops, rate, rounds, runs_again, still_clean


def test_one_wrong_day_changes_the_total_by_the_late_fee():
    assert money("2027-01-12") == (107.10, 25, 30, 162.10)
    assert money("2027-01-05") == (107.10, 25, 0, 132.10)


def test_the_same_rate_can_hide_more_wrong_answers():
    worse = no_more_stops(BEFORE)
    assert worse == {"solved": 7, "stopped": 0, "wrong out": 29} and rate(worse) == rate(BEFORE)
    assert sum(BEFORE.values()) == sum(HARNESS.values()) == 36


def test_a_checker_that_reads_nothing_is_perfect_on_one_count():
    assert always("no") == (0, 20) and always("yes") == (20, 0)


def test_when_the_loop_stops():
    assert rounds([3, 1, 0]) == (3, "done")
    assert rounds([2, 2, 0]) == (3, "done")
    assert rounds([2, 2, 2]) == (3, "stuck: no drop for 2 rounds")


def test_which_parts_run_again():
    assert runs_again("money") == ["money", "letter"]
    assert runs_again("plan") == ["plan", "money", "letter"]
    assert key("total 125") != key("total 155") and key("plan") == key("plan")


def test_sixteen_clean_runs_prove_little():
    assert [round(still_clean(0.1, n)) for n in (1, 2, 16, 44)] == [90, 81, 19, 1]
    assert still_clean(0.5, 16) < 0.01
