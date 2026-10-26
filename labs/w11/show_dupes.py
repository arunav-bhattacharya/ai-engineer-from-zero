# w11/show_dupes.py
# Read pairs near the near-duplicate threshold, so you can pick it by eye instead of by guess.
# Run ft_data/make_logs.py first.   uv run python w11/show_dupes.py   or   LOW=0.7 HIGH=0.9 ...
import json
import os
from pathlib import Path

from ft_data.near_dupes import candidate_pairs, minhash, similarity
from ft_data.scrub import scrub

LOW, HIGH = float(os.getenv("LOW", "0.6")), float(os.getenv("HIGH", "0.7"))   # just under NEAR
RAW = Path(__file__).resolve().parent.parent / "ft_data" / "raw_logs.jsonl"

rows = [json.loads(line) for line in RAW.open()][:400]                 # a slice keeps it quick
texts = [scrub(r["message"], r["customer_name"]) for r in rows]
sigs = [minhash(t) for t in texts]
pairs = sorted(((similarity(sigs[a], sigs[b]), a, b) for a, b in candidate_pairs(sigs)), reverse=True)
shown, seen = [], set()
for s, a, b in pairs:
    key = frozenset((texts[a], texts[b]))
    if LOW <= s < HIGH and len(key) == 2 and key not in seen:
        seen.add(key)
        shown.append((s, a, b))
for s, a, b in shown[:4]:
    print(f"{s:.2f}  {texts[a][:72]!r}\n      {texts[b][:72]!r}")
print(f"{sum(s >= 0.7 for s, _, _ in pairs)} pairs at 0.7 or above in the first {len(rows)} tickets")
