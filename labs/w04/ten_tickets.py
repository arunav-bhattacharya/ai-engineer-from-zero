# w04/ten_tickets.py
# Zero-shot versus few-shot on 10 fake tickets. Same rules, same model; only the examples change.
from llm import chat

RULES = """Label the support ticket for a bill-payment app with one word:
payment_failed, autopay, fees, fraud or general. Reply with the label only."""
POOL = [  # the example pool: never reuse these as test tickets
    ("My card was declined paying the gas bill.", "payment_failed"),
    ("Can autopay pay the full balance?", "autopay"),
    ("Why was I charged a $2 card fee?", "fees"),
    ("A payment I never made shows on my account.", "fraud"),
    ("Please add a dark mode.", "general"),
]
TESTS = [  # (ticket, gold label); the model never sees these labels
    ("Payment to the water company failed with error E102.", "payment_failed"),
    ("Autopay skipped my phone bill this month.", "autopay"),
    ("I got a $35 late fee but paid on time.", "fees"),
    ("Someone changed my email and it was not me.", "fraud"),
    ("Can I get paper statements?", "general"),
    ("The bank sent my electric payment back.", "payment_failed"),
    ("Turn off autopay for my internet bill.", "autopay"),
    ("An email asked me to confirm my card on a link. Is it you?", "fraud"),
    ("Is there a fee to pay on the same day?", "fees"),
    ("Autopay ran but the payment bounced.", "payment_failed"),
]
shots = "\n".join(f"<example><ticket>{t}</ticket><label>{lab}</label></example>" for t, lab in POOL)
PROMPTS = {"zero-shot": RULES, "few-shot": f"{RULES}\n\n<examples>\n{shots}\n</examples>"}

for name, system in PROMPTS.items():
    right = 0
    for ticket, gold in TESTS:
        got = chat([{"role": "user", "content": f"<ticket>{ticket}</ticket>"}], system=system)
        got = got.strip().strip(".").lower()
        right += got == gold
        if got != gold:
            print(f"  [{name}] {ticket} -> {got!r}, want {gold}")
    print(f"{name:9} {right}/{len(TESTS)} right\n")
