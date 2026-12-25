# w09/late_fee_server.py: the smallest useful MCP server. One tool, fake rules, stdio transport.
# Add the SDK once: uv add "mcp[cli]>=2.3,<3"
from mcp.server import MCPServer

FEE_USD = 25.0      # a fake late fee
GRACE_DAYS = 2      # days after the due date before the fee applies

mcp = MCPServer("late-fees")


@mcp.tool()
def late_fee(days_late: int) -> float:
    """Return the late fee in US dollars for a payment that posts this many days after its due date."""
    return FEE_USD if days_late > GRACE_DAYS else 0.0


if __name__ == "__main__":
    mcp.run()   # stdio: the host starts this file and talks to it through stdin and stdout
