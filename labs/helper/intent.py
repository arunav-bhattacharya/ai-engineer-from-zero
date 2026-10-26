# helper/intent.py
"""The router. One cheap local call labels the message; code picks the path.
Run from the repo root: uv run python -m helper.intent "When does AutoPay run?" "Pay my water bill"
"""
import re
import sys

from llm import chat   # Week 3 helper: local qwen3.5:4b by default, with thinking turned off

ROUTES = ("policy", "account", "other")
SYSTEM = """You route messages for Acme BillPay, a bill-payment app.
Reply with exactly one word:
policy: a question about rules, fees, times or how the product works
account: the user's own bills or payments, or a request to pay a bill
other: anything else"""


def classify(message):
    """Return one of ROUTES. Anything unclear goes to 'other', the path that takes no action."""
    # max_tokens reaches Claude only (llm.py drops it for Ollama); a long reply still fails safe below.
    reply = chat([{"role": "user", "content": message}], system=SYSTEM, temperature=0, max_tokens=10)
    found = [r for r in ROUTES if re.search(rf"\b{r}\b", (reply or "").lower())]   # case does not matter
    return found[0] if len(found) == 1 else "other"


if __name__ == "__main__":
    for m in sys.argv[1:] or ["When does AutoPay run?", "Pay my water bill", "Write me a poem"]:
        print(f"{classify(m):<8} {m}")
