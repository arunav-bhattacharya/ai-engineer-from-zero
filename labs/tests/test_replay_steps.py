# tests/test_replay_steps.py: the walk and the waits of w09/replay_steps.py (no Temporal, no model)
from w09.replay_steps import CODE, HISTORY, pay_day, replay, waits


def test_the_new_worker_stops_at_the_open_step():
    walk, end = replay(CODE, HISTORY)
    assert len(walk) == 3 and end.startswith("line 4: no result for 'wait for the yes'")


def test_a_new_step_fails_at_its_own_line():
    assert replay(["run a tool"] + CODE, HISTORY)[1].startswith("line 1: the code wants 'run a tool'")
    assert replay(CODE[:2] + ["run a tool"] + CODE[2:], HISTORY)[1].startswith("line 3")


def test_the_clock_changes_the_way():
    assert (pay_day(17, 59), pay_day(18, 5)) == ("today", "tomorrow")


def test_five_tries_in_the_first_minute():
    assert waits(5) == [2, 4, 8, 16, 30] and sum(waits(5)) == 60
