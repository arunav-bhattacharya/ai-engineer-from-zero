# w14/solutions/tiny_rag.py: a model answer for Drill 2. Try the drill before you read it.
#   uv run python w14/solutions/tiny_rag.py      prints recall@1 and recall@3 on the test questions
import math
import re
from collections import Counter


def chunk(doc_id, text, max_words=40):
    pieces = []
    for para in (p for p in text.split("\n\n") if p.strip()):
        words = para.split()
        pieces += [" ".join(words[i:i + max_words]) for i in range(0, len(words), max_words)]
    return [(f"{doc_id}#{n}", piece) for n, piece in enumerate(pieces, 1)]


def tokenize(text):
    return re.findall(r"[a-z0-9]+", text.lower())


class Retriever:
    def __init__(self, docs):
        self.chunks = [c for doc_id, text in docs.items() for c in chunk(doc_id, text)]
        self.counts = [Counter(tokenize(text)) for _, text in self.chunks]
        df = Counter(word for counts in self.counts for word in counts)
        n = len(self.chunks)
        self.idf = {word: math.log((n + 1) / (d + 1)) + 1 for word, d in df.items()}

    def search(self, query, k=3):
        words = tokenize(query)
        scores = [sum(counts[w] * self.idf.get(w, 0) for w in words) for counts in self.counts]
        order = sorted(range(len(scores)), key=lambda i: -scores[i])     # sorted() is stable: ties keep order
        return [self.chunks[i][0] for i in order if scores[i] > 0][:k]


if __name__ == "__main__":
    import sys
    from pathlib import Path
    sys.path.insert(0, str(Path(__file__).parent.parent / "drills"))
    from test_drills import DOCS, LABELED  # the fake docs and labeled questions
    r = Retriever(DOCS)
    for k in (1, 3):
        hits = sum(gold in r.search(q, k) for q, gold in LABELED)
        print(f"recall@{k} = {hits}/{len(LABELED)}")
    for q, gold in LABELED:
        print(f"  {q:<46} top 3: {r.search(q, 3)}")
