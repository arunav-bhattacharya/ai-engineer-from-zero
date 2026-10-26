# w09/mcp_peek.py: talk to an MCP server by hand, with raw JSON-RPC lines over stdio.
# No SDK on this side, so you can see exactly what a host sends and gets back.
# Run: uv run python w09/mcp_peek.py            (or add a version: ... w09/mcp_peek.py 2025-11-25)
import json
import subprocess
import sys
from pathlib import Path

SERVER = [sys.executable, str(Path(__file__).parent / "late_fee_server.py")]   # absolute path, like a host
VERSION = sys.argv[1] if len(sys.argv) > 1 else "2026-07-28"
# Stateless protocol: every request carries its own version and capabilities. No handshake.
META = {"io.modelcontextprotocol/protocolVersion": VERSION,
        "io.modelcontextprotocol/clientCapabilities": {}}

server = subprocess.Popen(SERVER, stdin=subprocess.PIPE, stdout=subprocess.PIPE, text=True)


def rpc(req_id, method, params=None):
    request = {"jsonrpc": "2.0", "id": req_id, "method": method, "params": {**(params or {}), "_meta": META}}
    server.stdin.write(json.dumps(request) + "\n")   # one JSON message per line
    server.stdin.flush()
    reply = json.loads(server.stdout.readline())
    print(f"--> {method}\n<-- {json.dumps(reply.get('result', reply.get('error')))[:300]}\n")
    return reply


rpc(1, "server/discover")                    # what versions and features does this server have?
tools = rpc(2, "tools/list")                 # names, descriptions and JSON Schemas
rpc(3, "tools/call", {"name": "late_fee", "arguments": {"days_late": 5}})
rpc(4, "tools/call", {"name": "late_fee", "arguments": {"days_late": "five"}})   # a bad argument
server.stdin.close()
server.wait()
if "result" in tools:
    print("tools the model would see:", [t["name"] for t in tools["result"]["tools"]], file=sys.stderr)
