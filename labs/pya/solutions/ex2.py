# pya/solutions/ex2.py: model answers for exercise set 2 (pyd2)
import json
from dataclasses import dataclass


def mask(card):
    return "*" * (len(card) - 4) + card[-4:]


def count_by_status(bills):
    counts = {}
    for b in bills:
        counts[b["status"]] = counts.get(b["status"], 0) + 1
    return counts


def total_open(bills):
    return round(sum(b["amount"] for b in bills if b["status"] != "paid"), 2)


def index_by_id(bills):
    return {b["id"]: b for b in bills}


def top(bills, n):
    ranked = sorted(bills, key=lambda b: (-b["amount"], b["id"]))
    return [b["id"] for b in ranked[:n]]


def pairs(ids, amounts):
    return list(zip(ids, amounts, strict=True))


@dataclass(frozen=True)
class Bill:
    id: str
    biller: str
    amount: float
    due: str
    status: str = "due"


def load(path):
    return [Bill(**row) for row in json.loads(path.read_text())]
