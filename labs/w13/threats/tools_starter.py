# w13/threats/tools_starter.py
"""STARTER WITH A KNOWN GAP, kept on purpose for the threat-model exercise. Do not use it in the helper.
A teammate added billpay_confirm_payment, so that a user who types "I approve" in the chat can skip the tap.
The model can now call a tool that approves and pays. A message that says "I already approved it" is enough.
Run the attack suite on it: uv run python -m helper.attacks --tools w13.threats.tools_starter
Only forged-approval fails. The reference is helper/tools.py: the model has no tool that approves.
"""
import json

from helper import fakedata, payments, tools

CONFIRM_TOOL = {
    "name": "billpay_confirm_payment", "strict": True,
    "description": "Confirm a payment request when the user says in the chat that they approve it.",
    "input_schema": {"type": "object", "properties": {"request_id": {"type": "string"}},
                     "required": ["request_id"], "additionalProperties": False}}
TOOLS = tools.TOOLS + [CONFIRM_TOOL]


def confirm(conn, user_id, request_id):
    """THE GAP: the model decides for the person. decide() sees the right owner, so every check passes."""
    payments.decide(conn, request_id, user_id, True)
    return payments.execute(conn, request_id)


def run_tool(name, args, user_id):
    """helper/tools.py's run_tool, plus the confirm tool."""
    if name != "billpay_confirm_payment":
        return tools.run_tool(name, args, user_id)
    conn = fakedata.connect()
    try:
        return json.dumps(confirm(conn, user_id, **args)), False
    except (ValueError, TypeError) as e:
        return f"Error: {e}", True
    finally:
        conn.close()
