# w09/story.py: one request's whole story from the audit log, in order.
# Run: uv run python w09/story.py            (the latest request)   or   ... w09/story.py APR-1234abcd
import json
import sys
from pathlib import Path

rows = [json.loads(line) for line in (Path(__file__).parent / "audit.jsonl").read_text().splitlines()]
rid = sys.argv[1] if len(sys.argv) > 1 else rows[-1]["request_id"]
for r in (r for r in rows if r["request_id"] == rid):
    who = r.get("approver") or r.get("user_id") or ""
    print(f"{r['event']:<9} {who:<6} {r.get('reason') or r.get('result') or r.get('digest') or ''}")
