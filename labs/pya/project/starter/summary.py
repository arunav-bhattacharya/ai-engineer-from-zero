# src/billsum/summary.py (starter, pyd7): copy into pya/billsum/src/billsum/, then type the bodies.
from pathlib import Path

from billsum.models import Payment, Summary


def load_payments(path: Path) -> tuple[list[Payment], list[str]]:
    """Read the JSON list. Validate each row with Payment.model_validate.
    Return (good payments, problems). A problem looks like "row 9: bad amount": the 1-based row number,
    then the sorted, comma-separated field names from e.errors()."""
    raise NotImplementedError


def summarize(payments: list[Payment], invalid: int = 0) -> Summary:
    """valid = number of payments; settled_total = sum of settled amounts (start the sum at Decimal("0.00"));
    by_status = {status: count} sorted by status; by_biller = settled totals, largest first;
    largest = payment_id of the biggest amount, or None for an empty list."""
    raise NotImplementedError
