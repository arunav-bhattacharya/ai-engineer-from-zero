# w05/size_check.py
"""Rough size check: would this folder fit in one prompt?
Run: uv run python w05/size_check.py w05/sample_docs
"""
import sys
from pathlib import Path

LIMIT = 200_000                       # tokens: the "just put it in the prompt" line
CHARS_PER_TOKEN = 4                   # rough rule for English text and code
SUFFIXES = (".md", ".txt", ".py")

folder = Path(sys.argv[1] if len(sys.argv) > 1 else Path(__file__).parent / "sample_docs")
files = [p for p in folder.rglob("*") if p.suffix in SUFFIXES and p.is_file()]
chars = sum(len(p.read_text(encoding="utf-8", errors="replace")) for p in files)
tokens = chars // CHARS_PER_TOKEN

print(f"{len(files):,} files, about {tokens:,} tokens")
if tokens < LIMIT:
    print("Under the line: try long context with prompt caching first.")
else:
    print(f"About {tokens / LIMIT:,.0f} times the line: use RAG.")
