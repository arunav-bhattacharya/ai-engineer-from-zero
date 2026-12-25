# w05/check_cites.py
"""Did the model cite a block it was never sent? Compare each [n] in the reply with the hit list.
Run: uv run python w05/check_cites.py
"""
import re

from rag.ask import answer

QUESTIONS = [
    "When does AutoPay run?",
    "Can I pay with a credit card?",
    "How much is the late fee, and can it be waived?",
]

for question in QUESTIONS:
    text, hits = answer(question)
    cited = sorted({int(n) for n in re.findall(r"\[(\d+)\]", text)})
    made_up = [n for n in cited if not 1 <= n <= len(hits)]
    print(f"{question}\n  sent {len(hits)} blocks, cited {cited}, made up: {made_up or 'none'}")
