"""The numbers of the film "Embeddings" (w02/embedding_steps.py). No model call."""
import pytest
from w02.embedding_steps import cosine, length, match


def test_a_point_comes_only_if_both_texts_have_the_topic():
    assert match([1, 0, 0], [0, 1, 0]) == 0
    assert match([1, 0, 0], [1, 0, 0]) == 1


def test_much_and_a_little():
    question = [0.9, 0.1, 0]
    assert match(question, [0.8, 0.2, 0]) == pytest.approx(0.74)
    assert match(question, [0.1, 0.9, 0.1]) == pytest.approx(0.18)


def test_points_prefer_the_long_page_and_cosine_does_not():
    question, short, long = [1, 0], [1, 0], [3, 3]
    assert match(question, long) == 3 > match(question, short) == 1
    assert length(long) == pytest.approx(4.24, abs=0.005)
    assert cosine(question, long) == pytest.approx(0.71, abs=0.005)
    assert cosine(question, short) == cosine(question, [2, 0]) == 1
    assert cosine(question, [0, 1]) == 0


def test_two_other_texts():
    assert match([1, 2], [3, 4]) == 11
    assert length([3, 4]) == 5
    assert length([1, 2]) == pytest.approx(2.24, abs=0.005)
    assert cosine([1, 2], [3, 4]) == pytest.approx(0.98, abs=0.005)


def test_one_training_move():
    assert cosine([1, 0], [0, 1]) == 0
    assert match([0.8, 0.2], [0.2, 0.8]) == pytest.approx(0.32)
    assert cosine([0.8, 0.2], [0.2, 0.8]) == pytest.approx(0.47, abs=0.005)
