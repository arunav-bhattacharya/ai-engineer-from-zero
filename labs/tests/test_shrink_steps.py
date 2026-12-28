"""The numbers of the film "Shrinking vectors" (w05/shrink_steps.py). No model call."""
import pytest
from w05.shrink_steps import PIECE, QUESTION, TEXTS, TYPICAL, bits, chance, different, match, most_similar, nearest_mark


def test_a_number_on_a_ruler():
    steps, mark, back = nearest_mark(0.031, 4)
    assert (round(steps, 1), mark) == (1.9, 2) and back == pytest.approx(0.04)
    _, mark, back = nearest_mark(0.031, 256)
    assert mark == 160 and back == pytest.approx(0.0306, abs=0.00005)
    assert 0.031 - back == pytest.approx(0.0004, abs=0.00005)


def test_bits_choose_the_wrong_text_and_full_numbers_the_right_one():
    right, wrong = TEXTS["right"], TEXTS["wrong"]
    assert match(QUESTION, right) == pytest.approx(0.71)
    assert match(QUESTION, wrong) == pytest.approx(0.18)
    assert different(QUESTION, right) == 1 and different(QUESTION, wrong) == 0


def test_more_texts_need_a_longer_list():
    assert chance(40, 30) == 1
    assert chance(400, 30) == 0.3
    assert chance(400, 100) == 1


def test_a_typical_piece_keeps_the_size():
    assert most_similar(PIECE) == 1 and TYPICAL[1] == [0.5, 0.2]
    assert all(bits(t) == bits(PIECE) == [1, 1] for t in TYPICAL)
