# pya/exercises/test_ex2.py: checks for exercise set 2 (pyd2). Run: uv run pytest pya/exercises/test_ex2.py -q
import json
from pathlib import Path

import ex2
import pytest

DATA = Path(__file__).parent.parent / "data" / "bills.json"
BILLS = json.loads(DATA.read_text())


def test_mask():
    assert ex2.mask("4000123412341234") == "************1234"
    assert ex2.mask("12345") == "*2345"


def test_count_by_status():
    assert ex2.count_by_status(BILLS) == {"due": 4, "paid": 1, "late": 1}
    assert ex2.count_by_status([]) == {}


def test_total_open():
    assert ex2.total_open(BILLS) == 1545.28


def test_index_by_id():
    idx = ex2.index_by_id(BILLS)
    assert list(idx) == ["B-101", "B-102", "B-103", "B-104", "B-105", "B-106"]
    assert idx["B-104"]["biller"] == "Net Co"


def test_top():
    assert ex2.top(BILLS, 2) == ["B-105", "B-103"]
    assert ex2.top(BILLS, 5)[3:] == ["B-104", "B-106"]     # same amount: smaller id first


def test_pairs():
    assert ex2.pairs(["a", "b"], [1, 2]) == [("a", 1), ("b", 2)]
    with pytest.raises(ValueError):
        ex2.pairs(["a", "b"], [1])


def test_load():
    bills = ex2.load(DATA)
    assert len(bills) == 6
    assert bills[0] == ex2.Bill("B-101", "Power Co", 84.2, "2026-11-05", "due")
