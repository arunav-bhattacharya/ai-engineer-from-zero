# w11/leak_check.py
# Before you trust a score, check the test set for rows too close to training rows (word overlap).
#   uv run python w11/leak_check.py          PLANT=3 uv run python w11/leak_check.py   (plant a leak)
import json
import os
import re
from pathlib import Path

DATA = Path(__file__).resolve().parent.parent / "ft_data"
CUTOFF = 0.6                             # word overlap (Jaccard) at or above this counts as a leak


def texts(name):
    return [json.loads(line)["messages"][1]["content"] for line in (DATA / name).open()]


def overlap(a, b):
    a, b = set(re.findall(r"[a-z']+", a.lower())), set(re.findall(r"[a-z']+", b.lower()))
    return len(a & b) / len(a | b)


train, test = texts("train.jsonl"), texts("test.jsonl")
train += test[: int(os.getenv("PLANT", "0"))]          # copy a few test rows into train, as a leak would
pairs = sorted((max((overlap(t, s), s) for s in train) + (t,) for t in test), reverse=True)
print(f"{sum(p[0] >= CUTOFF for p in pairs)} of {len(test)} test rows overlap a training row by {CUTOFF:.0%}+")
for score, near, t in pairs[:3]:
    print(f"  {score:.2f}  test: {t!r}\n        train: {near!r}")
