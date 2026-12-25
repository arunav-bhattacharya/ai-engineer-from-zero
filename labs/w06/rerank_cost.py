# w06/rerank_cost.py
"""Price a hosted reranker per 1,000 questions. Example prices from the lesson; check the pricing pages.
Run: uv run python w06/rerank_cost.py
"""
POOL, CHUNK_TOKENS, QUESTION_TOKENS = 40, 400, 30
PRICES = {"rerank-3": 0.05, "rerank-3-lite": 0.02}   # example prices, USD per million tokens

tokens = QUESTION_TOKENS * POOL + POOL * CHUNK_TOKENS   # question repeated per chunk, plus every chunk
print(f"{tokens:,} tokens per question")
for model, price in PRICES.items():
    print(f"  {model:14} ${tokens * 1000 * price / 1_000_000:.2f} per 1,000 questions")
