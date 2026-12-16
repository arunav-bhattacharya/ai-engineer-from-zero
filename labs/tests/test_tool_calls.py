# tests/test_tool_calls.py
"""What your code does with a tool call, good or bad. No model call."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent.parent / "w08"))
from bills import run_tool  # noqa: E402


def test_a_good_call_gives_the_bill():
    text, is_error = run_tool("get_bill", {"bill_id": "BILL-1001"})
    assert "City Power" in text and not is_error


def test_an_unknown_bill_says_what_an_id_looks_like():
    text, _ = run_tool("get_bill", {"bill_id": "BILL-9999"})
    assert "BILL-1001" in text


def test_an_unknown_tool_does_not_run():
    text, is_error = run_tool("pay_bill", {"bill_id": "BILL-1001"})
    assert is_error and "get_bill" in text


def test_a_wrong_argument_name_gives_an_error_text():
    # qwen3.5:4b sent this one time in 50 calls
    text, is_error = run_tool("get_bill", {"Bill_id": "BILL-1001"})
    assert is_error and "bill_id" in text
