# helper/trace.py
"""One JSON line per turn, from day one, in helper/data/traces.jsonl. Week 13 grows this into full spans.
Imported by helper/main.py. Read the newest line with: tail -n 1 helper/data/traces.jsonl
"""
import json
import os
import re
import time
import uuid
from pathlib import Path

TRACE_FILE = os.getenv("HELPER_TRACE", str(Path(__file__).parent / "data" / "traces.jsonl"))
MAX_TEXT = 300                                            # keep lines small
CARD = re.compile(r"(?<!\d)(?:\d[ -]?){12,18}\d(?!\d)")   # rough card-number shape; Week 13 adds a Luhn check


def clean(value):
    if isinstance(value, list):
        return [clean(v) for v in value]
    if not isinstance(value, str):
        return value
    value = CARD.sub("[CARD]", value)                     # never write a card number to a log
    return value if len(value) <= MAX_TEXT else value[:MAX_TEXT] + "..."


def write(**fields):
    """Append one line. Reads TRACE_FILE when called, so the evals can send their turns elsewhere."""
    row = {"ts": round(time.time(), 3), "turn_id": uuid.uuid4().hex[:12], **fields}
    Path(TRACE_FILE).parent.mkdir(parents=True, exist_ok=True)
    with open(TRACE_FILE, "a", encoding="utf-8") as f:
        f.write(json.dumps({k: clean(v) for k, v in row.items()}, default=str) + "\n")
    return row["turn_id"]
