"""The numbers of the film "Hybrid search" (w06/hybrid_steps.py). No model call."""
import pytest
from w06.hybrid_steps import OTHER, RIGHT, bm25_weight, counted, divided, merge, score


def test_one_point_for_each_word_is_a_draw():
    assert score(RIGHT, lambda word: 1) == score(OTHER, lambda word: 1) == 2


def test_a_rare_word_weighs_more():
    assert [divided(w) for w in ("R03", "payment", "bank")] == [20, 2.5, 1]
    assert [round(counted(w), 1) for w in ("R03", "payment", "bank")] == [3.0, 0.9, 0]
    assert [round(bm25_weight(w), 2) for w in ("R03", "payment", "bank")] == [2.64, 0.90, 0.02]
    assert score(RIGHT, bm25_weight) > score(OTHER, bm25_weight)


def test_without_sixty_a_first_place_on_one_list_wins():
    assert merge([2, 6], 0) == pytest.approx(0.67, abs=0.005) and merge([1], 0) == 1
    assert merge([3, 3], 0) < merge([1], 0)
    assert merge([2, 6], 1) == pytest.approx(0.48, abs=0.005) and merge([1], 1) == 0.5


def test_with_sixty_two_lists_win():
    assert merge([2, 6]) == pytest.approx(0.031, abs=0.0005)
    assert merge([1]) == pytest.approx(0.016, abs=0.0005)
    assert merge([20, 20]) == pytest.approx(0.025)
    assert merge([20, 20]) > merge([1])
    assert merge([3, 3]) > merge([1])
