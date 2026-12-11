"""List the lesson pages that are live.

Writes web/redo/live.json (the lessons with a page in web/redo, behind the sign-in) and web/redo/free.json (the free ones,
public: the worker serves their pages to anyone).
Safe to run again.
usage: python3 redo/pipeline/live_index.py
"""
import json, pathlib, re

REPO = pathlib.Path(__file__).resolve().parents[2]
WEB = REPO / "web"
FREE = re.compile(r"^(w00s?|pyd\d+)$")   # the free lessons: the setup lesson, the whole map and the Python appendix
live = sorted(p.name for p in (WEB / "redo").iterdir() if (p / "index.html").exists())
(WEB / "redo/live.json").write_text(json.dumps(live) + "\n")
(WEB / "redo/free.json").write_text(json.dumps([l for l in live if FREE.match(l)]) + "\n")

print("live redo pages:", " ".join(live))
