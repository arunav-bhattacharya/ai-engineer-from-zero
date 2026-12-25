# w02/peek_tokens.py
# Print the token IDs and pieces for a few texts, using an OpenAI tokenizer (o200k_base).
# Pass your own texts:  uv run python w02/peek_tokens.py "Quarkus" " Temporal"
import sys

import tiktoken

TEXTS = sys.argv[1:] or [" bill", " Payment", " payment", " idempotency"]

enc = tiktoken.get_encoding("o200k_base")
for text in TEXTS:
    ids = enc.encode(text)
    pieces = [enc.decode([i]) for i in ids]
    print(f"{text!r:24} {len(ids):2d} tokens  ids={ids}  pieces={pieces}")
