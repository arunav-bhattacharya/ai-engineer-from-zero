# helper/policy.py
"""The policy path: your bot from rag/ (w06d4), behind one seam. It cites chunk ids, or it refuses.
Now it runs the rag/ steps itself, so retrieval and the answer each get a span (w13d1),
reads its threshold from HELPER_MIN_SCORE (w13d3), and makes one repair attempt when the reply
cites an id it was never given (w13d6). Code also keeps the closest chunk by meaning in the sources.
The rag/ code itself is unchanged.
Run from the repo root: uv run python -m helper.policy "how much is the late fee" "Can I pay with Bitcoin?"
"""
import os
import sys

import llm
import rag.grounded as week6
from helper import trace
from rag.acl import allowed_for
from rag.rewrite import standalone

week6.MIN_SCORE = float(os.getenv("HELPER_MIN_SCORE", week6.MIN_SCORE))   # the 0.5 from w05d6 was tuned for nomic
POOL = 40                                         # every candidate of both searches, before the cut to TOP_K
REPAIRS = int(os.getenv("HELPER_REPAIRS", "1"))   # retries when the reply cites unknown ids; 0 turns it off


def keep_closest(ranked, k=week6.TOP_K):
    """The first k chunks, plus the one closest in meaning if it is not there. Rank fusion can drop it: a chunk
    that shares no word with the question is in one list only, so weaker chunks that are in both lists win."""
    hits = ranked[:k]
    closest = max(ranked, key=lambda h: h["cos"], default=None)
    return hits if closest is None or closest in hits else hits + [closest]


def repair(question, hits, note):
    """Ask again, naming the bad ids and listing the good ones. Gate 2 checks the new reply the same way."""
    sources = "\n\n".join(f"[{h['id']}] {h['text']}" for h in hits)
    good = ", ".join(h["id"] for h in hits)
    reply = llm.chat([{"role": "user", "content": f"Sources:\n\n{sources}\n\nQuestion: {question}\n\n"
                       f"Your last answer cited {note.split('ids ')[-1]}, which are not in the sources. "
                       f"Answer again. Cite only these ids: {good}."}], system=week6.SYSTEM, temperature=0).strip()
    cited, sent = week6.cited_ids(reply), {h["id"] for h in hits}
    if week6.REFUSAL in reply or not cited or not cited <= sent:
        return week6.REFUSAL, [], "repair failed"
    return reply, sorted(cited), "ok"


def answer(message, user_id, history=None):
    """The seam: same shape as every path, (text, meta). meta goes straight into the trace."""
    user = {"id": user_id, "roles": {"customer"}}         # customers never see staff-only docs (rag/acl.py)
    search_q = standalone(history or [], message)          # no history, no model call
    with trace.span("retrieval policy-docs", k=week6.TOP_K, min_score=week6.MIN_SCORE) as a:
        ranked, best = week6.gate1(search_q, k=POOL, keep=allowed_for(user))   # hybrid search, then gate 1
        hits = keep_closest(ranked)
        a.update(best_cos=round(float(best), 3), kept=[h["id"] for h in hits])   # ids and scores, never chunk text
    if not hits:
        return week6.REFUSAL, {"retrieved": [], "sources": [], "note": "gate 1: nothing close enough"}
    for attempt in range(1, REPAIRS + 2):
        with trace.span(f"chat {llm.MODELS[llm.PROVIDER]}", step="answer", attempt=attempt) as a:
            if attempt == 1:
                text, cited, note = week6.generate(search_q, hits)          # cite ids, then gate 2
            else:
                text, cited, note = repair(search_q, hits, note)
            a["note"] = note
        if note == "ok" or not note.startswith("gate 2: unknown ids") or attempt > REPAIRS:
            break
    return text, {"retrieved": [h["id"] for h in hits], "sources": cited, "note": note, "attempts": attempt}


if __name__ == "__main__":
    for q in sys.argv[1:] or ["how much is the late fee", "Can I pay my bill with Bitcoin?"]:
        text, meta = answer(q, "u-100")
        print(f"\nQ: {q}\nA: {text}\n   {meta}")
