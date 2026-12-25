# tests/test_summary.py: validation and summary rules, with small files made in tmp_path
import json
from decimal import Decimal

from billsum.models import Payment
from billsum.summary import load_payments, summarize


def pay(pid, biller, amount, status="settled"):
    return Payment(payment_id=pid, account="ACC-1", biller=biller, amount=Decimal(amount), status=status)


def test_load_keeps_good_rows_and_reports_bad_ones(tmp_path):
    rows = [
        {"payment_id": "P-0001", "account": "A", "biller": "Power Co", "amount": "10.00", "status": "settled"},
        {"payment_id": "P-0002", "account": "A", "biller": "Power Co", "amount": "-1", "status": "settled"},
        {"payment_id": "x", "account": "", "biller": "Net Co", "amount": "5", "status": "done"},
    ]
    path = tmp_path / "payments.json"
    path.write_text(json.dumps(rows))
    payments, problems = load_payments(path)
    assert [p.payment_id for p in payments] == ["P-0001"]
    assert problems == ["row 2: bad amount", "row 3: bad account, payment_id, status"]


def test_summary_counts_only_settled_money():
    payments = [pay("P-0001", "Power Co", "10.50"), pay("P-0002", "Card Co", "99.00", "pending"),
                pay("P-0003", "Power Co", "4.50"), pay("P-0004", "Net Co", "20.00", "failed")]
    s = summarize(payments, invalid=2)
    assert s.settled_total == Decimal("15.00")
    assert s.by_biller == {"Power Co": Decimal("15.00")}
    assert s.by_status == {"failed": 1, "pending": 1, "settled": 2}
    assert (s.valid, s.invalid, s.largest) == (4, 2, "P-0002")


def test_summary_of_nothing():
    s = summarize([])
    assert s.valid == 0 and s.settled_total == Decimal("0") and s.largest is None
