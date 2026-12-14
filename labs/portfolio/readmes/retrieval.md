# Keyword against hybrid retrieval

## Problem
Help-desk questions use other words than the docs. Keyword search misses them; hybrid search adds a meaning signal. Both searches apply the same access rules before ranking.

## Run it
    uv run python -m rag.keyword_vs_hybrid
    uv run pytest -q tests/test_keyword_vs_hybrid.py

## Results
`hybrid   recall@2 8/8  MRR 0.94  supported 8/8`, against `keyword  recall@2 5/8` on the same 9 questions, with 0 leaks for both.

## Limits
The meaning signal is a hand-made stand-in for an embedding model, on five fake docs. Real recall needs a real model and a larger test set.
