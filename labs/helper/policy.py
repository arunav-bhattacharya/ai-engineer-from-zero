# helper/policy.py
"""The policy path: your Week 6 bot from rag/, behind one seam. It cites chunk ids, or it refuses.
Named policy.py, not rag.py, so it can never hide the rag/ package on the import path.
Run from the repo root: uv run python -m helper.policy "When does AutoPay run?" "Can I pay with Bitcoin?"
"""
import sys

from rag.ask import answer as week6_answer   # rewrite, role filter, hybrid search, gate 1, cited ids, gate 2


def answer(message, user_id, history=None):
    """The seam: same shape as every path, (text, meta). meta goes straight into the trace line.
    Swap the body for another bot (rag_agent, a framework) and nothing else has to change."""
    user = {"id": user_id, "roles": {"customer"}}         # customers never see staff-only docs (rag/acl.py)
    text, hits = week6_answer(message, history, user=user)
    sources = [h["id"] for h in hits if h["cited"]]
    if sources:
        note = "ok"
    elif not hits:
        note = "gate 1: nothing close enough"
    else:
        note = "refused after retrieval (rag/log.jsonl has the exact note)"
    return text, {"retrieved": [h["id"] for h in hits], "sources": sources, "note": note}


if __name__ == "__main__":
    for q in sys.argv[1:] or ["When does AutoPay run?", "Can I pay my bill with Bitcoin?"]:
        text, meta = answer(q, "u-100")
        print(f"\nQ: {q}\nA: {text}\n   {meta}")
