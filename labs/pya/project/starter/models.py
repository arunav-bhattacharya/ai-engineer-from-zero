# src/billsum/models.py (starter, pyd7): copy into pya/billsum/src/billsum/, then type the fields.
from datetime import date
from decimal import Decimal
from typing import Literal

from pydantic import BaseModel, Field


class Payment(BaseModel):
    """One row of payments.json. TODO: give each field its rule:
    payment_id matches P- and four digits; account and biller are not empty; amount is a Decimal above 0
    with 2 decimal places; status is settled, pending or failed; paid_on is a date or None (default None)."""
    payment_id: str = Field()       # TODO: pattern=...
    account: str
    biller: str
    amount: Decimal
    status: Literal["settled"]      # TODO: all three values
    paid_on: date | None = None


class Summary(BaseModel):
    """TODO: valid (int), invalid (int), settled_total (Decimal), by_status (dict[str, int]),
    by_biller (dict[str, Decimal]) and largest (str | None)."""
