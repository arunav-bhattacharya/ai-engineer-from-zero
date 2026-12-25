# w08/sentence_check.py: one more check in code. Each company, amount and date in the sentence for the customer must come
# from the tool results. It runs after the checks of the contract, on the 40 answers of w08/verifier_grid.py. (no model)
# Run: uv run python w08/sentence_check.py
import json
import re

from agent_loop import BILLS
from verifier_grid import ITEMS, evidence, rules


def wrong_facts(summary, ev):
    """The companies, amounts and dates in the sentence that no tool result holds."""
    bills = [v for v in ev.values() if "payee" in v]
    due = [b["amount_due_usd"] for b in bills]
    amounts = {f"{x:.2f}" for x in [*due, sum(due)]}
    payees, dates = {b["payee"] for b in bills}, {b["due_date"] for b in bills}
    wrong = [b["payee"] for b in BILLS.values() if b["payee"] in summary and b["payee"] not in payees]
    wrong += [m for m in re.findall(r"\$(\d+(?:\.\d\d)?)", summary) if f"{float(m):.2f}" not in amounts]
    return wrong + [d for d in re.findall(r"\d{4}-\d\d-\d\d", summary) if d not in dates]


if __name__ == "__main__":
    passed = [(label, json.loads(text)["summary"], evidence(case)) for label, case, text in ITEMS if rules(case, text)]
    for kind in ("good", "bad"):
        group = [(s, wrong_facts(s, ev)) for label, s, ev in passed if label.startswith(kind)]
        print(f"{kind}: {len(group)} passed the first check, the sentence check stops {sum(bool(w) for _, w in group)}")
        for s, w in group:
            if w:
                print("  ", w, "|", s)
