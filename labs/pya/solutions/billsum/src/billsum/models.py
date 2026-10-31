# src/billsum/models.py: the shapes of the data, checked by Pydantic
from datetime import date
from decimal import Decimal
from typing import Literal

from pydantic import BaseModel, Field


class Payment(BaseModel):
    payment_id: str = Field(pattern=r"^P-\d{4}$")
    account: str = Field(min_length=1)
    biller: str = Field(min_length=1)
    amount: Decimal = Field(gt=0, decimal_places=2)      # money is Decimal, never float
    status: Literal["settled", "pending", "failed"]
    paid_on: date | None = None


class Summary(BaseModel):
    valid: int
    invalid: int
    settled_total: Decimal
    by_status: dict[str, int]
    by_biller: dict[str, Decimal]                         # settled payments only
    largest: str | None                                  # payment_id of the biggest valid payment
