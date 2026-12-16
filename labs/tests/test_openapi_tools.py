# tests/test_openapi_tools.py
"""Tools from the OpenAPI file of w08: what can become a tool, what the model sees, and how code finds each function. No model."""
import copy
import json
import pathlib
import sys

import pytest

sys.path.append(str(pathlib.Path(__file__).parents[1] / "w08"))   # last, because w08/memory.py must not hide the package memory
import load_handlers  # noqa: E402
import openapi_agent  # noqa: E402
import openapi_tools as ot  # noqa: E402
from openapi_choice import EIGHT, QUESTIONS  # noqa: E402
from tool_notes import NOTES  # noqa: E402

OPS = {op["operationId"]: op for op in ot.load()}
# The reviewed list. A new operation in the file changes it, and then this test fails until a person reads the operation.
REVIEWED = {"listBills", "getBill", "listPayments", "getPayment", "getReceipt", "createPayment", "cancelPayment", "getAutopay",
            "setAutopay", "listAutopayRuns", "listPayees", "searchDirectory", "listReminders", "createReminder",
            "listBankAccounts", "getUser"}


def test_only_the_reviewed_operations_become_tools():
    assert {t["name"] for t in ot.safe_tools(ot.load())} == REVIEWED


@pytest.mark.parametrize("name, reason", [
    ("refundPayment", "not for a customer"), ("getHealth", "not for a customer"), ("payBillV0", "deprecated"),
    ("getBillPdf", "reply is not JSON"), ("getAccountNumber", "holds a secret"), ("setPassword", "holds a secret"),
    ("deleteUser", "write, not on the list")])
def test_each_rule_rejects_its_operation(name, reason):
    assert ot.why_not(OPS[name]) == reason


def test_an_operation_with_no_login_rule_is_rejected():
    op = {k: v for k, v in OPS["getBill"].items() if k != "security"}
    assert ot.why_not(op) == "not for a customer"


def test_a_secret_deep_in_the_reply_is_found():
    op = copy.deepcopy(OPS["listBankAccounts"])
    op["responses"]["200"]["content"]["application/json"]["schema"]["items"]["properties"]["accountNumber"] = {"type": "string"}
    assert ot.why_not(op) == "holds a secret"


def test_the_model_sees_no_user_and_no_header():
    for tool in ot.safe_tools(ot.load()):
        assert "userId" not in tool["input_schema"]["properties"]
    assert set(ot.to_tool(OPS["createPayment"])["input_schema"]["properties"]) == {"billId", "amountUsd", "payDate"}


def test_path_query_and_body_go_into_one_schema():
    schema = ot.to_tool(OPS["updateBill"])["input_schema"]
    assert schema["required"] == ["billId", "amountUsd"] and "$ref" not in json.dumps(schema)


def test_parameters_of_the_path_belong_to_each_operation():
    shared = {"name": "billId", "in": "path", "required": True, "schema": {"type": "string"}}
    op, = ot.operations({"paths": {"/x/{billId}": {"parameters": [shared], "get": {"operationId": "x", "summary": "X"}}}})
    assert ot.to_tool(op)["input_schema"]["required"] == ["billId"]


def test_each_tool_has_a_function_and_a_note():
    assert set(load_handlers.registry(ot.load())) == REVIEWED == set(NOTES)


@pytest.mark.parametrize("tag, name", [("os", "system"), ("..billpay_db", "main"), ("bills", "_mine"), ("bills", "getNothing"),
                                       ("payments", "getBill")])
def test_the_file_cannot_choose_other_code(tag, name):
    with pytest.raises(LookupError):
        load_handlers.find_handler(tag, name)


def test_a_missing_function_stops_the_program_at_the_start():
    with pytest.raises(LookupError, match="get_bill_history"):
        load_handlers.registry([{**OPS["getBill"], "operationId": "getBillHistory"}])


def test_a_write_waits_for_a_person_and_a_repeat_does_not_pay_twice():
    args = {"billId": "BILL-1002", "amountUsd": 41.75, "payDate": "2027-01-03"}
    assert openapi_agent.run_tool("createPayment", args, approve=lambda *a: False)[1]
    first, second = (json.loads(openapi_agent.run_tool("createPayment", args, approve=lambda *a: True)[0]) for _ in range(2))
    assert first["paymentId"] == second["paymentId"]


def test_bad_calls_come_back_as_errors():
    for name, args in (("refundPayment", {"paymentId": "PAY-0042"}), ("getBill", {}), ("getBill", {"billId": "BILL-2001"}),
                       ("listBills", {"userId": "u-200"})):
        assert openapi_agent.run_tool(name, args)[1]


def test_each_question_has_its_tool_in_the_small_set():
    assert {want for _, want in QUESTIONS} == set(EIGHT) <= REVIEWED
