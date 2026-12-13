# w01/project_brief.py
# The six lines of the course project, and a check that each line can become a test.

BRIEF = {
    "user": "A signed-in customer of Acme BillPay (made up), with fake bills",
    "allowed action": "Answer a policy question with a cited source, look up own bills, "
                      "prepare one payment that runs only after the user approves it",
    "manual baseline": "A support agent opens the bill and the policy page by hand: "
                       "record minutes per ticket and correct answers out of 20",
    "cost limit": "$0.01 per turn at example prices",
    "error to avoid": "A payment that runs without approval: 0 allowed",
    "stop condition": "Hand off to a person when no source supports the answer, "
                      "on a dispute, refund or fee waiver, or when the budget is spent",
}

# What makes a line testable: a number where the line is a limit, a person where it says who
RULES = {
    "user": lambda s: "customer" in s or "user" in s,
    "allowed action": lambda s: "approv" in s,
    "manual baseline": lambda s: any(c.isdigit() for c in s),
    "cost limit": lambda s: "$" in s and any(c.isdigit() for c in s),
    "error to avoid": lambda s: "0" in s,
    "stop condition": lambda s: "person" in s,
}

missing = [k for k in RULES if not BRIEF.get(k, "").strip()]
weak = [k for k in RULES if k not in missing and not RULES[k](BRIEF[k])]
for k in RULES:
    mark = "MISSING" if k in missing else "WEAK" if k in weak else "ok"
    print(f"{k:16} {mark:8} {BRIEF.get(k, '')[:60]}")
print("brief complete: every line can become a test" if not (missing or weak)
      else f"fix {len(missing) + len(weak)} line(s) before you write code")
