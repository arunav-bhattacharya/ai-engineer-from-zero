# tests/test_save_reply.py
from w03.payment_schema import MESSAGE, PaymentRequest
from w03.save_reply import open_db, save


def reply(amount, pay_date):
    return PaymentRequest(intent="pay_bill", amount=amount, pay_date=pay_date, summary="Pay a bill.")


def test_good_bill():
    assert save(open_db(":memory:"), MESSAGE, reply(120.5, "2026-11-20")) == "payments"


def test_no_bill():
    db = open_db(":memory:")
    assert save(db, "What is the capital of Australia?", reply(400.0, "2019-06-23")) == "review"
    assert db.execute("SELECT count(*) FROM payments").fetchone() == (0,)
