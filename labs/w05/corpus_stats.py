# w05/corpus_stats.py
"""Look at a folder of docs before you chunk it. No model needed.
Run: uv run python w05/corpus_stats.py w05/sample_docs   (any folder of .md or .txt files works)
"""
import hashlib
import re
import statistics
import sys
from collections import Counter
from itertools import combinations
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent           # the repo root
FOLDER = Path(sys.argv[1]) if len(sys.argv) > 1 else ROOT / "rag" / "docs"
NEAR_DUP = 0.8          # share of shared 5-word runs that counts as a near-duplicate
# File names that hint at an old version, such as fees-2024.md or rules_v1.md
STALE = re.compile(r"(19|20)\d\d|(?<![a-z])(v\d+|old|draft|copy)(?![a-z])", re.IGNORECASE)
# Frequent English words. A long doc with almost none of them is probably in another language.
COMMON = {"the", "a", "to", "and", "of", "is", "in", "you", "your", "for", "on", "it", "be", "can", "if", "we", "with"}

docs = {p.name: p.read_text(encoding="utf-8", errors="replace")
        for p in sorted(FOLDER.rglob("*")) if p.suffix in (".md", ".txt")}
if not docs:
    sys.exit(f"No .md or .txt files in {FOLDER}")
words = {name: re.findall(r"[a-z0-9']+", text.lower()) for name, text in docs.items()}

lengths = sorted(len(w) for w in words.values())
print(f"{len(docs)} docs. Words per doc: min {lengths[0]}, "
      f"median {statistics.median(lengths):.0f}, max {lengths[-1]}")
for name, w in sorted(words.items(), key=lambda kv: len(kv[1])):
    print(f"  {len(w):>6}  {name}")

print("\nExact duplicates (same words, ignoring case and punctuation):")
digest = {name: hashlib.sha256(" ".join(w).encode()).hexdigest() for name, w in words.items()}
seen = Counter(digest.values())
for name, h in digest.items():
    if seen[h] > 1:
        print(f"  {name}  (group {h[:6]})")


def shingles(w, n=5):
    return {" ".join(w[i:i + n]) for i in range(max(len(w) - n + 1, 1))}


print(f"\nNear-duplicates (at least {NEAR_DUP:.0%} of 5-word runs shared):")
sh = {name: shingles(w) for name, w in words.items()}
for a, b in combinations(sh, 2):
    overlap = len(sh[a] & sh[b]) / max(len(sh[a] | sh[b]), 1)
    if overlap >= NEAR_DUP:
        print(f"   {overlap:.0%}  {a}  ~  {b}")

print("\nLines repeated in 3 or more docs (likely boilerplate such as footers):")
line_count = Counter(line.strip() for text in docs.values() for line in set(text.splitlines())
                     if len(line.strip()) > 20 and not line.startswith("#"))
for line, n in line_count.most_common(5):
    if n >= 3:
        print(f"  {n} docs: {line[:70]}")

print("\nTables, images, language and stale names:")
for name, text in docs.items():
    notes = []
    if re.search(r"^\s*\|.*\|", text, re.MULTILINE):
        notes.append("table")
    if re.search(r"!\[|<img", text):
        notes.append("image")
    w = words[name]
    if len(w) >= 15 and sum(x in COMMON for x in w) / len(w) < 0.05:   # very few common English words
        notes.append("maybe not English")
    if STALE.search(Path(name).stem):
        notes.append("name looks like an old version")
    if notes:
        print(f"  {name}: {', '.join(notes)}")
