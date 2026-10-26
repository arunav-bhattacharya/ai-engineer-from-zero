# w09/tool_cost.py: how much context do this server's tool definitions take, before any question?
# Run: uv run python w09/tool_cost.py
import asyncio
import json

from mcp import Client

from billpay_mcp import mcp   # same folder


async def main():
    async with Client(mcp) as client:
        tools = [t.model_dump(by_alias=True, exclude_none=True) for t in (await client.list_tools()).tools]
    chars = len(json.dumps(tools))
    print(f"{len(tools)} tools, {chars} characters, about {chars // 4} tokens per request")
    print(f"30 servers like this: about {30 * chars // 4} tokens before the user says a word")


asyncio.run(main())
