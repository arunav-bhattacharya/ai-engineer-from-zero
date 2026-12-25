# w01/ticket_test.py
# The same 30 tickets for each prompt and each model. The score decides.
# Run: uv run python w01/ticket_test.py            (another model: LLM_MODEL=qwen3.5:9b uv run python w01/ticket_test.py)
import sys
import time

from llm import chat, local_model

LABELS = ["refund", "late_fee", "login", "autopay"]
TICKETS = [
    ("I paid my bill twice. Please send one payment back.", "refund"),
    ("You took 60 dollars two times this month. I want one back.", "refund"),
    ("I paid the wrong company by mistake. Can I get my money back?", "refund"),
    ("Please return my payment from Monday. I closed the account.", "refund"),
    ("AutoPay ran after I paid by hand. Give me the extra money back.", "refund"),
    ("The late fee was your mistake. Please pay it back to me.", "refund"),
    ("I was charged a late fee, but I paid on time. Send it back.", "refund"),
    ("AutoPay took the money twice. I need one payment back.", "refund"),
    ("My old card was charged after I removed it. Return the money.", "refund"),
    ("I sent 500 dollars in place of 50. Please send back the rest.", "refund"),
    ("How much is the late fee?", "late_fee"),
    ("When do you add a late fee?", "late_fee"),
    ("My payment is one day late. Do I pay more?", "late_fee"),
    ("Why is there an extra 25 dollars on my bill after the due date?", "late_fee"),
    ("Is there a late fee on weekends?", "late_fee"),
    ("Will I get a late fee if my bank is slow?", "late_fee"),
    ("I will pay two days after the due date. What does it cost?", "late_fee"),
    ("I forgot my password.", "login"),
    ("The code for the sign in does not arrive.", "login"),
    ("The app says that my account is locked.", "login"),
    ("I have a new phone and cannot get into my account.", "login"),
    ("The page asks for a code, but I have none.", "login"),
    ("I cannot open the app since I changed my email.", "login"),
    ("How do I turn on AutoPay?", "autopay"),
    ("Please stop the automatic payments.", "autopay"),
    ("Can AutoPay use another bank account?", "autopay"),
    ("On which day does AutoPay run?", "autopay"),
    ("I want my rent paid each month without a click.", "autopay"),
    ("AutoPay is on, but nothing was paid this month.", "autopay"),
    ("Can I change the day of my automatic payment?", "autopay"),
]
FIRST = "Give the ticket one label: refund, late_fee, login or autopay. Reply with the label only."
BETTER = FIRST + """
Rule: if the customer wants money back, the label is refund, because another team sends the money.
This is also true when the ticket names a late fee or AutoPay.
Example: "Take the late fee off and pay me back." -> refund
Example: "What is the late fee?" -> late_fee"""


def run(prompt):
    misses, start = [], time.perf_counter()
    for text, right in TICKETS:
        messages = [{"role": "system", "content": prompt}, {"role": "user", "content": text}]
        label = chat(messages, temperature=0).strip().lower()
        if label != right:
            misses.append((right, label, text))
    return misses, time.perf_counter() - start


for name, prompt in [("first prompt", FIRST), ("better prompt", BETTER)]:
    misses, seconds = run(prompt)
    print(f"\n{name}: {len(TICKETS) - len(misses)} of {len(TICKETS)} right, {seconds:.0f} s")
    for right, label, text in misses:
        print(f"  {right:>8} -> {label:<9} {text}")
