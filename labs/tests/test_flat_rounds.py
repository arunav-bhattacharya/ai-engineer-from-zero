"""The small case of the film "Know when a repair loop is stuck" (w08/flat_rounds.py). No model call."""
from itertools import product

from w08 import loop_progress as lp
from w08.flat_rounds import stops_after


def test_the_numbers_of_the_film():
    assert stops_after([4, 4, 4]) == 2
    assert stops_after([4, 4, 1], patience=1) == 1 and stops_after([4, 4, 1]) is None
    assert stops_after([5, 5, 3, 3, 3]) == 4
    assert stops_after([4, 2, 4, 3]) == 3


def test_the_same_rule_as_the_lab(monkeypatch):
    for counts in product(range(1, 5), repeat=4):
        rounds = iter([[lp.Defect(f"{r}:{n}", "", "", "", "") for n in range(c)] for r, c in enumerate(counts)])
        monkeypatch.setattr(lp, "check", lambda *_: next(rounds))      # new ids in each round, so only the count can stop it
        _, why, _, seen = lp.repair(lambda *_: {}, "list", rounds=3, log=lambda s: None)
        assert (len(seen) - 1 if "no drop" in why else None) == stops_after(list(counts))
