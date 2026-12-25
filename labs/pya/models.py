# pya/models.py: a Pydantic model with rules. Other files import it (pyd3)
from datetime import date
from decimal import Decimal
from typing import Literal

from pydantic import BaseModel, Field


class Payment(BaseModel):
    payment_id: str = Field(pattern=r"^P-\d{4}$")          # P- and four digits
    biller: str = Field(min_length=1)
    amount: Decimal = Field(gt=0, decimal_places=2)         # money: Decimal, above zero
    status: Literal["settled", "pending", "failed"]         # only these three values
    paid_on: date | None = None                             # may be missing or null
