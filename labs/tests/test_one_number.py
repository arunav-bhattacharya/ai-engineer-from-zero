"""The calculations of the film "Reranking". The two model results need Ollama, so they are not here."""
import importlib.util
from pathlib import Path

spec = importlib.util.spec_from_file_location("one_number", Path(__file__).parents[1] / "w06/one_number.py")
n = importlib.util.module_from_spec(spec)
spec.loader.exec_module(n)


def test_time_for_all_texts():
    assert n.seconds_for(20) == 20
    assert round(n.seconds_for(10_000) / 3600, 1) == 2.8


def test_similarity():
    assert n.similarity([1, 2], [2, 4]) == 1
    assert n.similarity([1, 0], [0, 1]) == 0
