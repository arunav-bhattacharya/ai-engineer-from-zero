# w08/good_tools.py: one well-designed read tool, tested with no model at all.
import json

# Fake data for two users. user_id comes from login, never from the model.
BILLS = [
    {"bill_id": "BILL-1001", "user_id": "u-100", "payee": "City Power", "amount_due_usd": 84.20, "due_date": "2026-12-28", "status": "UNPAID"},
    {"bill_id": "BILL-1002", "user_id": "u-100", "payee": "Metro Water", "amount_due_usd": 41.75, "due_date": "2027-01-03", "status": "UNPAID"},
    {"bill_id": "BILL-1003", "user_id": "u-100", "payee": "City Power", "amount_due_usd": 79.10, "due_date": "2026-11-28", "status": "PAID"},
    {"bill_id": "BILL-2001", "user_id": "u-200", "payee": "Metro Water", "amount_due_usd": 55.00, "due_date": "2026-12-30", "status": "UNPAID"},
]

FIND_BILLS = {
    "name": "billpay_find_bills",   # namespaced: service, then action
    "description": (
        "Search the signed-in user's bills by payee name and status. "
        "Use it when the user names a company (for example 'my power bill') instead of a bill ID. "
        "Returns at most `limit` bills, latest due date first, plus a count of further matches. "
        "It only reads data. To pay a bill, use billpay_schedule_payment instead."),
    "strict": True,
    "input_schema": {
        "type": "object",
        "properties": {
            "payee": {"type": "string", "description": "Part of the payee name, for example 'power'. Use '' for all payees."},
            "status": {"type": "string", "enum": ["UNPAID", "PAID", "ANY"],
                       "description": "UNPAID unless the user asks about past bills."},
            "limit": {"type": "integer", "description": "How many bills to return, 1 to 10. Use 5 if unsure."},
        },
        "required": ["payee", "status", "limit"],
        "additionalProperties": False,
    },
}


def find_bills(user_id, payee, status, limit):
    if not 1 <= limit <= 10:   # strict mode checks the shape, not the range, so code checks it
        raise ValueError(f"limit must be 1 to 10, got {limit}. Try 5.")
    rows = [b for b in BILLS if b["user_id"] == user_id and payee.lower() in b["payee"].lower()
            and status in ("ANY", b["status"])]
    if not rows:
        raise ValueError(f"No {status} bills match payee '{payee}'. Try payee '' or status ANY.")
    rows.sort(key=lambda b: b["due_date"], reverse=True)
    keep = ("bill_id", "payee", "amount_due_usd", "due_date", "status")   # no internal fields
    shown = [{k: b[k] for k in keep} for b in rows[:limit]]
    return {"bills": shown, "more_matches": len(rows) - len(shown)}


def run_tool(name, args, user_id):
    """Return (text, is_error). Errors say what went wrong and what to try next."""
    if name != "billpay_find_bills":
        return f"Error: unknown tool '{name}'. Use billpay_find_bills.", True
    allowed = FIND_BILLS["input_schema"]["properties"]
    if set(args) != set(allowed):   # so a call can never choose the user
        return f"Error: send exactly these arguments: {', '.join(allowed)}. Call again.", True
    if args["status"] not in allowed["status"]["enum"]:   # a local model can ignore the enum
        return "Error: status must be UNPAID, PAID or ANY. Call again.", True
    try:
        return json.dumps(find_bills(user_id, **args)), False
    except (ValueError, TypeError) as e:
        return f"Error: {e}", True


if __name__ == "__main__":
    print(run_tool("billpay_find_bills", {"payee": "power", "status": "UNPAID", "limit": 5}, "u-100"))
    print(run_tool("billpay_find_bills", {"payee": "gas", "status": "UNPAID", "limit": 5}, "u-100"))
    print(run_tool("billpay_find_bills", {"payee": "water", "status": "UNPAID", "limit": 50}, "u-100"))
    print(run_tool("billpay_find_bills", {"payee": "water", "status": "ANY", "limit": 5}, "u-200"))
    print(run_tool("billpay_find_bills", {"user_id": "u-200", "payee": "water", "status": "ANY", "limit": 5}, "u-100"))
