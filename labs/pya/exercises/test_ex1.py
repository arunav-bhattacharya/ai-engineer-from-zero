# pya/exercises/test_ex1.py: checks for exercise set 1 (pyd1). Run: uv run pytest pya/exercises/test_ex1.py -q
import ex1
import pytest


def test_greet():
    assert ex1.greet("Asha") == "Hi, Asha!"
    assert ex1.greet("Asha", formal=True) == "Good day, Asha."


def test_money():
    assert ex1.money(1234.5) == "$1,234.50"
    assert ex1.money(0) == "$0.00"
    assert ex1.money(1000000) == "$1,000,000.00"


def test_balance_label():
    assert ex1.balance_label(0) == "nothing due"
    assert ex1.balance_label(None) == "nothing due"
    assert ex1.balance_label(-20.5) == "credit"
    assert ex1.balance_label(84.2) == "due"


def test_countdown():
    assert ex1.countdown(3) == [3, 2, 1]
    assert ex1.countdown(0) == []


def test_first_late():
    assert ex1.first_late([5, 2, -1, -4]) == -1
    assert ex1.first_late([3, 0, 7]) is None
    assert ex1.first_late([]) is None


def test_late_fee():
    assert ex1.late_fee(400.0, 3) == 6.0
    assert ex1.late_fee(400.0, 0) == 0.0
    assert ex1.late_fee(10_000.0, 2) == 25.0
    assert ex1.late_fee(100.0, 2, rate=0.1) == 10.0


def test_late_fee_rate_is_keyword_only():
    with pytest.raises(TypeError):
        ex1.late_fee(100.0, 2, 0.1)
