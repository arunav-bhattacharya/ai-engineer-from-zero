# w11/check_amount.py
# Read a bill image, then compare the amount with the record of the biller before any money moves.
#   uv run python w11/check_amount.py w11/bill.png
#   MAX_EDGE=100 RUNS=10 uv run python w11/check_amount.py w11/bill.png     a photo that is too small, ten times
import os
import sys
from decimal import Decimal

from w11.read_bill import ask, parse, png_base64

RECORDS = {("CITY POWER CO (FAKE)", "2026-12-20"): Decimal("84.20")}    # what the biller sent; in an app, a table


def decide(data, records=RECORDS):
    """'go on' only if a record has the same biller, date and amount. All other cases go to a person."""
    record = records.get((data.get("biller"), data.get("due_date")))
    if record is None:
        return "ask the customer: no record"
    try:
        same = Decimal(str(data.get("amount_due"))) == record
    except ArithmeticError:                      # null, or not a number
        same = False
    return "go on" if same else "ask the customer: another amount"


if __name__ == "__main__":
    b64, size = png_base64(sys.argv[1] if len(sys.argv) > 1 else "w11/bill.png")
    print("sent at", size)
    for _ in range(int(os.getenv("RUNS", "1"))):
        data = parse(ask(b64)[0])
        print(data, "->", decide(data), flush=True)
