# w09/mcp_check.py: start w09/billpay_mcp.py over stdio, the way a host does, and try it out.
# Run: uv run python w08/billpay_db.py && uv run python w09/mcp_check.py
import asyncio
import sys
from datetime import date
from pathlib import Path

from mcp import Client, StdioServerParameters

SERVER = str(Path(__file__).resolve().parent / "billpay_mcp.py")   # absolute, as a host needs


async def main():
    params = StdioServerParameters(command=sys.executable, args=[SERVER], env={"BILLPAY_USER": "u-100"})
    async with Client(params) as client:
        for t in (await client.list_tools()).tools:
            print("tool:", t.name, "| read only:", bool(t.annotations and t.annotations.read_only_hint))
        bills = await client.call_tool("billpay_find_bills", {"payee": "power"})
        print("find:", bills.content[0].text[:90])
        # BILL-2001 belongs to another user, so this must come back as a tool error.
        bad = await client.call_tool("billpay_schedule_payment",
                                     {"bill_id": "BILL-2001", "amount_usd": 55.0, "pay_date": str(date.today())})
        print("error?", bad.is_error, "|", bad.content[0].text)
        policy = await client.read_resource("billpay://policy/late-fees")
        print("resource:", policy.contents[0].text)


asyncio.run(main())
