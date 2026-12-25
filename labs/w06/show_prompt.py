# w06/show_prompt.py
"""Print the exact prompt grounded.py sends: rules, then sources with stable ids, then the question.
Run: uv run python w06/show_prompt.py "Can I turn AutoPay off the day before it runs?"   (no chat call)
"""
import sys

from rag.grounded import SYSTEM, gate1

question = " ".join(sys.argv[1:]) or "Can I turn AutoPay off the day before it runs?"
hits, best = gate1(question)
sources = "\n\n".join(f"[{h['id']}] {h['text']}" for h in hits)   # the same format generate() uses
print("SYSTEM:\n" + SYSTEM + "\n\nUSER:\nSources:\n\n" + sources + f"\n\nQuestion: {question}")
print(f"\n(best cosine {best:.2f}; {len(hits)} sources)")
