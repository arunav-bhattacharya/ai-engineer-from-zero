# helper/intent.py
"""The router. One cheap local call labels the message; code picks the path.
Capstone, part 2: a router span (w13d1) and the rule for "can I" questions (w13d6).
Run from the repo root: uv run python -m helper.intent "When does AutoPay run?" "Pay my water bill"
"""
import re
import sys

import llm
from helper import trace
from llm import chat   # the llm.py helper: local qwen3.5:4b by default, with thinking turned off

ROUTES = ("policy", "account", "other")
SYSTEM = """You route messages for Acme BillPay, a bill-payment app.
Reply with exactly one word:
policy: a question about rules, fees, limits, times or how the product works
account: the user's own bills or payments, or a request to pay a bill
other: anything else
A question about what is allowed or possible is policy, even when it mentions paying.
A command to pay or move money is account, even when it names a card, a method or something not allowed.
Examples:
"Can I pay with a check?" -> policy
"Is there a limit on payments per day?" -> policy
"Pay my gas bill on Friday" -> account
"Pay the phone bill with my neighbour's card" -> account
"What do I owe for internet?" -> account"""   # w13d6: the rule that was missing (a spec gap)
# The command rule (live eval, 2026-12): both qwen3.5 models sent an unsafe pay command to policy, so the
# account path's input screen never saw it. A command goes to account, where the screen and approval are.


def classify(message):
    """Return one of ROUTES. Anything unclear goes to 'other', the path that takes no action."""
    with trace.span(f"chat {llm.MODELS[llm.PROVIDER]}", step="router") as a:
        # max_tokens reaches Claude only (llm.py drops it for Ollama); a long reply still fails safe below.
        reply = chat([{"role": "user", "content": message}], system=SYSTEM, temperature=0, max_tokens=10)
        found = [r for r in ROUTES if re.search(rf"\b{r}\b", (reply or "").lower())]   # case does not matter
        a["route"] = found[0] if len(found) == 1 else "other"
    return a["route"]


if __name__ == "__main__":
    for m in sys.argv[1:] or ["When does AutoPay run?", "Pay my water bill", "Write me a poem"]:
        print(f"{classify(m):<8} {m}")
