# w12/inventory.py
"""Which earlier parts does the capstone reuse, and are they in your repo? Reads files only, no model calls.
Run from the repo root: uv run python w12/inventory.py
"""
from pathlib import Path

ROOT = Path(__file__).parent.parent
PARTS = [  # (path, what the capstone uses it for, where it comes from)
    ("llm.py", "chat() and embed() for every local call", "Week 3"),
    ("rag/ask.py", "the policy path: cite or refuse", "Weeks 5 and 6"),
    ("rag/index/chunks.json", "the built index of the fake docs", "Week 5"),
    ("evals/checks.py", "the card-number check", "Week 7"),
    ("evals/judge.py", "the faithfulness judge", "Week 7"),
    ("evals/retrieval_eval.py", "recall@4 for the policy path", "Week 7"),
    ("w08/billpay_tools.py", "the two read tools", "Week 8"),
    ("rag_agent", "agentic RAG, a swap-in for the policy path", "Week 8"),
    ("lg", "approvals as a graph interrupt (a reference)", "Week 8"),
    ("rag_sql", "text-to-SQL (left out on purpose)", "Week 6"),
    ("mas", "multi-agent (left out on purpose)", "Week 9"),
    ("ui", "the chat UI (Week 13)", "Week 10"),
    ("feedback", "user feedback signals (Week 13)", "Week 10"),
]

for path, use, week in PARTS:
    p = ROOT / path
    size = f"{sum(1 for f in p.rglob('*.py'))} .py files" if p.is_dir() else ("file" if p.exists() else "")
    print(f"{'ok  ' if p.exists() else 'MISS'}  {path:<24} {size:<12} {week:<14} {use}")
