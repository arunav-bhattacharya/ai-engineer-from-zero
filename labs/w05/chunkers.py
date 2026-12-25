# w05/chunkers.py
"""Two ways to chunk the same doc: fixed size with overlap, and by headings.
Run: uv run python w05/chunkers.py                          (the sample below, no model needed)
     uv run python w05/chunkers.py w05/sample_docs/disputes.md   (any markdown file)
"""
import sys
from pathlib import Path

SIZE = 25      # words per fixed-size chunk
OVERLAP = 5    # words repeated from the previous chunk

SAMPLE = """# AutoPay
## Turning AutoPay on
Go to Settings > AutoPay and pick a bank account. AutoPay starts with your next statement.
## When AutoPay runs
AutoPay runs 2 days before the due date. If that day is a weekend or holiday, it runs the business day before.
## Turning AutoPay off
Turn it off at least 3 days before the due date. If you turn it off later, the next AutoPay may still run.
"""
if len(sys.argv) > 1:
    SAMPLE = Path(sys.argv[1]).read_text(encoding="utf-8")


def fixed_size(text, size=SIZE, overlap=OVERLAP):
    """Cut every `size` words. Each chunk repeats the last `overlap` words of the one before."""
    words = text.split()
    step = size - overlap
    return [" ".join(words[i:i + size]) for i in range(0, max(len(words) - overlap, 1), step)]


def by_headings(text):
    """One chunk per '## ' section, prefixed with 'Doc title > Heading'."""
    title, heading, body, chunks = "", "", [], []
    for line in text.splitlines() + ["## END"]:   # the fake last heading flushes the final section
        if line.startswith("# "):
            title = line[2:].strip()
        elif line.startswith("## "):
            if body:
                chunks.append(f"{title} > {heading}\n" + " ".join(body))
            heading, body = line[3:].strip(), []
        elif line.strip():
            body.append(line.strip())
    return chunks


for name, chunks in [("FIXED SIZE + OVERLAP", fixed_size(SAMPLE)), ("BY HEADINGS", by_headings(SAMPLE))]:
    print(f"\n=== {name}: {len(chunks)} chunks ===")
    for n, chunk in enumerate(chunks, 1):
        print(f"[{n}] {chunk}\n")
