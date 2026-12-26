# pya/test_total.py: a text amount becomes a number, and a bad amount stops at the door (pyd3)
from decimal import Decimal

import pytest
from pydantic import ValidationError

from pya.total import total

GOOD = '{"payment_id": "P-1001", "biller": "Power Co", "amount": "100", "status": "settled"}'


def test_a_text_amount_becomes_a_number():
    assert total(GOOD) == Decimal("101.50")


def test_a_bad_amount_stops_at_the_door():
    with pytest.raises(ValidationError, match="valid decimal"):
        total(GOOD.replace('"100"', '"oops"'))
