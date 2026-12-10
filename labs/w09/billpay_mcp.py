# w09/billpay_mcp.py: the bill-pay tools from w08/, served over MCP with the Python SDK v2.
# Run w08/billpay_db.py first (fake data only). Test: uv run python w09/mcp_check.py
import logging
import os

from mcp.server import MCPServer
from mcp.server.mcpserver.exceptions import ToolError
from mcp.types import ToolAnnotations

from w08 import billpay_tools as bp   # the w08/ tools, unchanged; DB_PATH is already absolute

USER_ID = os.environ.get("BILLPAY_USER", "u-100")    # set by whoever launches the server, never by the model
logging.basicConfig(level=logging.INFO)              # logging writes to stderr; stdout carries the protocol
log = logging.getLogger("billpay")
log.info("billpay server for %s, database %s", USER_ID, bp.DB_PATH)   # stderr, so the host log shows it

mcp = MCPServer("billpay", instructions="Tools for a FAKE bill-payment app. Find a bill before you pay it.")


def call(name, **args):
    text, is_error = bp.run_tool(name, args, USER_ID)
    log.info("%s %s error=%s", name, args, is_error)
    if is_error:
        raise ToolError(text)   # the model sees this message and can fix its next call
    return text


@mcp.tool(annotations=ToolAnnotations(read_only_hint=True))
def billpay_find_bills(payee: str) -> str:
    """Search the user's bills by payee name. Returns up to 5 bills as JSON (bill_id, payee,
    amount due, due date, status). Use it when the user names a company. Use '' for all bills."""
    return call("billpay_find_bills", payee=payee)


@mcp.tool(annotations=ToolAnnotations(read_only_hint=True))
def billpay_get_payment_status(payment_id: str) -> str:
    """Get one payment's status (SCHEDULED, POSTED or FAILED), amount, date and bill.
    Use it when the user asks about a payment ID such as PAY-0042."""
    return call("billpay_get_payment_status", payment_id=payment_id)


@mcp.tool(annotations=ToolAnnotations(destructive_hint=False, idempotent_hint=True))
def billpay_schedule_payment(bill_id: str, amount_usd: float, pay_date: str) -> str:
    """Schedule one payment for one bill. bill_id comes from billpay_find_bills, amount_usd is
    in dollars (84.20) and pay_date is YYYY-MM-DD, today or later. Repeating the same request
    returns the same payment_id and never pays twice."""
    return call("billpay_schedule_payment", bill_id=bill_id, amount_usd=amount_usd, pay_date=pay_date)


@mcp.resource("billpay://policy/late-fees")
def late_fee_policy() -> str:
    """The late-fee policy, for the app to attach when a user asks about fees."""
    return "Payments that post after the due date get a fake $25 late fee. Grace period: 2 days."


@mcp.prompt()
def pay_a_bill(payee: str) -> str:
    """A saved prompt the user can pick: pay one bill in full on its due date."""
    return f"Find my {payee} bill and schedule it in full on its due date. Show me the details first."


if __name__ == "__main__":
    mcp.run()   # no arguments means stdio
