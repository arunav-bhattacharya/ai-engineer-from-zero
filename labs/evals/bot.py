# evals/bot.py
"""The ONLY file that knows how your bot is built. Every eval script calls ask() or search().
rag/ask.py has answer(question) -> (text, hits), in the first RAG bot and in the upgraded one. If your bot differs, change this file only.
Try it from the repo root: uv run python evals/bot.py "When does AutoPay run?"
"""
import json
import re
import sys
import time

from rag.acl import CUSTOMER, allowed_for
from rag.ask import answer
from rag.hybrid import hybrid


def chunk_id(hit):
    """A stable name for a chunk. Chunk numbers change when you re-chunk; file and heading rarely do."""
    return f"{hit['source']} > {hit['heading']}"


def ask(question):
    """Run the real bot once and return a plain dict that every check and judge understands."""
    start = time.time()
    text, hits = answer(question)
    for n, h in enumerate(hits, 1):   # the upgraded bot cites chunk ids like [autopay.md#2]: rewrite each as [n]
        text = text.replace(f"[{h['id']}]", f"[{n}]")
    chunks = [{"id": chunk_id(h), "text": h["text"]} for h in hits]
    nums = [int(n) for n in re.findall(r"\[(\d+)\]", text)]
    cited = list(dict.fromkeys(chunks[n - 1]["id"] for n in nums if 1 <= n <= len(chunks)))
    return {"question": question, "answer": text, "chunks": chunks, "cited": cited,
            "seconds": round(time.time() - start, 2)}


def search(question, k=4):
    """The bot's own search (the hybrid search of the upgraded bot, as a customer), with no chat call and no threshold.
    Best first: [{"id", "score"}]. The score is the cosine that gate 1 compares with MIN_SCORE."""
    return [{"id": chunk_id(h), "score": h["cos"]} for h in hybrid(question, k=k, keep=allowed_for(CUSTOMER))]


if __name__ == "__main__":
    print(json.dumps(ask(" ".join(sys.argv[1:]) or "When does AutoPay run?"), indent=1))
