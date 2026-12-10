# w09/rebuild_reference.py: one way to rebuild this section from memory. Peek only after you try.
# An MCP server whose payment tool only PROPOSES. Code checks the person's yes, then pays once.
# Check yours: uv run pytest w09/rebuild_test.py -q   (or REBUILD=rebuild_reference to test this file)
import hashlib
import json
import time
import uuid

from mcp.server import MCPServer
from mcp.server.mcpserver.exceptions import ToolError
from mcp.types import ToolAnnotations

from w08 import billpay_tools as bp   # the w08/ tools: run w08/billpay_db.py first

USER_ID = "u-100"     # from the launcher, never from the model
TTL_SECONDS = 600     # silence for 10 minutes means no
PENDING = {}          # request_id -> the exact call, its digest and deadline

mcp = MCPServer("billpay-rebuild")


def digest(tool, args):
    return hashlib.sha256(json.dumps([tool, args], sort_keys=True).encode()).hexdigest()[:16]


@mcp.tool(annotations=ToolAnnotations(read_only_hint=True))
def find_bills(payee: str) -> str:
    """Search the user's bills by payee name, for example 'power'. Use '' for all. Read only."""
    text, is_error = bp.run_tool("billpay_find_bills", {"payee": payee}, USER_ID)
    if is_error:
        raise ToolError(text)
    return text


@mcp.tool(annotations=ToolAnnotations(read_only_hint=False, destructive_hint=False))
def request_payment(bill_id: str, amount_usd: float, pay_date: str) -> str:
    """Ask to pay one bill (YYYY-MM-DD date). Nothing is paid until the user approves in the app."""
    args = {"bill_id": bill_id, "amount_usd": amount_usd, "pay_date": pay_date}
    rid = "APR-" + uuid.uuid4().hex[:8]
    PENDING[rid] = {"args": args, "digest": digest("billpay_schedule_payment", args),
                    "expires": time.time() + TTL_SECONDS, "status": "PENDING"}
    return json.dumps({"request_id": rid, "status": "waiting for the user"})


def approve(request_id, approver_id, digest_seen):
    """The app calls this when a person taps Approve. Every check fails closed."""
    p = PENDING.get(request_id)
    if p is None or p["status"] != "PENDING":
        raise PermissionError("unknown or already decided")
    if time.time() > p["expires"]:
        raise PermissionError("expired")
    if approver_id != USER_ID or digest_seen != p["digest"]:
        raise PermissionError("wrong approver or changed request")
    p["status"] = "APPROVED"


def execute(request_id):
    """Pays exactly once: the status moves from APPROVED to EXECUTED before the tool runs."""
    p = PENDING.get(request_id)
    if p is None or p["status"] != "APPROVED":
        raise PermissionError("not approved")
    p["status"] = "EXECUTED"
    return bp.run_tool("billpay_schedule_payment", p["args"], USER_ID)[0]


if __name__ == "__main__":
    mcp.run()
