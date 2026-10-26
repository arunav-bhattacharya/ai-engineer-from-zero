# w06/peek_search_results.py
"""See the search_result blocks claude_cite.py would send, without calling the API (free).
Run: uv run python w06/peek_search_results.py
"""
import json

from rag.claude_cite import search_results
from rag.grounded import gate1

hits, _ = gate1("When does AutoPay run?")
print(json.dumps(search_results(hits)[:1], indent=1))   # the first block; source is your chunk id
print(f"... {len(hits)} blocks in total")
