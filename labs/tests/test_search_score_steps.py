"""The numbers of the film "Evaluating RAG"."""
import importlib.util
from pathlib import Path

spec = importlib.util.spec_from_file_location("search_score_steps",
                                              Path(__file__).parents[1] / "w07/search_score_steps.py")
s = importlib.util.module_from_spec(spec)
spec.loader.exec_module(s)


def test_place_score():
    assert (s.place_score([1]), s.place_score([4]), s.place_score([1, 4])) == (1, 0.25, 0.625)


def test_average_recall():
    assert s.average_recall(16, 2)[0] == 17 and round(s.average_recall(16, 2)[1], 2) == 0.94
    assert s.average_recall(17, 1)[0] == 17.5 and round(s.average_recall(17, 1)[1], 2) == 0.97


def test_limit():
    assert s.try_limit(0.65) == (2, 2) and s.try_limit(0.45) == (3, 1) and s.try_limit(0.55) == (3, 2)
    limits = [x / 100 for x in range(0, 101)]
    assert all(s.try_limit(x, strange=[0.65, 0.4]) != (3, 2) for x in limits)
