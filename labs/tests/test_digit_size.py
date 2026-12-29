# tests/test_digit_size.py
"""The height of a digit on a small photo. Run: uv run pytest tests/test_digit_size.py -q"""
import pytest

from w11.digit_size import height_at, small


@pytest.mark.parametrize("width, rows", [(900, 30), (150, 5), (100, 3.3)])
def test_the_height_of_a_digit(width, rows):
    assert height_at(width) == pytest.approx(rows, abs=0.2)


def test_the_digits_come_closer():
    def apart(factor):
        a, b = small("0", factor), small("9", factor)
        return sum(abs(x - y) for r, s in zip(a, b) for x, y in zip(r, s))
    assert apart(9) < apart(6)
