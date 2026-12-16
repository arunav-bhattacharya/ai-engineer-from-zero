# tests/test_early_stop.py
"""The check lets no invented amount go to the user. False answers, no model."""
import pathlib
import sys

W08 = str(pathlib.Path(__file__).parents[1] / "w08")
sys.path.insert(0, W08)      # the labs of w08 import each other by name
import early_stop  # noqa: E402
sys.path.remove(W08)         # w08/memory.py must not hide the package memory/


def answers(monkeypatch, *runs):
    it = iter(runs)
    monkeypatch.setattr(early_stop, "one_run", lambda question: next(it))


def test_amounts_reads_each_form():
    assert early_stop.amounts("You owe $41.75, or $1,250, not 500.") == {41.75, 1250.0}


def test_an_invented_amount_gets_one_more_try(monkeypatch):
    answers(monkeypatch, ("You owe $500.", "FAILED"), ("You owe $41.75.", '{"amount_due_usd": 41.75}'))
    assert early_stop.checked_run("q") == "You owe $41.75."


def test_two_invented_amounts_give_no_amount(monkeypatch):
    answers(monkeypatch, ("You owe $500.", "FAILED"), ("You owe $100.", "FAILED"))
    assert early_stop.checked_run("q") == "I could not read the amount."
