# rag/rewrite.py
"""Fix the query before you search: standalone rewrite, multi-query, HyDE.
Run from the repo root: uv run python -m rag.rewrite   (follow-up demo)   or   uv run python -m rag.rewrite "fees?"
"""
import re
import sys

from llm import chat
from rag.hybrid import CHUNKS, hybrid, keyword_ranks, rrf, vector_ranks, vector_scores

HISTORY_TURNS = 6     # recent messages the rewrite may see
VARIANTS = 3          # extra phrasings for multi-query


def ask_model(prompt):
    """Rewriting is a short, easy task. Temperature 0 keeps rewrites repeatable on the local model."""
    return chat([{"role": "user", "content": prompt}], temperature=0).strip()


def standalone(history, question):
    """'And on weekends?' becomes a full question. No history means no model call."""
    if not history:
        return question
    convo = "\n".join(f"{m['role']}: {m['content']}" for m in history[-HISTORY_TURNS:])
    return ask_model("Rewrite the last question so it makes sense on its own, using the conversation. "
                     "Keep its meaning. Reply with the question only.\n\n"
                     f"Conversation:\n{convo}\n\nLast question: {question}")


def multi_query(question, n=VARIANTS):
    """The original question plus up to n rephrasings in help-doc words."""
    reply = ask_model(f"Write {n} different search queries for this question, using words a help doc might use. "
                      f"One per line, no numbering, no extra text.\n\nQuestion: {question}")
    lines = [re.sub(r"^\s*(\d+[.)]|[-*])\s*", "", line).strip() for line in reply.splitlines()]
    return [question] + [line for line in lines if line][:n]   # the original stays as a safety net


def hyde(question):
    """A made-up help-doc paragraph that answers the question. Used for vector search only, never shown."""
    return ask_model("Write a short paragraph from a bill-payment help doc that answers this question. "
                     f"Guess the details if you must.\n\nQuestion: {question}")


def search(question, mode="plain", k=4):
    """Return the top k chunk ids for one of three modes: plain, multi or hyde."""
    if mode == "multi":
        lists = []
        for q in multi_query(question):
            lists += [keyword_ranks(q), vector_ranks(vector_scores(q))]   # two lists per phrasing
        return [CHUNKS[i]["id"] for i, _ in rrf(lists)[:k]]
    if mode == "hyde":
        return [h["id"] for h in hybrid(question, k=k, vector_text=hyde(question))]   # BM25 keeps the real words
    return [h["id"] for h in hybrid(question, k=k)]


DEMO_HISTORY = [
    {"role": "user", "content": "What time do I have to pay by for same-day posting?"},
    {"role": "assistant", "content": "Before 8 pm Eastern on a business day."},
]

if __name__ == "__main__":
    question = " ".join(sys.argv[1:]) or "and on weekends?"
    history = [] if len(sys.argv) > 1 else DEMO_HISTORY
    print("raw     ", search(question))
    q = standalone(history, question)
    print("rewrite ", repr(q))
    for mode in ("plain", "multi", "hyde"):
        print(f"{mode:8}", search(q, mode))
