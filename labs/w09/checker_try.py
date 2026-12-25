# w09/checker_try.py: feed the supervisor's code checker one honest note and two wrong ones.
# Run: uv run python w09/checker_try.py
from supervisor import amounts_match   # same folder

bills = [{"payee": "City Power", "amount_due_usd": 84.20}]
for note in ("City Power: $84.20 due on its due date.",
             "City Power: $85.20 due on its due date.",     # one dollar off
             "City Power: about 84 dollars."):              # no exact amount at all
    print("pass" if amounts_match(bills, note) else "STOP", "|", note)
