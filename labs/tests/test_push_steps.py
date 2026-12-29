# tests/test_push_steps.py
"""The hand calculation of one training step. Run: uv run pytest tests/test_push_steps.py -q"""
import pytest

from w11.push_steps import chance, practice, push


def test_one_step():
    assert push(0, 0) == (0.05, -0.05)
    assert chance(0.05, -0.05) == pytest.approx(0.52, abs=0.006)


@pytest.mark.parametrize("times, share", [(1, 0.52), (2, 0.55), (8, 0.66), (16, 0.76), (32, 0.85)])
def test_repeated_examples_make_a_habit(times, share):
    assert practice(times) == pytest.approx(share, abs=0.006)
