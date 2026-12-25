# tests/test_cost.py: the cost math of w03/cost.py (no model, no key)
import pytest

from w03.cost import chat_cost, cost


def test_one_answer_on_two_models():
    assert cost("claude-sonnet-5-5", tokens_in=2_000, tokens_out=500) == pytest.approx(0.009)
    assert cost("claude-haiku-5-5", tokens_in=2_000, tokens_out=500) == pytest.approx(0.00045)


def test_a_batch_call_costs_half():
    full = cost("claude-opus-5-5", tokens_in=2_000, tokens_out=500)
    assert cost("claude-opus-5-5", tokens_in=2_000, tokens_out=500, batch=True) == pytest.approx(full / 2)


def test_cache_write_and_read_prices():
    assert cost("claude-sonnet-5-5", cache_write=5_000) == pytest.approx(0.0125)
    assert cost("claude-sonnet-5-5", cache_read=5_000) == pytest.approx(0.0005)


def test_a_chat_of_20_turns_plain_and_cached():
    assert chat_cost("claude-sonnet-5-5") == pytest.approx(0.34)
    assert chat_cost("claude-sonnet-5-5", cached=True) == pytest.approx(0.10448)
