# tests/test_loss_steps.py
"""The hand calculations of the loss. Run: uv run pytest tests/test_loss_steps.py -q"""
import pytest

from w11.loss_steps import loss, mean_loss, walk


@pytest.mark.parametrize("share, value", [(1, 0), (0.9, 0.1), (0.5, 0.7), (0.25, 1.4), (0.01, 4.6)])
def test_what_a_loss_says(share, value):
    assert loss(share) == pytest.approx(value, abs=0.05)


def test_one_sure_mistake_lifts_the_mean():
    assert mean_loss([0.8] * 10) == pytest.approx(0.22, abs=0.005)
    assert mean_loss([0.99] * 9 + [0.01]) == pytest.approx(0.47, abs=0.005)


def test_the_size_of_a_step():
    assert walk(0.5, 2) == [0, 5, 7.5]
    assert walk(3, 2) == [0, 30, -30]
    assert walk(0.01, 1)[1] == pytest.approx(0.1)
