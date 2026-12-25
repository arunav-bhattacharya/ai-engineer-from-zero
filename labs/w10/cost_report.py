# w10/cost_report.py: read the w10/traces.jsonl from w10d1, show where the tokens go, and price them on each model.
# Run: uv run python w10/cost_report.py
import json
from collections import defaultdict

from w10.tracer import PRICES, TRACE_FILE

REQUESTS_PER_DAY = 10_000      # your expected traffic, for a rough monthly projection

rows = defaultdict(lambda: {"calls": 0, "in": 0, "out": 0})
requests = set()
for line in open(TRACE_FILE, encoding="utf-8"):
    span = json.loads(line)
    requests.add(span["trace_id"])          # one trace = one user request
    a = span["attributes"]
    if a.get("gen_ai.operation.name") == "chat":
        r = rows[a.get("gen_ai.request.model", "unknown")]
        r["calls"] += 1
        r["in"] += a.get("gen_ai.usage.input_tokens", 0)
        r["out"] += a.get("gen_ai.usage.output_tokens", 0)

print(f"{len(requests)} requests in the trace file")
for model, r in rows.items():
    print(f"  {model}: {r['calls']} calls, {r['in']} input tokens, {r['out']} output tokens")

tok_in = sum(r["in"] for r in rows.values()) / max(len(requests), 1)     # average per request
tok_out = sum(r["out"] for r in rows.values()) / max(len(requests), 1)
print(f"\nper request: {tok_in:.0f} input + {tok_out:.0f} output tokens. The same tokens on each model:")
for model, (p_in, p_out) in PRICES.items():
    per_request = (tok_in * p_in + tok_out * p_out) / 1_000_000
    print(f"  {model:18} ${per_request:.6f} a request, about ${per_request * REQUESTS_PER_DAY * 30:,.2f} a month")
