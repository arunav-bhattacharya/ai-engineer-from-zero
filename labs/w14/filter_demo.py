# w14/filter_demo.py: why the permission filter goes inside retrieval, not after it. Fake data.
# Run: uv run python w14/filter_demo.py
CHUNKS = [  # (tenant, similarity to "When does my AutoPay run?")
    ("acme", 0.91), ("globex", 0.90), ("globex", 0.88), ("globex", 0.86),
    ("acme", 0.80), ("globex", 0.79), ("acme", 0.75), ("globex", 0.70),
]
K, USER_TENANT = 3, "acme"

ranked = sorted(range(len(CHUNKS)), key=lambda i: -CHUNKS[i][1])
inside = [i for i in ranked if CHUNKS[i][0] == USER_TENANT][:K]      # filter in the query, then top k
top_k = ranked[:K]                                                  # top k first...
after = [i for i in top_k if CHUNKS[i][0] == USER_TENANT]            # ...then filter

print("filter inside retrieval:", inside, "-> all from", USER_TENANT)
print("filter after top-k:     ", after, "-> only", len(after), "of", K, "chunks left")
print("no filter at all:       ", top_k, "-> the model reads", [CHUNKS[i][0] for i in top_k])
