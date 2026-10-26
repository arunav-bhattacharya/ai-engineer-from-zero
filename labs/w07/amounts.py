# w07/amounts.py
# Domain errors in numbers: amounts and times in an answer that none of its chunks contain.
import json
import re
from pathlib import Path

OUTPUTS = Path(__file__).parent.parent / "evals" / "outputs.jsonl"
NUMBER = re.compile(r"\$?\d[\d,]*")   # $30, 8, 5,000

flagged = 0
for row in map(json.loads, OUTPUTS.open(encoding="utf-8")):
    answer = re.sub(r"\[\d+\]", "", row["answer"])            # drop citation markers like [1]
    context = " ".join(c["text"] for c in row["chunks"])
    missing = [n for n in NUMBER.findall(answer) if n not in context]
    if missing:
        flagged += 1
        print(f"{row['question'][:50]:50}  run {row['run']}  not in chunks: {missing}")
print(f"\n{flagged} answers state a number their chunks do not contain")
