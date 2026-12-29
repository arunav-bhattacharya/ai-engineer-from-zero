"""The numbers of the film "The agent loop" (w08/loop_cost.py). No model call."""
from w08.agent_loop import MAX_RUN_TOKENS, MAX_STEPS
from w08.loop_cost import BUDGET, call_sizes, stops_before, times_paid


def test_twice_the_calls_cost_much_more_than_twice():
    assert call_sizes(3) == [500, 650, 800]
    assert [sum(call_sizes(n)) for n in (3, 6, 12)] == [1950, 5250, 15900]
    assert (times_paid(3), times_paid(6)) == (3, 15)
    assert 6 * 500 + 15 * 150 == 5250


def test_one_long_file_reaches_the_token_limit_before_the_call_limit():
    assert (MAX_STEPS, MAX_RUN_TOKENS) == (6, BUDGET)
    assert stops_before(call_sizes(6)) is None
    sizes = call_sizes(6, added=[5000, 150, 150, 150, 150])
    assert sum(sizes[:4]) < BUDGET < sum(sizes[:5]) and stops_before(sizes) == 6
