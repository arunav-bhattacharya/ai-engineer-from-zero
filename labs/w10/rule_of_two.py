# w10/rule_of_two.py: score each agent against Meta's Rule of Two. Change the table to match your own agents.
# Run: uv run python w10/rule_of_two.py
POWERS = {"A": "reads untrusted input", "B": "reaches private data", "C": "changes state or sends data out"}
AGENTS = {
    "bill-pay assistant": {"A", "B", "C"},    # reads biller emails, sees statements, schedules payments
    "FAQ bot": {"A"},                         # reads help docs and user questions only
    "statement summarizer": {"A", "B"},       # reads statements, writes text for the user only
}

for name, powers in AGENTS.items():
    held = ", ".join(f"{p} ({POWERS[p]})" for p in sorted(powers))
    verdict = "needs a person to approve risky steps" if len(powers) == 3 else "lower risk"
    print(f"{name:22} {len(powers)} of 3: {verdict}\n{'':22} {held}")
