# w06/threshold_sweep.py
"""Run the cache probe at more thresholds, and print what each one costs.
Run: uv run python w06/threshold_sweep.py   (offline: toy embeddings, no model)
"""
from rag.cache_probe import AnswerCache, run

print("threshold  hits  wrong  needless misses  stale blocked  leaks")
for threshold in (1.0, 0.9, 0.8, 0.75, 0.6, 0.5):
    counts, leaks = run(AnswerCache, threshold, show=False)
    hits = counts.get("right hit", 0) + counts.get("WRONG HIT", 0)
    print(f"{threshold:9.2f}  {hits:4}  {counts.get('WRONG HIT', 0):5}  {counts.get('needless miss', 0):15}"
          f"  {counts.get('stale, blocked', 0):13}  {len(leaks):5}")
