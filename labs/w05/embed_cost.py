# w05/embed_cost.py
"""What would a hosted model charge to embed a folder? Example prices, USD per million tokens.
Run: uv run python w05/embed_cost.py w05/sample_docs
"""
import sys
from pathlib import Path

PRICES = {"text-embedding-3-small": 0.02, "voyage-4-large": 0.12, "text-embedding-3-large": 0.13}
CHARS_PER_TOKEN = 4          # rough rule for English text

folder = Path(sys.argv[1] if len(sys.argv) > 1 else Path(__file__).parent / "sample_docs")
chars = sum(len(p.read_text(encoding="utf-8")) for p in folder.rglob("*.md"))
tokens = chars / CHARS_PER_TOKEN
print(f"{folder}: about {tokens:,.0f} tokens")
for model, price in PRICES.items():
    once = tokens / 1e6 * price
    print(f"  {model:24} ${once:.6f} now   ${once * 10_000:,.2f} for a corpus 10,000x bigger")
