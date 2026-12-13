# rag/acl_search.py
"""Search the event index for one user, build the prompt and answer with citations.
The filter runs BEFORE ranking: a deleted doc, or a doc that the user may not read, never gets a score.
So it cannot reach the results, the prompt or the citations.
Run from the repo root: uv run python -m rag.acl_search
"""
import re

from rag.ingest_events import build, cite, embed_texts

CUSTOMER = {"id": "cust-1001", "roles": {"customer"}}   # fake users for practice
AGENT = {"id": "agent-7", "roles": {"staff"}}
USERS = (CUSTOMER, AGENT)
K = 2              # chunks in the prompt
MIN_SCORE = 0.2    # a chunk below this score is not about the question
REFUSAL = "I do not know, based on the documents that you can read."
CITE = re.compile(r"\[([^\]\s]+@v\d+)\]")


def principals(user):
    """Everything that an access list can name for this user: the user and each role."""
    return {f"user:{user['id']}"} | {f"role:{r}" for r in user["roles"]}


def can_read(index, user, chunk):
    """True only if the doc of the chunk is live and its access list names this user or a role of the user."""
    doc = index.docs.get(chunk["doc"])
    return bool(doc) and not doc["deleted"] and bool(doc["acl"] & principals(user))


def search(index, user, question, k=K, qvec=None):
    """Top k readable chunks, best first. Two docs with the same text take one slot."""
    q = embed_texts([question], kind="query")[0] if qvec is None else qvec
    readable = [c for c in index.chunks.values() if can_read(index, user, c)]   # filter first
    scored = [(float(index.vectors[c["hash"]] @ q), c) for c in readable]
    scored.sort(key=lambda t: -t[0])   # a stable sort: on a tie, the older doc stays first
    hits, seen = [], set()
    for score, c in scored:
        if score < MIN_SCORE or len(hits) == k:
            break
        if c["hash"] not in seen:
            seen.add(c["hash"])
            hits.append({**c, "cite": cite(c), "score": round(score, 3)})
    return hits


def build_prompt(question, hits):
    context = "\n\n".join(f"[{h['cite']}]\n{h['text']}" for h in hits)
    return (f"Answer from the context only. Cite the [id] of each chunk that you use.\n\n"
            f"Context:\n{context}\n\nQuestion: {question}")


def fake_model(prompt):
    """An offline stand-in for the model: it answers with the first sentence of the first chunk, and cites it.
    It reads only the prompt, as a real model does."""
    m = re.search(r"^\[([^\]]+)\]\n[^\n]*\n(.+?\.)(\s|$)", prompt, flags=re.MULTILINE)
    return f"{m.group(2)} [{m.group(1)}]" if m else REFUSAL


def answer(index, user, question, qvec=None):
    """One fresh answer: search, prompt, model. The citations come from the answer text."""
    hits = search(index, user, question, qvec=qvec)
    prompt = build_prompt(question, hits) if hits else None
    text = fake_model(prompt) if prompt else REFUSAL
    return {"user": user["id"], "question": question, "hits": hits, "prompt": prompt,
            "answer": text, "cites": CITE.findall(text)}


if __name__ == "__main__":
    question = "Can staff waive a second late fee?"
    for at in (("start",), ("start", "mid")):
        index = build(at)
        print(f"after {' + '.join(at)} events:")
        for user in USERS:
            reply = answer(index, user, question)
            print(f"  {user['id']:9} results {[h['cite'] for h in reply['hits']]}")
            print(f"  {'':9} answer  {reply['answer']}")
