# evals/reference_scores.py
"""Score answers against a reference answer: exact match, ROUGE word overlap and embedding cosine.
Run from the repo root:
  uv run python evals/reference_scores.py           exact match and ROUGE only, no model needed
  uv run python evals/reference_scores.py --embed   also cosine (needs Ollama with nomic-embed-text)
"""
import math
import re
import sys

REFERENCE = "The late fee is $30."
CANDIDATES = [   # (label, answer, is it really right?)
    ("same words", "The late fee is $30.", True),
    ("reworded", "If you pay after the due date, we charge you thirty dollars.", True),
    ("wrong number", "The late fee is $300.", False),
    ("flipped", "There is no late fee.", False),
]


def tokens(text):
    """Lowercase words and numbers. "$30" stays one token, so "$30" and "$300" differ."""
    return re.findall(r"\$?\d+(?:\.\d+)?|[a-z]+", text.lower())


def exact_match(answer, reference):
    """1 if the normalized texts are the same, else 0. Fits labels, IDs and amounts."""
    return int(tokens(answer) == tokens(reference))


def f1(overlap, n_answer, n_reference):
    if not overlap:
        return 0.0
    precision, recall = overlap / n_answer, overlap / n_reference
    return 2 * precision * recall / (precision + recall)


def rouge1(answer, reference):
    """ROUGE-1: how many words the two texts share, as an F1 score from 0 to 1."""
    a, r = tokens(answer), tokens(reference)
    shared = sum(min(a.count(w), r.count(w)) for w in set(a))
    return f1(shared, len(a), len(r))


def rouge_l(answer, reference):
    """ROUGE-L: like ROUGE-1, but the shared words must come in the same order (longest common subsequence)."""
    a, r = tokens(answer), tokens(reference)
    prev = [0] * (len(r) + 1)
    for x in a:
        cur = [0]
        for j, y in enumerate(r):
            cur.append(prev[j] + 1 if x == y else max(prev[j + 1], cur[j]))
        prev = cur
    return f1(prev[-1], len(a), len(r))


def cosine(u, v):
    """1.0 means the two vectors point the same way. Embeddings of similar topics score high."""
    dot = sum(x * y for x, y in zip(u, v))
    return dot / (math.sqrt(sum(x * x for x in u)) * math.sqrt(sum(y * y for y in v)))


if __name__ == "__main__":
    use_embed = "--embed" in sys.argv
    if use_embed:
        from llm import embed   # the embed helper of llm.py; Ollama's nomic-embed-text by default
        vectors = embed([REFERENCE] + [answer for _, answer, _ in CANDIDATES])
    print(f"reference: {REFERENCE}\n")
    print(f"{'candidate':13} right?  exact  rouge1  rougeL" + ("  cosine" if use_embed else ""))
    for i, (label, answer, right) in enumerate(CANDIDATES, start=1):
        row = f"{label:13} {'yes' if right else 'NO':6} {exact_match(answer, REFERENCE):5}" \
              f"  {rouge1(answer, REFERENCE):6.2f}  {rouge_l(answer, REFERENCE):6.2f}"
        if use_embed:
            row += f"  {cosine(vectors[0], vectors[i]):6.2f}"
        print(row)
