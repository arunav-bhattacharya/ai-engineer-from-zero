# promptlab/cases.py
"""Labelled support messages for the prompt experiments (w10d13). Fake data only.
Three splits that never mix:
  TUNING     20 cases: look at every failure, change the prompt, run again
  SELECTION  20 cases: compare the finalists once per round; no failure details
  FINAL      20 cases: sealed; opened once per release decision, through seal.open_final()
CANARY holds 6 messages of a newer kind, from traffic after a release (see experiment.py)."""

LABELS = ["dispute", "late_fee", "autopay", "moving", "other"]


def _split(prefix, rows):
    return [{"id": f"{prefix}{i + 1:02d}", "text": t, "label": y} for i, (t, y) in enumerate(rows)]


TUNING = _split("T", [
    ("Why is there a late fee on my water bill?", "late_fee"),
    ("I got a penalty for paying two days after the due date.", "late_fee"),
    ("My bill is overdue, what extra charge applies?", "late_fee"),
    ("Can you remove the late charge this once?", "late_fee"),
    ("I want to dispute this month's gas bill.", "dispute"),
    ("I was overcharged on the internet bill.", "dispute"),
    ("The bill doubled and I used the same power.", "dispute"),
    ("There is a charge I never made on my account.", "dispute"),
    ("I was charged twice for the same bill.", "dispute"),
    ("How do I turn on autopay?", "autopay"),
    ("Please stop the automatic payment for City Power.", "autopay"),
    ("Can I pay by direct debit every month?", "autopay"),
    ("Autopay took money from the wrong account.", "autopay"),
    ("I am moving next month. What do I do?", "moving"),
    ("Please send bills to my new address.", "moving"),
    ("I relocated and need the service in my new flat.", "moving"),
    ("What are your opening hours?", "other"),
    ("Do you have a mobile app?", "other"),
    ("Who do I call about a street light?", "other"),
    ("Thank you for the quick help yesterday.", "other"),
])

SELECTION = _split("S", [
    ("The late fee on my bill looks high.", "late_fee"),
    ("Is there a penalty if I pay on Monday?", "late_fee"),
    ("My account is overdue by a week.", "late_fee"),
    ("What is the late charge for NetFast?", "late_fee"),
    ("I dispute the amount on my last bill.", "dispute"),
    ("I think I was overcharged for water.", "dispute"),
    ("This total is far too high for one month.", "dispute"),
    ("I was charged twice in May.", "dispute"),
    ("A fee I do not recognise appeared on the bill.", "dispute"),
    ("How can I cancel autopay?", "autopay"),
    ("Set up direct debit for Metro Gas, please.", "autopay"),
    ("Does the automatic payment run on the due date?", "autopay"),
    ("Autopay failed this month.", "autopay"),
    ("We are moving house on the 3rd.", "moving"),
    ("Update my new address for the gas bill.", "moving"),
    ("I am relocating to another city.", "moving"),
    ("Where is your nearest office?", "other"),
    ("Can I get bills in large print?", "other"),
    ("Is the outage map working?", "other"),
    ("Great service, thanks.", "other"),
])

FINAL = _split("F", [
    ("Please explain the late fee on invoice 22.", "late_fee"),
    ("Why did I get a penalty on a paid bill?", "late_fee"),
    ("The bill went overdue while I was away.", "late_fee"),
    ("Can the late charge be waived?", "late_fee"),
    ("I want to dispute a charge from April.", "dispute"),
    ("I was overcharged after the meter change.", "dispute"),
    ("This bill is three times my usual amount.", "dispute"),
    ("You charged twice for one payment.", "dispute"),
    ("There is an extra line on my bill that I never ordered.", "dispute"),
    ("Turn off autopay for my internet.", "autopay"),
    ("Switch me to direct debit.", "autopay"),
    ("When does the automatic payment come out?", "autopay"),
    ("Autopay used my old card.", "autopay"),
    ("I am moving out on Friday.", "moving"),
    ("New address from next week: 4 Elm Road.", "moving"),
    ("We relocated last month.", "moving"),
    ("Are you open on public holidays?", "other"),
    ("How do I read my meter?", "other"),
    ("Can I talk to someone in Spanish?", "other"),
    ("No question, just a thank you.", "other"),
])

CANARY = _split("C", [
    ("Please refund the late fee from March.", "late_fee"),
    ("Can I get a refund of the penalty? I paid on time.", "late_fee"),
    ("Refund my late charge, the bank was closed.", "late_fee"),
    ("I want a refund for the overdue fee.", "late_fee"),
    ("Refund the late fee you added in error.", "late_fee"),
    ("I want to dispute a charge, I was overcharged.", "dispute"),
])
