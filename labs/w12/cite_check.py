# w12/cite_check.py
"""Check the citations in your newest policy turns: does each cited id exist in the index, and was it retrieved?
Run from the repo root after a policy question: uv run python w12/cite_check.py   (or: ... w12/cite_check.py 5)
"""
import json
import sys
from pathlib import Path

ROOT = Path(__file__).parent.parent
TRACES = ROOT / "helper" / "data" / "traces.jsonl"
CHUNKS = {c["id"]: c for c in json.loads((ROOT / "rag" / "index" / "chunks.json").read_text(encoding="utf-8"))}
LAST = int(sys.argv[1]) if len(sys.argv) > 1 else 3

turns = [t for t in map(json.loads, TRACES.read_text(encoding="utf-8").splitlines()) if t.get("route") == "policy"]
for t in turns[-LAST:]:
    print(f"\n{t['message']!r}  note: {t['note']}")
    if not t["sources"]:
        print(f"  no citation: the helper refused ({len(t['retrieved'])} chunks were retrieved)")
    for cid in t["sources"]:
        chunk = CHUNKS.get(cid)
        where = f"{chunk['source']} > {chunk['heading']}" if chunk else "NOT IN THE INDEX"
        print(f"  {cid:<24} {'retrieved' if cid in t['retrieved'] else 'NOT RETRIEVED':<14} {where}")
