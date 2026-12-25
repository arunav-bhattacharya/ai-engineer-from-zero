# w08/label_score.py: give the router a score, before and after one change. (Ollama, free)
from patterns import ask

OLD = "Reply with one word: billing, payments or other."
NEW = """Label the message of a customer of a bill-payment app.
payments: a payment that the customer made or wants to make. Example: "I paid Fiber Net two times."
billing: a statement, a bill or a fee. Example: "Why is my statement higher?"
other: not about money. Example: "How do I change my email?"
Reply with one word: payments, billing or other."""
CASES = [
    ("My water payment went out two times. Can I get one back?", "payments"),
    ("Did my gas payment arrive?", "payments"),
    ("Stop the payment to Fiber Net.", "payments"),
    ("Why was I charged a late fee?", "billing"),
    ("Where is my May statement?", "billing"),
    ("My power bill is higher than last month. Why?", "billing"),
    ("How do I change my password?", "other"),
    ("What are your opening hours?", "other"),
]
for name, system in (("old", OLD), ("new", NEW)):
    right = 0
    for question, wanted in CASES:
        label = ask(question, system).lower()
        right += wanted in label
        if wanted not in label:
            print(f"  {name}: {label[:20]!r} but it is {wanted}: {question}")
    print(f"{name}: {right} of {len(CASES)} right")
