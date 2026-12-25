# w10/redact.py: mask card numbers and emails in log lines. Reads stdin, writes the masked lines to stdout.
# Run: uv run python w10/redact.py < app.log      (or pipe one line in with echo)
import sys

from w10.pii import mask_pii

total = 0
for line in sys.stdin:
    masked, cards = mask_pii(line)
    total += cards
    sys.stdout.write(masked)
print(f"masked {total} card number(s)", file=sys.stderr)
