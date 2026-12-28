"""The numbers of the film "Similarity search" (w05/score_steps.py). No model call."""
import pytest
from w05.score_steps import PAGES, QUESTION, distance, dot, length, normalize, order, similarity


def test_the_score_of_each_page():
    assert [dot(QUESTION, p) for p in PAGES.values()] == pytest.approx([0.96, 0.8, 0.36])
    assert [length(p) for p in (QUESTION, *PAGES.values())] == pytest.approx([1, 1, 1, 1])


@pytest.mark.parametrize("times", [2, 3, 10])
def test_a_long_page_wins_only_without_the_division(times):
    b = [times * x for x in PAGES["B"]]
    assert dot(QUESTION, b) == pytest.approx(0.8 * times) and dot(QUESTION, b) > dot(QUESTION, PAGES["A"])
    assert normalize(b) == [1, 0, 0]
    assert similarity(QUESTION, b) == pytest.approx(0.8)


def test_each_number_has_its_own_sort():
    sims = {k: similarity(QUESTION, p) for k, p in PAGES.items()}
    dists = {k: distance(QUESTION, p) for k, p in PAGES.items()}
    assert list(dists.values()) == pytest.approx([0.04, 0.2, 0.64])
    assert order(sims, True) == order(dists, False) == "A B C"
    assert order(dists, True) == "C B A"
