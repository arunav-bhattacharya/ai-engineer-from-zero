# tests/test_training_steps.py
"""The hand calculations of the training. Run: uv run pytest tests/test_training_steps.py -q"""
import pytest

from w02.training_steps import chances, step, train


def test_the_step_is_the_error():
    one = step([0, 0], 0)
    assert one == [0.5, -0.5]
    assert chances(one)[0] == pytest.approx(0.73, abs=0.005)


def test_the_second_step_is_smaller():
    one = step([0, 0], 0)
    two = step(one, 0)
    assert two[0] - one[0] == pytest.approx(0.27, abs=0.005)
    assert chances(two)[0] == pytest.approx(0.82, abs=0.005)


@pytest.mark.parametrize("counts, share", [([7, 1], 7 / 8), ([3, 1], 3 / 4), ([1, 1], 1 / 2)])
def test_long_training_ends_at_the_share_in_the_text(counts, share):
    assert train(counts)[0] == pytest.approx(share, abs=0.001)
