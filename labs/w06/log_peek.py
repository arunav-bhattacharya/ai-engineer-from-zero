# w06/log_peek.py
"""Show the last few turns of rag/log.jsonl as one line each.
Run: uv run python w06/log_peek.py 5
"""
import json
import sys
from pathlib import Path

LOG = Path(__file__).parent.parent / "rag" / "log.jsonl"
for line in LOG.read_text(encoding="utf-8").splitlines()[-(int(sys.argv[1]) if len(sys.argv) > 1 else 5):]:
    t = json.loads(line)
    rewrite = "" if t["search"] == t["question"] else f" -> {t['search']!r}"
    print(f"{t['seconds']:5.2f}s rerank={t['rerank']!s:5} cos={t['best_cos']:.2f} {t['note'][:22]:22} "
          f"{t['question']!r}{rewrite} cited={t['cited']}")
