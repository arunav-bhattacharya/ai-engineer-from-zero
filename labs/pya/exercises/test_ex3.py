# pya/exercises/test_ex3.py: checks for exercise set 3 (pyd3). Run: uv run pytest pya/exercises/test_ex3.py -q
from decimal import Decimal

import ex3
import pytest
from pydantic import ValidationError

GOOD = '{"refund_id": "R-0042", "payment_id": "P-1001", "amount": "12.50", "reason": "duplicate"}'


def test_safe_upper():
    assert ex3.safe_upper("net co") == "NET CO"
    assert ex3.safe_upper(None) == ""


def test_parse_refund():
    r = ex3.parse_refund(GOOD)
    assert r.amount == Decimal("12.50") and r.note is None
    assert r.reason == "duplicate"


@pytest.mark.parametrize("field, value", [("refund_id", "42"), ("payment_id", "P-1"), ("amount", "0"),
                                          ("amount", "-3"), ("reason", "angry")])
def test_rules(field, value):
    bad = GOOD.replace(f'"{field}": ', f'"{field}": "{value}", "_old": ', 1)
    with pytest.raises(ValidationError):
        ex3.parse_refund(bad)


def test_bad_fields():
    assert ex3.bad_fields(GOOD) == []
    text = '{"refund_id": "R-1", "payment_id": "P-1001", "amount": -1, "reason": "duplicate"}'
    assert ex3.bad_fields(text) == ["amount", "refund_id"]
    assert ex3.bad_fields('{"refund_id": "R-0001"}') == ["amount", "payment_id", "reason"]


def test_strip_fence():
    fenced = "```json\n" + GOOD + "\n```"
    assert ex3.strip_fence(fenced) == GOOD
    assert ex3.strip_fence("  " + GOOD + "\n") == GOOD
    assert ex3.parse_refund(ex3.strip_fence(fenced)).refund_id == "R-0042"


def test_parse_many():
    items = ex3.parse_many("[" + GOOD + ", " + GOOD.replace("R-0042", "R-0043") + "]")
    assert [r.refund_id for r in items] == ["R-0042", "R-0043"]
    with pytest.raises(ValidationError):
        ex3.parse_many('[{"refund_id": "x"}]')
