# w06/chunk_peek.py
"""Read chunks the way the model sees them. Flag very short ones, which often make no sense alone.
Run: uv run python w06/chunk_peek.py 5
"""
import json
import random
import sys
from pathlib import Path

CHUNKS = json.loads((Path(__file__).parent.parent / "rag" / "index" / "chunks.json").read_text(encoding="utf-8"))
for c in random.sample(CHUNKS, int(sys.argv[1]) if len(sys.argv) > 1 else 5):
    words = len(c["text"].split())
    flag = "  <- short: does it stand alone?" if words < 15 else ""
    print(f"{c['id']}  ({words} words){flag}\n  {c['text'].replace(chr(10), ' / ')}\n")
