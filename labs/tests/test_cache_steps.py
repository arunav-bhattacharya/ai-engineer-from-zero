# tests/test_cache_steps.py: the numbers of w03/cache_steps.py (no model, no key)
import pytest

from w03.cache_steps import MODEL, call, new, old, one_text, together
from w03.cost import chat_cost, cost


def test_three_questions_by_hand():
    assert [call(n) for n in (1, 2, 3)] == [1300, 1900, 2500]
    assert (together(3), new(3), old(3)) == (5700, 2500, 3200)


def test_twenty_questions():
    assert (call(20), together(20), new(20), old(20)) == (12_700, 140_000, 12_700, 127_300)


def test_a_cache_costs_more_for_one_use_and_less_for_two():
    assert one_text(1000, 1, False) == pytest.approx(0.20)
    assert one_text(1000, 1, True) == pytest.approx(0.25)
    assert one_text(1000, 2, False) == pytest.approx(0.40)
    assert one_text(1000, 2, True) == pytest.approx(0.26)


def test_the_long_chat_agrees_with_cost_py():
    dollars = cost(MODEL, cache_write=new(20), cache_read=old(20), tokens_out=20 * 300)
    assert dollars == pytest.approx(chat_cost(MODEL, cached=True))
