# pya/exercises/ex2.py: exercise set 2 (pyd2). Type each body by hand; do not paste.
# Check:    uv run pytest pya/exercises/test_ex2.py -q
# Answers:  pya/solutions/ex2.py
# Each bill is a dict like {"id": "B-101", "biller": "Power Co", "amount": 84.2, "due": "2026-11-05", "status": "due"}.
from dataclasses import dataclass


def mask(card):
    """Keep the last 4 digits and replace the rest with *: mask("4000123412341234") gives "************1234"."""
    raise NotImplementedError


def count_by_status(bills):
    """Return a dict such as {"due": 4, "paid": 1, "late": 1}. Use .get(key, 0)."""
    raise NotImplementedError


def total_open(bills):
    """Sum the amounts of bills whose status is not "paid", rounded to 2 places. Use a generator in sum()."""
    raise NotImplementedError


def index_by_id(bills):
    """Return {id: bill} with a dict comprehension."""
    raise NotImplementedError


def top(bills, n):
    """Return the ids of the n largest bills, largest first. Ties go to the smaller id. Use sorted(key=...)."""
    raise NotImplementedError


def pairs(ids, amounts):
    """Return [(id, amount), ...]. Raise ValueError when the lists differ in length (zip has a strict flag)."""
    raise NotImplementedError


@dataclass(frozen=True)
class Bill:
    id: str
    biller: str
    amount: float
    due: str
    status: str = "due"


def load(path):
    """Read a JSON file of bills (path is a pathlib.Path) and return a list of Bill objects."""
    raise NotImplementedError
