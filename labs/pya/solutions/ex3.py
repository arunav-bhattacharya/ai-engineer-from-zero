# pya/solutions/ex3.py: model answers for exercise set 3 (pyd3)
from decimal import Decimal
from typing import Literal

from pydantic import BaseModel, Field, TypeAdapter, ValidationError


def safe_upper(text: str | None) -> str:
    if text is None:
        return ""
    return text.upper()


class Refund(BaseModel):
    refund_id: str = Field(pattern=r"^R-\d{4}$")
    payment_id: str = Field(pattern=r"^P-\d{4}$")
    amount: Decimal = Field(gt=0)
    reason: Literal["duplicate", "error", "goodwill"]
    note: str | None = Field(default=None, max_length=80)


def parse_refund(text: str) -> Refund:
    return Refund.model_validate_json(text)


def bad_fields(text: str) -> list[str]:
    try:
        Refund.model_validate_json(text)
    except ValidationError as e:
        return sorted(str(err["loc"][0]) for err in e.errors())
    return []


def strip_fence(reply: str) -> str:
    text = reply.strip()
    if text.startswith("```"):
        lines = text.splitlines()
        text = "\n".join(lines[1:-1])      # drop the first and the last line
    return text.strip()


def parse_many(text: str) -> list[Refund]:
    return TypeAdapter(list[Refund]).validate_json(text)
