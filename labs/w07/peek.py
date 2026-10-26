# w07/peek.py
# Five random saved outputs, short enough to read in a minute. Run it twice for a different five.
import json
import random
from pathlib import Path

OUTPUTS = Path(__file__).parent.parent / "evals" / "outputs.jsonl"

rows = [json.loads(line) for line in OUTPUTS.open(encoding="utf-8") if line.strip()]
for row in random.sample(rows, 5):
    print(f"Q: {row['question']}   (run {row['run']})")
    print(f"A: {row['answer'][:160]}")
    print(f"   cited: {'; '.join(row['cited']) or 'none'}\n")
