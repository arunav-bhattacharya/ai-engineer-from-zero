# w11/make_bill.py
# Draw a FAKE utility bill to test with. Needs Pillow: uv add pillow
# Only the last 4 digits of any number appear, as on a real statement you would accept.
from pathlib import Path

from PIL import Image, ImageDraw

LINES = [
    "CITY POWER CO (FAKE)",
    "Account     ****4821",
    "Bill date   2026-12-02",
    "Due date    2026-12-20",
    "Amount due  $84.20",
    "Autopay     OFF",
]
img = Image.new("RGB", (900, 560), "white")
draw = ImageDraw.Draw(img)
for i, line in enumerate(LINES):
    draw.text((60, 50 + i * 80), line, fill="black", font_size=40)
out = Path(__file__).parent / "bill.png"
img.save(out)
print("saved w11/bill.png", img.size)
