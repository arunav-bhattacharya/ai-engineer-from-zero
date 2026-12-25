# w06/pool_peek.py
"""Where does the right chunk sit in a wide pool? Print hybrid's top 20 and mark the expected doc.
Run: uv run python w06/pool_peek.py "Can I get my money back if a payment fails?" failed-payments.md
"""
import sys

from rag.hybrid import hybrid

question = sys.argv[1] if len(sys.argv) > 1 else "Can I get my money back if a payment fails?"
doc = sys.argv[2] if len(sys.argv) > 2 else "failed-payments.md"
for rank, h in enumerate(hybrid(question, k=20), 1):
    mark = "<-- right doc" if h["source"] == doc else ""
    cut = "   ---- the model sees only the 4 above this line" if rank == 4 else ""
    print(f"{rank:2}  {h['id']:26} {mark}{cut}")
