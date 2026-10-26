# w04/distractors.py
# Same question, two contexts: only the right doc, or the right doc buried among 40 near misses.
import random
from llm import chat

random.seed(4)  # the same near misses on every run
RIGHT = "Brightvale Pay: a late fee of $30 applies if the minimum is not paid by the due date."
NAMES = ["Brightvale Power", "Brightvale Card", "Brightvale Pay Business", "Brightdale Pay", "Brightvale Loans"]
NEAR_MISSES = [f"{random.choice(NAMES)}: a late fee of ${random.choice([25, 35, 39, 40])} applies "
               f"{random.choice([5, 10, 15])} days after the due date." for _ in range(40)]
QUESTION = "What is the Brightvale Pay late fee? Reply with the amount only."

for name, docs in [("focused", [RIGHT]), ("padded", NEAR_MISSES[:20] + [RIGHT] + NEAR_MISSES[20:])]:
    context = "\n".join(f"<doc>{d}</doc>" for d in docs)
    answers = [chat([{"role": "user", "content": f"{context}\n\n{QUESTION}"}]).strip() for _ in range(3)]
    print(f"{name:8} about {len(context) // 4:4} tokens of docs   answers: {answers}")
