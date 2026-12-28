"""The numbers of the film "Embedding models" (w05/two_models_steps.py). No model call."""
import pytest
from w05.two_models_steps import FULL, NEW, OLD, length, normalize, score


def winner(pages, question):
    return max(("fee page", "card page"), key=lambda name: score(pages[name], question))


def test_two_models_give_the_wrong_page():
    assert winner(OLD, OLD["question"]) == winner(NEW, NEW["question"]) == "fee page"
    assert winner(OLD, NEW["question"]) == "card page"


def test_a_cut_without_normalize_changes_the_winner():
    assert all(length(v) == pytest.approx(1) for v in FULL.values())
    assert winner(FULL, FULL["question"]) == "fee page"
    cut = {name: v[:2] for name, v in FULL.items()}
    assert score(cut["fee page"], cut["question"]) == pytest.approx(0.36)
    assert score(cut["card page"], cut["question"]) == pytest.approx(0.48)
    again = {name: normalize(v) for name, v in cut.items()}
    assert score(again["fee page"], again["question"]) == pytest.approx(1)
    assert score(again["card page"], again["question"]) == pytest.approx(0.8)
