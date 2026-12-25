# w13/span_demo.py
"""Three nested spans and one error, with no model at all, so you can watch how a span tree is built.
Run from the repo root, with its own trace file so your real traces stay clean:
  HELPER_TRACE=w13/demo_traces.jsonl uv run python w13/span_demo.py
  HELPER_TRACE=w13/demo_traces.jsonl uv run python -m helper.trace_view
"""
import time

from helper import trace

with trace.span("invoke_agent demo", user_id="u-100") as root:      # 1. the root opens first
    with trace.span("chat fake-model", step="router") as a:          # 2. a child finds its parent by itself
        time.sleep(0.05)
        a["route"] = "account"                                       # facts are added as you learn them
    with trace.span("execute_tool lookup", **{"gen_ai.tool.name": "lookup"}) as a:
        time.sleep(0.12)
        a["is_error"] = False
    try:
        with trace.span("chat fake-model", step="answer"):
            raise TimeoutError("the model took too long")            # the span records the error type...
    except TimeoutError:
        root["note"] = "answer timed out"                            # ...and the exception carries on
print(f"Wrote 4 spans to {trace.TRACE_FILE}. The root's line comes last, because it closes last.")
