# w04/golden_check.py
# Run every golden case a few times and report the pass rate.
# It exits with code 1 when the rate is too low, so a CI job can block the merge.
import json
import re
import sys
from w04.summarize import summarize
from prompts import ticket_summary as prompt

RUNS = 3          # outputs vary between runs, so one run proves little
MIN_PASS = 0.9    # share of runs that must pass (example threshold)

GOLDEN = [  # (ticket, expected amount, expected reference)
    ("Paid $142.50 for electric on Monday, ref BP-20931, biller never got it.", "142.50", "bp-20931"),
    ("Autopay paid my water bill of $58.00 two times.", "58.00", "unknown"),
    ("I cannot log in to the app at all.", "unknown", "unknown"),
    ("Ref BP-77120: my phone payment has said processing for a week.", "unknown", "bp-77120"),
]


def norm(value):
    text = str(value).replace("$", "").strip().lower()
    try:
        return f"{float(text):.2f}"  # 58, 58.0 and "$58.00" are the same amount
    except ValueError:
        return text


def check(reply, amount, ref):
    """Return "" when the reply passes, or a short reason when it fails."""
    text = re.sub(r"<think>.*?</think>", "", reply or "", flags=re.S)
    match = re.search(r"\{.*\}", text, re.S)
    if not match:
        return "no JSON"
    try:
        data = json.loads(match.group(0))
    except json.JSONDecodeError:
        return "bad JSON"
    if set(data) != {"issue", "amount", "reference"}:
        return f"wrong keys {sorted(data)}"
    if norm(data["amount"]) != amount:
        return f"amount {data['amount']!r}"
    if norm(data["reference"]) != ref:
        return f"reference {data['reference']!r}"
    return ""


def main():
    passed = total = 0
    for ticket, amount, ref in GOLDEN:
        for _ in range(RUNS):
            problem = check(summarize(ticket), amount, ref)
            total += 1
            passed += not problem
            if problem:
                print(f"FAIL {problem:26} {ticket[:50]}")
    rate = passed / total
    print(f"{prompt.NAME} v{prompt.VERSION} ({prompt.fingerprint()}): {passed}/{total} runs passed ({rate:.0%})")
    sys.exit(0 if rate >= MIN_PASS else 1)


if __name__ == "__main__":
    main()
