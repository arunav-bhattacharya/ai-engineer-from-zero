"""The numbers of the film "Building a test set"."""
import importlib.util
from pathlib import Path

spec = importlib.util.spec_from_file_location("luck_steps", Path(__file__).parents[1] / "w07/luck_steps.py")
s = importlib.util.module_from_spec(spec)
spec.loader.exec_module(s)


def percent(right, cases):
    return tuple(round(100 * x) for x in s.score_range(right, cases))


def test_luck_moves_the_count():
    assert round(s.margin_cases(0.75, 20)) == 4 and round(s.margin_cases(0.75, 80)) == 8
    assert s.chance(11, 19, 20) > 0.95


def test_ranges():
    assert percent(15, 20) == (56, 94) and percent(19, 20) == (85, 100)
    assert percent(57, 80) == (61, 81) and percent(75, 80)[0] == 88


def test_the_luckiest_of_ten():
    assert s.best_of(10, 18) > 0.5
