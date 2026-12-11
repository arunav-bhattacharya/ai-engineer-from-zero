# w14/agent_fix.py: a tool loop with guards that do not depend on the model.
# Run: uv run python w14/agent_fix.py   (Claude Haiku 5.5; one run costs well under a cent)
# The fixes from the drill: a structured tool error, a step cap, repeated-call detection and a token budget.
import json

import anthropic

MODEL = "claude-haiku-5-5"
MAX_STEPS = 8                # model calls per run
MAX_REPEATS = 3              # the same tool with the same input this many times means a loop
MAX_INPUT_TOKENS = 40_000    # budget for the whole run, checked before each new call
MAX_TOKENS = 4096            # Haiku 5.5 thinks by default, and thinking counts toward max_tokens
SYSTEM = "You help Acme BillPay users with their payments. Use the tools. Be brief."

PAYMENTS = {"PAY-0007": {"payee": "City Power", "amount_usd": 84.50, "status": "SETTLED"}}   # fake data
TOOLS = [
    {"name": "billpay_get_payment_status", "description": "Status of one payment, by an id like PAY-0007.",
     "input_schema": {"type": "object", "properties": {"payment_id": {"type": "string"}},
                      "required": ["payment_id"], "additionalProperties": False}, "strict": True},
    {"name": "billpay_list_payments", "description": "All of this user's payments, newest first.",
     "input_schema": {"type": "object", "properties": {}}},
]


def run_tool(name, args):
    """Return (text, is_error). An error says what went wrong and what to do next."""
    if name == "billpay_list_payments":
        return json.dumps([{"payment_id": k, **v} for k, v in PAYMENTS.items()]), False
    if name == "billpay_get_payment_status":
        payment = PAYMENTS.get(args["payment_id"])
        if payment is None:      # the bug was here: it returned the text "None" and no error flag
            return (f"No payment {args['payment_id']} for this user. "
                    "Call billpay_list_payments to see the real ids."), True
        return json.dumps(payment), False
    return f"Unknown tool {name}.", True


def agent(question):
    client = anthropic.Anthropic()
    messages = [{"role": "user", "content": question}]
    seen, used = {}, 0
    for step in range(1, MAX_STEPS + 1):
        if used > MAX_INPUT_TOKENS:
            return f"Stopped: budget used ({used:,} input tokens). Handing over to a person."
        resp = client.messages.create(model=MODEL, max_tokens=MAX_TOKENS, system=SYSTEM,
                                      tools=TOOLS, messages=messages)
        used += resp.usage.input_tokens
        if resp.stop_reason != "tool_use":       # end_turn, max_tokens, refusal...
            return "".join(b.text for b in resp.content if b.type == "text")
        messages.append({"role": "assistant", "content": resp.content})
        results = []
        for block in resp.content:
            if block.type != "tool_use":
                continue
            call = (block.name, json.dumps(block.input, sort_keys=True))
            seen[call] = seen.get(call, 0) + 1
            if seen[call] >= MAX_REPEATS:
                return f"Stopped: {block.name} called {seen[call]} times with the same input. Handing over."
            text, is_error = run_tool(block.name, block.input)
            print(f"  step {step}: {block.name} {block.input} -> {'ERROR ' if is_error else ''}{text[:50]}")
            results.append({"type": "tool_result", "tool_use_id": block.id,
                            "content": text, "is_error": is_error})
        messages.append({"role": "user", "content": results})
    return f"Stopped after {MAX_STEPS} steps. Handing over to a person."


if __name__ == "__main__":
    print(agent("Did my payment PAY-0042 go through?"))
