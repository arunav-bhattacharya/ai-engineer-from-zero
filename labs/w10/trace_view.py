# w10/trace_view.py: print each trace in w10/traces.jsonl as a tree, with token and cost totals.
# Run: uv run python w10/trace_view.py
import json
from collections import defaultdict

from w10.tracer import TRACE_FILE

spans = [json.loads(line) for line in open(TRACE_FILE, encoding="utf-8")]
traces = defaultdict(list)
for s in spans:
    traces[s["trace_id"]].append(s)


def show(span, kids, depth=0):
    a = span["attributes"]
    extra = ""
    if "gen_ai.usage.input_tokens" in a:
        extra = f"  {a['gen_ai.usage.input_tokens']} in / {a['gen_ai.usage.output_tokens']} out  ${a['cost_usd']}"
    if span["status"] == "error":
        extra += f"  ({a.get('error.type')})"
    print(f"{'  ' * depth}{span['name']}  {span['ms']} ms  {span['status']}{extra}")
    for child in sorted(kids[span["span_id"]], key=lambda c: c["start"]):
        show(child, kids, depth + 1)


for trace_id, group in traces.items():
    kids = defaultdict(list)
    for s in group:
        kids[s["parent_id"]].append(s)
    tokens = sum(s["attributes"].get("gen_ai.usage.input_tokens", 0)
                 + s["attributes"].get("gen_ai.usage.output_tokens", 0) for s in group)
    cost = sum(s["attributes"].get("cost_usd", 0) for s in group)
    print(f"\ntrace {trace_id}: {len(group)} spans, {tokens} tokens, ${cost:.6f}")
    for root in kids[None]:
        show(root, kids)
