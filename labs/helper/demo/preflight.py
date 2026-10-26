# helper/demo/preflight.py
"""Check a recording before you upload it: the size limit, the file type, and the tape for keys and cards.
Run from the repo root: uv run python helper/demo/preflight.py helper/demo/demo.gif
"""
import re
import sys
from pathlib import Path

HERE = Path(__file__).parent
LIMIT_MB = 10            # GitHub: images, GIFs and (on free plans) videos up to 10 MB
VIDEO = {".mp4", ".mov", ".webm"}
KEY = re.compile(r"sk-ant-[\w-]{10,}|sk-[\w-]{20,}|AKIA[0-9A-Z]{16}|_KEY=\S")
CARD = re.compile(r"(?<!\d)(?:\d[ -]?){12,18}\d(?!\d)")
SAFE_CARDS = {"4242424242424242"}           # Stripe's public test number is fine on screen

media = Path(sys.argv[1]) if len(sys.argv) > 1 else HERE / "demo.gif"
problems = []
size_mb = media.stat().st_size / 1e6
if size_mb > LIMIT_MB:
    problems.append(f"{media.name} is {size_mb:.1f} MB; GitHub takes {LIMIT_MB} MB. Shorten it or lower the size.")
if media.suffix not in VIDEO | {".gif", ".png"}:
    problems.append(f"{media.suffix}: use .gif for the README, or .mp4 (H.264), .mov or .webm for video")
for script in HERE.glob("*.tape"):           # the script is text, so it can be scanned; the pixels cannot
    for n, line in enumerate(script.read_text(encoding="utf-8").splitlines(), 1):
        if KEY.search(line):
            problems.append(f"{script.name}:{n} looks like a key. Remove it and rotate that key.")
        for m in CARD.finditer(line):
            if re.sub(r"\D", "", m.group()) not in SAFE_CARDS:
                problems.append(f"{script.name}:{n} has a card-like number")
print("\n".join(f"FIX  {p}" for p in problems) or f"OK  {media.name}, {size_mb:.1f} MB, scripts clean")
print("Still watch it once yourself: no notifications, no real names, no .env on screen.")
sys.exit(1 if problems else 0)
