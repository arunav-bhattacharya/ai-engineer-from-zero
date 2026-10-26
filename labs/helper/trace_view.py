# helper/trace_view.py
"""Print traces as trees, with time, tokens and cost per span. Run from the repo root:
  uv run python -m helper.trace_view               the last 3 traces
  uv run python -m helper.trace_view --problems    only traces where some step refused, failed or was blocked
  uv run python -m helper.trace_view 3f2a          one trace, by the start of its id
"""
import json
import sys
from collections import defaultdict
from pathlib import Path

from helper import trace

PRICES = {"claude-haiku-5-5": (0.10, 0.50), "claude-sonnet-5-5": (2.00, 10.00)}   # example $ per million tokens
SHOW = ("step", "route", "guard", "verdict", "tools", "kept", "note", "is_error", "error.type")


def cost(a):
    p_in, p_out = PRICES.get(a.get("gen_ai.request.model"), (0.0, 0.0))     # local models cost nothing per token
    return (a.get("gen_ai.usage.input_tokens", 0) * p_in + a.get("gen_ai.usage.output_tokens", 0) * p_out) / 1e6


def problem(s):
    a = s["attrs"]
    return s["status"] == "error" or a.get("note", "ok") != "ok" or a.get("guard") or a.get("is_error")


def show(s, kids, depth=0):
    a = s["attrs"]
    facts = [f"{k}={a[k]}" for k in SHOW if a.get(k) not in (None, "", [], False)]
    if "gen_ai.usage.input_tokens" in a:
        facts.append(f"{a['gen_ai.usage.input_tokens']}+{a['gen_ai.usage.output_tokens']} tok ${cost(a):.5f}")
    children = sorted(kids[s["span_id"]], key=lambda c: c["start"])
    slowest = max(children, key=lambda c: c["ms"], default=None)
    print(f"{'  ' * depth}{s['name']:<34} {s['ms']:>8.1f} ms  {s['status']:<5} {'  '.join(facts)}")
    for c in children:
        show(c, kids, depth + 1)
        if c is slowest and len(children) > 1:
            print(f"{'  ' * (depth + 1)}^ slowest step")


if not Path(trace.TRACE_FILE).exists():
    sys.exit(f"No traces yet in {trace.TRACE_FILE}. Ask the helper something first.")
spans = [r for r in map(json.loads, open(trace.TRACE_FILE, encoding="utf-8")) if "span_id" in r]
by_trace = defaultdict(list)
for s in spans:
    by_trace[s["trace_id"]].append(s)
ids = list(by_trace)                                     # file order = time order
args = sys.argv[1:]
if "--problems" in args:
    ids = [t for t in ids if any(problem(s) for s in by_trace[t])]
elif args:
    ids = [t for t in ids if t.startswith(args[0])]
for t in ids[-3:]:
    group, kids = by_trace[t], defaultdict(list)
    for s in group:
        kids[s["parent_id"]].append(s)
    total = sum(cost(s["attrs"]) for s in group)
    print(f"\ntrace {t[:8]}  {len(group)} spans  ${total:.5f}")
    for root in kids[None]:
        show(root, kids)
