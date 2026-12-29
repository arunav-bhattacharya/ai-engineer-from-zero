"""The numbers of the film "Why RAG" (w05/find_steps.py). No model call."""
from w05.find_steps import PIECES, QUESTION, score


def test_the_piece_with_the_same_topic_wins():
    assert score(QUESTION, PIECES["AutoPay piece"]) == 1
    assert score(QUESTION, PIECES["late fee piece"]) == 0
