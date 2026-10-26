# w11/inspect_set.py
# Look before you train: labels, lengths and how many different wordings a chat-format set has.
#   uv run python w11/inspect_set.py ft_data/train.jsonl
import json
import re
import sys
from collections import Counter

PATH = sys.argv[1] if len(sys.argv) > 1 else "ft_data/train.jsonl"
rows = [json.loads(line)["messages"] for line in open(PATH)]
texts = [m[1]["content"] for m in rows]
labels = Counter(m[-1]["content"] for m in rows)
lengths = sorted(len(t.split()) for t in texts)
# A rough wording count: the message with numbers, days and billers blanked out.
blank = re.compile(r"\d+|\b(power|water|phone|internet|gas|insurance|credit card|rent|cable|electric|gym|"
                   r"friday|tomorrow|payday|next monday|the 1st|the 15th|the 3rd|tuesday)\b", re.I)
shapes = Counter(blank.sub("_", t.lower()) for t in texts)

print(f"{PATH}: {len(rows)} rows")
print("labels:", dict(sorted(labels.items())))
print(f"words per message: min {lengths[0]}, median {lengths[len(lengths) // 2]}, max {lengths[-1]}")
print(f"different wordings: about {len(shapes)}; the most common:")
for shape, n in shapes.most_common(3):
    print(f"  {n:3}x {shape}")
