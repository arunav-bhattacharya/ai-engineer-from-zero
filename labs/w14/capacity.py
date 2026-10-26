# w14/capacity.py: back-of-envelope numbers for a support chatbot design round.
#   uv run python w14/capacity.py
#   uv run python w14/capacity.py --conversations 20000 --turns 6 --kb-tokens 150000 --solved 0.7
# Every input is an ASSUMPTION you say out loud. Prices are example prices in dollars per million
# tokens (input, output), from the Claude pricing page as read on 24 Oct 2026. Check before you trust them.
import argparse

ap = argparse.ArgumentParser()
ap.add_argument("--conversations", type=int, default=1_000_000, help="conversations a day")
ap.add_argument("--turns", type=int, default=4, help="model calls per conversation")
ap.add_argument("--peak", type=float, default=3, help="peak traffic over the average")
ap.add_argument("--chunks", type=int, default=10_000_000, help="chunks in the vector index")
ap.add_argument("--kb-tokens", type=int, default=5_000_000, help="size of the whole knowledge base")
ap.add_argument("--solved", type=float, default=0.6, help="share of conversations solved with no human")
a = ap.parse_args()

PREFIX_TOKENS = 2_000        # system prompt + tool definitions: the same on every call, so cacheable
CHUNK_TOKENS = 3_000         # retrieved chunks
HISTORY_TOKENS = 1_000       # earlier turns of this conversation
OUTPUT_TOKENS = 300
SMALL_MODEL_SHARE = 0.70     # share of turns the router sends to the small model
ITPM_LIMIT = 2_000_000       # Start-tier input tokens per minute for the 5.5 models
DIMS = 1_024
PRICES = {"sonnet-5.5": (2.00, 10.00), "haiku-5.5": (0.10, 0.50)}
CACHE_READ = {"sonnet-5.5": 0.10}   # cache reads; this sketch ignores the smaller cost of cache writes

calls_day = a.conversations * a.turns
avg_rps = calls_day / 86_400
in_tokens = PREFIX_TOKENS + CHUNK_TOKENS + HISTORY_TOKENS


def call_cost(model, cached_prefix=False):
    """Dollars for one model call."""
    p_in, p_out = PRICES[model]
    fresh = in_tokens - (PREFIX_TOKENS if cached_prefix else 0)
    dollars = fresh * p_in + OUTPUT_TOKENS * p_out
    if cached_prefix:
        dollars += PREFIX_TOKENS * CACHE_READ[model]
    return dollars / 1_000_000


plain = call_cost("sonnet-5.5")
cached = call_cost("sonnet-5.5", cached_prefix=True)
mixed = SMALL_MODEL_SHARE * call_cost("haiku-5.5") + (1 - SMALL_MODEL_SHARE) * cached

print(f"Traffic: {calls_day:,} model calls a day = {avg_rps:.1f}/s average, {avg_rps * a.peak:.1f}/s at peak")
print(f"Tokens per call: {in_tokens:,} in, {OUTPUT_TOKENS} out\n")
for name, c in [("Sonnet, no cache", plain), ("Sonnet, cached prefix", cached),
                ("70% Haiku, 30% cached Sonnet", mixed)]:
    print(f"{name:<30} ${c:.4f}/call  ${c * calls_day:>9,.0f}/day  ${c * calls_day * 30:>11,.0f}/30 days")
print(f"Cost per solved conversation ({a.solved:.0%} solved, mixed setup): ${mixed * a.turns / a.solved:.4f}")

itpm = in_tokens * calls_day / 1_440
itpm_counted = (in_tokens - PREFIX_TOKENS) * calls_day / 1_440   # cache reads do not count toward ITPM
print(f"\nInput tokens per minute: {itpm / 1e6:.2f}M, which is {itpm / ITPM_LIMIT:.1f}x the limit "
      f"({itpm_counted / 1e6:.2f}M counted with the prefix cached)")

for kind, bytes_per_dim in [("vector (float32)", 4), ("halfvec (float16)", 2)]:
    gb = a.chunks * (bytes_per_dim * DIMS + 8) / 1e9
    print(f"Vectors stored as {kind}: {gb:.1f} GB raw, before the HNSW index")
if a.kb_tokens < 200_000:
    print(f"\nThe whole knowledge base is {a.kb_tokens:,} tokens, under about 200K: try one cached prompt before RAG.")
