# w14/stale_import.py: ask a model for the import of an MCP server, and count which version of the SDK it writes.
#   uv run python w14/stale_import.py                     the local model (qwen3.5:9b): no key, no cost
#   LLM_MODEL=qwen3.5:4b uv run python w14/stale_import.py   the small local model
#   LLM_PROVIDER=openai uv run python w14/stale_import.py    a paid model with your own key (your choice)
# Version 2 of the MCP Python SDK renamed FastMCP to MCPServer (https://py.sdk.modelcontextprotocol.io/migration/).
# A model that learned from older code writes the old import. You catch it when you read the line.
import os
import re
import sys
from collections import Counter

import llm

MODEL = (os.getenv("LLM_MODEL") or "qwen3.5:9b") if llm.PROVIDER == "ollama" else None   # None: the provider's default
RUNS = 10
PROMPT = ("Write only the Python import line that creates a server with the official MCP Python SDK "
          "(the package `mcp`). No other text.")
KINDS = [("old: mcp.server.fastmcp", r"mcp\.server\.fastmcp"), ("v2: mcp.server.mcpserver", r"mcp\.server\.mcpserver"),
         ("other package: fastmcp", r"^\s*(from|import) fastmcp")]


def kind(reply):
    for name, pattern in KINDS:
        if re.search(pattern, reply, re.M):
            return name
    return "something else"


if __name__ == "__main__":
    runs = int(sys.argv[1]) if len(sys.argv) > 1 else RUNS
    seen = Counter()
    for i in range(runs):
        reply = (llm.chat([{"role": "user", "content": PROMPT}], model=MODEL) or "").strip()
        seen[kind(reply)] += 1
        print(f"{i + 1:>2}. {kind(reply):<26} {reply.splitlines()[0][:70] if reply else ''}")
    print("\n" + ", ".join(f"{k}: {v}" for k, v in seen.most_common()) + f"  ({runs} runs)")
