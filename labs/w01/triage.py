# w01/triage.py
# Tuesday of the sample week: group the failure notes of the past seven days and find the biggest type.
from collections import Counter

# Config: one note per line, "type | what you saw". All fake.
NOTES = """
wrong doc | refund question answered from the autopay page
wrong doc | cutoff question answered from the statements page
wrong number | said the late fee is 35 dollars (docs say 25)
too long | five paragraphs for a yes or no question
wrong doc | fee question answered from the refunds page
made up | promised a fee waiver that no policy offers
wrong number | gave the cutoff as 6 pm (docs say 5 pm Eastern)
wrong doc | dispute question answered from the autopay page
"""

notes = [line.split(" | ") for line in NOTES.strip().splitlines()]
counts = Counter(kind for kind, _ in notes)
for kind, n in counts.most_common():
    print(f"{n}  {kind}")
top, n = counts.most_common(1)[0]
print(f"\nThis week's focus: '{top}' ({n} of {len(notes)} notes)")
