# src/billsum/summary.py: load and validate the file, then compute the summary (no I/O beyond the file)
import json
from collections import Counter
from decimal import Decimal
from pathlib import Path

from pydantic import ValidationError

from billsum.models import Payment, Summary


def load_payments(path: Path) -> tuple[list[Payment], list[str]]:
    """Return the valid payments, and one message for each row that failed validation."""
    rows = json.loads(path.read_text())
    payments, problems = [], []
    for number, row in enumerate(rows, start=1):
        try:
            payments.append(Payment.model_validate(row))
        except ValidationError as e:
            fields = sorted({str(err["loc"][0]) if err["loc"] else "row" for err in e.errors()})
            problems.append(f"row {number}: bad {', '.join(fields)}")
    return payments, problems


def summarize(payments: list[Payment], invalid: int = 0) -> Summary:
    settled = [p for p in payments if p.status == "settled"]
    by_biller: dict[str, Decimal] = {}
    for p in settled:
        by_biller[p.biller] = by_biller.get(p.biller, Decimal("0")) + p.amount
    largest = max(payments, key=lambda p: p.amount, default=None)
    return Summary(
        valid=len(payments),
        invalid=invalid,
        settled_total=sum((p.amount for p in settled), Decimal("0.00")),
        by_status=dict(sorted(Counter(p.status for p in payments).items())),
        by_biller=dict(sorted(by_biller.items(), key=lambda kv: kv[1], reverse=True)),
        largest=largest.payment_id if largest else None,
    )
