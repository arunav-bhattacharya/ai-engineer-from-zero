# w12/inventory.py
"""Which earlier parts does the capstone reuse, and are they in your repo? Reads files only, no model calls.
Run from the repo root: uv run python w12/inventory.py
"""
from pathlib import Path

ROOT = Path(__file__).parent.parent
PARTS = [  # (path, what the capstone uses it for, where it comes from)
    ("llm.py", "chat() and embed() for every local call", "w03d1"),
    ("rag/ask.py", "the policy path: cite or refuse", "w05d7, w06d6"),
    ("rag/index/chunks.json", "the built index of the fake docs", "w05d6"),
    ("evals/checks.py", "the card-number check", "w07d4"),
    ("evals/judge.py", "the faithfulness judge", "w07d5"),
    ("evals/retrieval_eval.py", "recall@4 for the policy path", "w07d6"),
    ("w08/billpay_tools.py", "the two read tools", "w08d7"),
    ("rag_agent", "agentic RAG, a swap-in for the policy path", "w08d8"),
    ("lg", "approvals as a graph interrupt (a reference)", "w08d9"),
    ("rag_sql", "text-to-SQL (left out on purpose)", "w06d9"),
    ("mas", "multi-agent (left out on purpose)", "w09d9"),
    ("ui", "the chat UI (Capstone, part 2)", "w10d8"),
    ("feedback", "user feedback signals (Capstone, part 2)", "w10d10"),
]

for path, use, lesson in PARTS:
    p = ROOT / path
    size = f"{sum(1 for f in p.rglob('*.py'))} .py files" if p.is_dir() else ("file" if p.exists() else "")
    print(f"{'ok  ' if p.exists() else 'MISS'}  {path:<24} {size:<12} {lesson:<14} {use}")
