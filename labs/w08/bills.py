# w08/bills.py: fake bill data and one tool function. No model code in this file.
import json

# Fake data. The model never sees this dict, only what get_bill returns.
BILLS = {
    "BILL-1001": {"payee": "City Power", "amount_due_usd": 84.20, "due_date": "2026-12-28", "status": "UNPAID"},
    "BILL-1002": {"payee": "Metro Water", "amount_due_usd": 41.75, "due_date": "2027-01-03", "status": "UNPAID"},
}


def get_bill(bill_id: str) -> str:
    """Run the tool. Returns JSON text for the model to read."""
    bill = BILLS.get(bill_id)
    if bill is None:
        return f"No bill '{bill_id}'. Bill IDs look like BILL-1001."
    return json.dumps({"bill_id": bill_id, **bill})


TOOLS = {"get_bill": get_bill}   # the names that a model can ask for. Nothing else can run.


def run_tool(name, args):
    """Run one call that a model asked for. Returns (text, is_error). The text goes back to the model."""
    if name not in TOOLS:
        return f"ERROR: the tool did not run. No tool '{name}'. The tools are: {', '.join(TOOLS)}.", True
    try:
        return TOOLS[name](**args), False
    except TypeError:   # a wrong name of an argument, or a missing one
        return (f"ERROR: the tool did not run. Wrong arguments {json.dumps(args)}. "
                f"Call {name} again with the argument {', '.join(PARAMETERS['required'])}."), True


# One description shared by all three providers. Each provider file wraps it in its own shape.
NAME = "get_bill"
DESCRIPTION = ("Look up one bill by its ID. Returns the payee, amount due, due date and status as JSON. "
               "Use it when the user asks about a specific bill, such as BILL-1001. "
               "It only reads data and never pays anything.")
PARAMETERS = {
    "type": "object",
    "properties": {"bill_id": {"type": "string", "description": "Bill ID, for example BILL-1001"}},
    "required": ["bill_id"],
    "additionalProperties": False,
}
SYSTEM = ("You answer questions about bills. Take each number from a tool result. "
          "If you have no result, say that you could not look up the bill.")
QUESTION = "How much is bill BILL-1001 and when is it due?"   # each tool_*.py file takes another one as an argument
