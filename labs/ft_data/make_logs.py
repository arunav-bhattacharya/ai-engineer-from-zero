# ft_data/make_logs.py
# Write FAKE support logs for "Acme BillPay", a made-up bill-payment app.
# The logs are messy on purpose: personal data, repeats, near repeats, junk and wrong tags.
# It also writes frozen_eval.jsonl, a held-out set in chat format that must never leak into training.
# Run: uv run python ft_data/make_logs.py
import json
import random
from pathlib import Path

HERE = Path(__file__).parent
SYSTEM = "Label this bill-pay message."     # the same line as Lesson 6

random.seed(11)
FIRST = ["Priya", "Dan", "Mei", "Sam", "Ana", "Joe", "Lena", "Omar", "Rosa", "Ken"]
LAST = ["Nair", "Okafor", "Lin", "Ortiz", "Petrova", "Brown", "Haas", "Said", "Cruz", "Ito"]
CARDS = ["4111 1111 1111 1111", "5555555555554444", "4012-8888-8888-1881"]  # public test numbers
BILLERS = ["power", "water", "phone", "internet", "gas", "insurance", "rent", "credit card"]
DAYS = ["Friday", "the 15th", "tomorrow", "next Monday", "the 1st", "payday"]
HELLO = ["", "Hi, ", "Hello team, ", "Hey. ", "Good morning. "]
BYE = ["", " Thanks.", " Thx", " Thanks, {first}.", " Please help."]
TEMPLATES = {
    "payment_status": ["This is {name}. Did my {b} payment go through? Account {acct}.",
                       "My {b} payment still shows pending on card {card}.",
                       "Has the {b} bill been paid? Email me at {email}.",
                       "I can't see the {b} payment on my statement yet."],
    "schedule_payment": ["Please pay my {b} bill on {d}.", "Set up a {b} payment for {d} from card {card}.",
                         "Can I schedule {b} for {d}? Call me on {phone}.", "I want the {b} bill paid {d}, full balance."],
    "cancel_payment": ["Cancel the {b} payment for {d}, I already paid it.", "Stop the {b} payment please. This is {name}.",
                       "I scheduled {b} by mistake, undo it.", "Don't send the {b} payment on {d}."],
    "autopay": ["Turn off autopay for {b}.", "How do I make {b} pay itself every month?",
                "Move my {b} autopay to {d}.", "Autopay for {b} should use the full balance, not the minimum."],
    "late_fee": ["Why was I charged a late fee on {b}? I paid {d}.", "Please waive the {b} late fee, account {acct}.",
                 "There is a penalty on my {b} bill I don't understand.", "I got a late charge on {b} even with autopay on."],
    "card_update": ["I got a new card, {card}, use it for {b}.", "My card for {b} expired. Update it to {card}.",
                    "Pay {b} from my bank account {acct} from now on.", "Replace my old card for {b}. Email {email}."],
}
FROZEN = [("Did the electric payment clear?", "payment_status"), ("Book my gym bill for the 3rd.", "schedule_payment"),
          ("Kill the payment I set for Tuesday.", "cancel_payment"), ("Make the cable bill automatic.", "autopay"),
          ("Who added this fee to my water bill?", "late_fee"), ("Swap my card for the phone bill.", "card_update")]
JUNK = ["hi", "?", "test test", "", "asdf", "Statement copy: " + " ".join(["balance 0.00 due"] * 40)]

customers = [{"id": f"C{i:04d}", "name": f"{random.choice(FIRST)} {random.choice(LAST)}"} for i in range(300)]
rows = []
for n in range(1200):
    c = random.choice(customers)
    label = random.choice(list(TEMPLATES))
    first = c["name"].split()[0]
    body = random.choice(TEMPLATES[label]).format(
        name=c["name"], b=random.choice(BILLERS), d=random.choice(DAYS), card=random.choice(CARDS),
        acct=f"AC-{random.randint(10**7, 10**8 - 1)}", phone=f"555-01{random.randint(10, 99)}",
        email=f"{first.lower()}{random.randint(1, 99)}@example.com")
    text = random.choice(HELLO) + body + random.choice(BYE).format(first=first)
    tag = label if random.random() > 0.06 else random.choice(["", "other", random.choice(list(TEMPLATES))])
    roll = random.random()
    if roll < 0.08 and rows:                      # the same customer sends the same text again
        prev = random.choice(rows)
        c, text, tag = {"id": prev["customer_id"], "name": prev["customer_name"]}, prev["message"], prev["agent_tag"]
    elif roll < 0.16 and rows:                    # a near repeat: small edits to an earlier message
        prev = random.choice(rows)
        c, tag = {"id": prev["customer_id"], "name": prev["customer_name"]}, prev["agent_tag"]
        text = prev["message"].lower().replace(".", "!!").replace("please", "pls")
    elif roll < 0.19:
        text, tag = random.choice(JUNK), "other"
    elif roll < 0.21:                             # someone pasted an eval question into a ticket
        text, tag = random.choice(FROZEN)
    rows.append({"ticket_id": f"T{n:05d}", "customer_id": c["id"], "customer_name": c["name"],
                 "message": text, "agent_tag": tag})

with open(HERE / "raw_logs.jsonl", "w") as f:
    f.writelines(json.dumps(r) + "\n" for r in rows)
with open(HERE / "frozen_eval.jsonl", "w") as f:   # chat format, so w11/eval_adapter.py can score it too
    f.writelines(json.dumps({"messages": [{"role": "system", "content": SYSTEM}, {"role": "user", "content": t},
                                          {"role": "assistant", "content": lab}]}) + "\n" for t, lab in FROZEN)
print(f"ft_data/raw_logs.jsonl: {len(rows)} tickets from {len({r['customer_id'] for r in rows})} customers")
print(f"ft_data/frozen_eval.jsonl: {len(FROZEN)} held-out rows")
