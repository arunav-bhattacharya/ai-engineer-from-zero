# tests/test_temperature_steps.py
"""w02/temperature_steps.py: the numbers of the film about temperature. No model, no network.
Run from the repo root: uv run pytest tests/test_temperature_steps.py -q
"""
import pytest

from w02.temperature_steps import BAR, divide_by_sum, e_power, pick, softmax


def test_the_random_number_points_to_one_part():
    assert pick(BAR, 25) == "Start"
    assert pick(BAR, 50) == "Fresh"
    assert pick(BAR, 99) == "another token"
    assert sum(pick(BAR, n) == "Start" for n in range(100)) == 37


def test_a_division_by_the_sum_fails_below_zero():
    assert divide_by_sum([2, 1, -1]) == [1.0, 0.5, -0.5]


def test_the_ladder_and_softmax():
    assert [round(x, 1) for x in e_power([3, 2, 1, 0, -1])] == [20.1, 7.4, 2.7, 1.0, 0.4]
    assert softmax([2, 1, -1]) == pytest.approx([0.705, 0.259, 0.035], abs=0.001)


def test_only_the_gap_counts():
    assert softmax([3, 2, 0]) == pytest.approx(softmax([2, 1, -1]))
    assert softmax([20, 17]) == pytest.approx(softmax([3, 0]))


@pytest.mark.parametrize("temperature, percent", [(0.2, 95), (1, 65), (1.5, 60)])
def test_the_temperature_changes_the_chances(temperature, percent):
    assert round(100 * softmax([4.0, 3.4], temperature)[0]) == percent
