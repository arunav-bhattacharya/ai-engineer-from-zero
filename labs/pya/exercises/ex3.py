# pya/exercises/ex3.py: exercise set 3 (pyd3). Type each body by hand; do not paste.
# Check:    uv run pytest pya/exercises/test_ex3.py -q
# Answers:  pya/solutions/ex3.py
from decimal import Decimal
from typing import Literal

from pydantic import BaseModel, Field


def safe_upper(text: str | None) -> str:
    """Return text in upper case, or "" when text is None. Check for None first."""
    raise NotImplementedError


class Refund(BaseModel):
    """Fill in the rules. Each field has a TODO: replace the bare type with the rule it asks for."""
    refund_id: str                   # TODO: must match R- and four digits, like "R-0042" (Field(pattern=...))
    payment_id: str                  # TODO: must match P- and four digits
    amount: Decimal                  # TODO: above zero (Field(gt=...))
    reason: Literal["duplicate", "error", "goodwill"]
    note: str | None = Field(default=None, max_length=80)


def parse_refund(text: str) -> Refund:
    """Turn JSON text into a Refund with model_validate_json."""
    raise NotImplementedError


def bad_fields(text: str) -> list[str]:
    """Return the sorted names of the fields that fail validation, or [] when the text is valid.
    Catch ValidationError (import it) and read err["loc"][0] from each item in e.errors()."""
    raise NotImplementedError


def strip_fence(reply: str) -> str:
    """Models often wrap JSON in a code fence: three backticks, maybe "json", then the JSON, then three backticks.
    Return only the JSON text, without the fence lines and surrounding spaces. Plain JSON comes back unchanged."""
    raise NotImplementedError


def parse_many(text: str) -> list[Refund]:
    """Turn a JSON array of refunds into a list. Use TypeAdapter(list[Refund]).validate_json(text)."""
    raise NotImplementedError
