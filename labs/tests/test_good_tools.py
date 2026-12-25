# tests/test_good_tools.py
"""The read tool of w08 keeps each user apart, and each error says what to do next. No model."""
import json

from w08.good_tools import FIND_BILLS, run_tool

GOOD = {"payee": "water", "status": "ANY", "limit": 5}


def call(user="u-100", **changes):
    return run_tool("billpay_find_bills", {**GOOD, **changes}, user)


def test_each_user_sees_only_their_bills():
    assert [b["bill_id"] for b in json.loads(call("u-100")[0])["bills"]] == ["BILL-1002"]
    assert [b["bill_id"] for b in json.loads(call("u-200")[0])["bills"]] == ["BILL-2001"]


def test_the_model_cannot_choose_the_user():
    assert "user_id" not in FIND_BILLS["input_schema"]["properties"]
    text, is_error = call(user_id="u-200")
    assert is_error and "BILL" not in text


def test_each_error_says_what_to_do_next():
    for changes, hint in (({"limit": 50}, "Try 5"), ({"status": "unpaid"}, "UNPAID, PAID or ANY"), ({"payee": "gas"}, "Try payee ''")):
        text, is_error = call(**changes)
        assert is_error and hint in text


def test_results_have_no_internal_fields():
    assert "user_id" not in call()[0]
