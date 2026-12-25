# w09/schema_peek.py: print the schema the SDK builds from each tool's name, docstring and type hints.
# Run: uv run python w09/schema_peek.py
import asyncio
import json

from mcp import Client

from billpay_mcp import mcp   # the server object, loaded in this process


async def main():
    async with Client(mcp) as client:   # in-process: no subprocess, same messages
        for t in (await client.list_tools()).tools:
            print(t.name, json.dumps(t.input_schema["properties"]))
            print("   ", t.description.splitlines()[0])


asyncio.run(main())
