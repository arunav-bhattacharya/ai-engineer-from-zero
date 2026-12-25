# w06/gate_scan.py
"""Find a MIN_SCORE: print the best cosine for in-scope and out-of-scope questions, sorted.
Run: uv run python w06/gate_scan.py   (search only, no chat call)
"""
from rag.hybrid import hybrid

IN_SCOPE = ["When does AutoPay run?", "How much is the late fee?", "Can I pay with a debit card?",
            "What does R03 mean?", "Can I cancel a scheduled payment?"]
OUT_OF_SCOPE = ["What is the capital of France?", "Can I pay my bill with Bitcoin?", "How do I bake bread?",
                "What is the phone number of support?", "What is your refund policy for flights?"]

rows = [(max(h["cos"] for h in hybrid(q)), "in " if q in IN_SCOPE else "out", q) for q in IN_SCOPE + OUT_OF_SCOPE]
for best, group, q in sorted(rows, reverse=True):
    print(f"  {best:.2f}  {group}  {q}")
