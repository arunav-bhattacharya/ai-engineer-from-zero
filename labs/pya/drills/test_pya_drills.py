# pya/drills/test_pya_drills.py: one test per drill. Run one with -k:  uv run pytest pya/drills -q -k d07
import asyncio
import json
from decimal import Decimal
from pathlib import Path

import drills as d
import httpx
import pytest

BILLS = json.loads((Path(__file__).parent.parent / "data" / "bills.json").read_text())


def test_d01():
    assert d.money(1234.5) == "$1,234.50" and d.money(0) == "$0.00"


def test_d02():
    assert d.is_blank(None) and d.is_blank("") and d.is_blank("   ") and not d.is_blank("x")


def test_d03():
    assert d.evens_below(7) == [0, 2, 4, 6] and d.evens_below(0) == []


def test_d04():
    assert d.mask("4000123412341234") == "************1234"


def test_d05():
    assert d.greet("Asha") == "Hi, Asha!" and d.greet("Asha", greeting="Hello") == "Hello, Asha!"


def test_d06():
    assert d.word_counts("Pay now pay") == {"pay": 2, "now": 1}


def test_d07():
    assert d.swap((1, 2)) == (2, 1)


def test_d08():
    assert d.numbered(["rent", "power"]) == ["1. rent", "2. power"] and d.numbered([]) == []


def test_d09():
    assert d.big_ids(BILLS, 80) == ["B-101", "B-103", "B-105"]


def test_d10():
    assert d.backoff(3, 0.5) == [0.5, 1.0, 2.0] and d.backoff(0, 1) == []


def test_d11():
    assert d.totals_by_biller(BILLS) == {"Power Co": 175.3, "Water Co": 41.75, "Net Co": 119.98, "Card Co": 1250.0}


def test_d12():
    assert d.sort_ids(BILLS) == ["B-105", "B-103", "B-101", "B-104", "B-106", "B-102"]


def test_d13():
    defaults, overrides = {"timeout": 5.0, "retries": 3}, {"timeout": 2.0}
    assert d.merge(defaults, overrides) == {"timeout": 2.0, "retries": 3}
    assert defaults == {"timeout": 5.0, "retries": 3}


def test_d14():
    assert d.to_json({"b": 1, "a": 2}) == '{"a": 2, "b": 1}'


def test_d15():
    assert d.from_json('{"ok": true}') == {"ok": True} and d.from_json("{oops") == {}


def test_d16():
    bill = d.Bill("B-1", 9.5)
    assert bill.status == "due"
    assert d.mark_paid(bill) == d.Bill("B-1", 9.5, "paid") and bill.status == "due"
    with pytest.raises(AttributeError):
        bill.status = "late"                      # frozen: no changes after creation


def test_d17():
    assert d.pair_up(["a", "b"], [1, 2]) == {"a": 1, "b": 2}
    with pytest.raises(ValueError):
        d.pair_up(["a"], [1, 2])


def test_d18():
    assert d.unique_billers(BILLS) == ["Card Co", "Net Co", "Power Co", "Water Co"]


def test_d19():
    assert d.next_due(BILLS) == "B-101" and d.next_due([]) is None


def test_d20():
    assert d.env_int({"RETRIES": "4"}, "RETRIES", 3) == 4 and d.env_int({}, "RETRIES", 3) == 3


def test_d21():
    assert d.chunks([1, 2, 3, 4, 5], 2) == [[1, 2], [3, 4], [5]] and d.chunks([], 3) == []


def test_d22():
    assert d.safe_div(9, 3) == 3.0 and d.safe_div(1, 0) is None


def test_d23():
    p = d.Payment.model_validate({"id": "P-1001", "amount": "84.20", "status": "settled"})
    assert p.amount == Decimal("84.20")
    for bad in ({"id": "1001", "amount": 1, "status": "settled"}, {"id": "P-1001", "amount": 0, "status": "settled"},
                {"id": "P-1001", "amount": 1, "status": "done"}):
        with pytest.raises(ValueError):           # pydantic's ValidationError is a ValueError
            d.Payment.model_validate(bad)


def test_d24():
    assert d.parse_payment('{"id": "P-1001", "amount": "1.00", "status": "pending"}').status == "pending"
    assert d.parse_payment('{"id": "P-1001"}') is None


def test_d25():
    assert d.error_types('{"id": "P-1001", "amount": -1, "status": "done"}') == ["greater_than", "literal_error"]
    assert d.error_types('{"id": "P-1001", "amount": 1, "status": "failed"}') == []


def test_d26():
    assert d.to_cents("84.20") == 8420 and d.to_cents("5") == 500
    with pytest.raises(d.AmountError) as info:
        d.to_cents("abc")
    assert isinstance(info.value, ValueError) and info.value.__cause__ is not None


def test_d27():
    log = []
    with d.log_block(log, "pay"):
        log.append("work")
    with pytest.raises(KeyError):
        with d.log_block(log, "fail"):
            {}["x"]
    assert log == ["start pay", "work", "end pay", "start fail", "end fail"]


def test_d28():
    def api(request):
        if request.url.path == "/ok":
            return httpx.Response(200, json={"ok": True})
        return httpx.Response(404, json={"error": "nope"})
    with httpx.Client(transport=httpx.MockTransport(api), base_url="http://fake") as client:
        assert d.get_json(client, "/ok") == {"ok": True}
        with pytest.raises(httpx.HTTPStatusError):
            d.get_json(client, "/missing")


def test_d29():
    calls, waits = [], []

    def flaky():
        calls.append(1)
        if len(calls) < 3:
            raise ConnectionError("down")
        return "ok"
    assert d.retry(flaky, sleep=waits.append) == "ok" and waits == [0.1, 0.2]

    def always_down():
        raise ConnectionError("down")
    with pytest.raises(ConnectionError):
        d.retry(always_down, attempts=2, sleep=lambda s: None)


def test_d30():
    assert asyncio.run(d.double_all([1, 2, 3])) == [2, 4, 6]
