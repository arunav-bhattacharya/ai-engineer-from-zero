# w09/confirm_mcp.py: an MCP tool that asks the user to confirm before it acts (MCP 2026-07-28).
# The server returns "input required", the host shows the question, then retries the call.
# This API is new, so check the current SDK docs. Run: uv run python w09/confirm_mcp.py yes   (or no)
import asyncio
import sys
from typing import Annotated

from pydantic import BaseModel

from mcp import Client
from mcp.server import MCPServer
from mcp.server.mcpserver import AcceptedElicitation, Elicit, ElicitationResult, Resolve
import mcp.types as types

mcp = MCPServer("billpay-confirm")


class Confirm(BaseModel):
    approve: bool


def ask_user(bill_id: str, amount_usd: float, pay_date: str):
    # Built by code from the real arguments, so the user sees exactly what will run.
    return Elicit(f"Pay ${amount_usd:.2f} for {bill_id} on {pay_date}?", Confirm)


@mcp.tool()
def schedule_payment(bill_id: str, amount_usd: float, pay_date: str,
                     answer: Annotated[ElicitationResult[Confirm], Resolve(ask_user)]) -> str:
    """Schedule one payment. The user is asked to confirm first."""
    if isinstance(answer, AcceptedElicitation) and answer.data.approve:
        return f"Scheduled (fake): {bill_id}, ${amount_usd:.2f}, {pay_date}."
    return "Not scheduled: the user did not confirm."


async def self_test(reply):
    async def on_question(context, params):   # in a real host, a dialog shows this to the user
        print("host shows:", params.message, "| user says:", reply)
        return types.ElicitResult(action="accept", content={"approve": reply == "yes"})

    async with Client(mcp, elicitation_callback=on_question) as client:   # in-process, for testing
        result = await client.call_tool("schedule_payment",
                                        {"bill_id": "BILL-1001", "amount_usd": 84.2, "pay_date": "2026-12-31"})
        print("tool result:", result.content[0].text)


if __name__ == "__main__":
    if len(sys.argv) > 1:
        asyncio.run(self_test(sys.argv[1]))   # uv run python w09/confirm_mcp.py yes   (or no)
    else:
        mcp.run()
