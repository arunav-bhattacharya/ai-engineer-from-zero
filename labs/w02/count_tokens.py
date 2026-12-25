# w02/count_tokens.py
# How text splits into tokens, using an OpenAI tokenizer (o200k_base by default).
# The first run downloads the tokenizer file once, so you need internet that time.
# Try the older GPT-4 tokenizer too:  uv run python w02/count_tokens.py cl100k_base
import sys

import tiktoken

# o200k_base is used by GPT-4o and the GPT-5 series; GPT-6 has no public tokenizer.
ENCODING = sys.argv[1] if len(sys.argv) > 1 else "o200k_base"
SAMPLES = {
    "English": "Your bill is due on Friday.",
    "Hindi": "आपका बिल शुक्रवार को देय है।",
    "Bengali": "আপনার বিল শুক্রবার দিতে হবে।",
    "Rare word": "idempotency",
    "JSON": '{"payment_id": "pay_000123", "amount": 125.50, "status": "SCHEDULED"}',
    "Kotlin": 'fun main() = println("hello")',
    "Card number": "4111 1111 1111 1111",
}

enc = tiktoken.get_encoding(ENCODING)
english = len(enc.encode(SAMPLES["English"]))

for name, text in SAMPLES.items():
    ids = enc.encode(text)
    pieces = [enc.decode([i]) for i in ids]   # a piece can be half a letter, shown as a strange mark
    print(f"{name:12} {len(ids):3d} tokens  {len(text) / len(ids):4.1f} chars/token  "
          f"{len(ids) / english:4.1f}x English")
    print("             pieces:", pieces)
