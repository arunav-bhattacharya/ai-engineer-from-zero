"""List the lesson pages that are live.

Writes web/redo/live.json: the lessons with a page in web/redo (every page is public).
Safe to run again.
usage: python3 redo/pipeline/live_index.py
"""
import json, pathlib

REPO = pathlib.Path(__file__).resolve().parents[2]
WEB = REPO / "web"
live = sorted(p.name for p in (WEB / "redo").iterdir() if (p / "index.html").exists())
(WEB / "redo/live.json").write_text(json.dumps(live) + "\n")

print("live redo pages:", " ".join(live))
