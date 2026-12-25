"""List the lesson pages that are live, and the size of each media file.

Writes web/lessons/live.json: the lessons with a page in web/lessons (every page is public).
Writes web/lessons/sizes.json: the bytes of each mp3 and mp4 under web/lessons, by URL path. The worker uses it to answer
a Range request when the asset has no content-length, so it never reads a whole file to learn its size.
Safe to run again.
usage: python3 redo/pipeline/live_index.py
"""
import json, pathlib

REPO = pathlib.Path(__file__).resolve().parents[2]
WEB = REPO / "web"
live = sorted(p.name for p in (WEB / "lessons").iterdir() if (p / "index.html").exists())
(WEB / "lessons/live.json").write_text(json.dumps(live) + "\n")
sizes = {"/" + str(f.relative_to(WEB)): f.stat().st_size for lid in live for f in sorted((WEB / "lessons" / lid).rglob("*"))
         if f.suffix in (".mp3", ".mp4") and f.is_file()}
(WEB / "lessons/sizes.json").write_text(json.dumps(sizes, separators=(",", ":")) + "\n")

print("live lesson pages:", " ".join(live))
print("media sizes:", len(sizes))
