# w10/tracer.py: a tiny tracer. Each decorated call writes one span as a JSON line.
# Names follow the OpenTelemetry GenAI conventions, which are still marked "Development" and may change.
import functools
import json
import time
import uuid
from contextvars import ContextVar
from pathlib import Path

TRACE_FILE = Path(__file__).parent / "traces.jsonl"     # w10/traces.jsonl, wherever you run from
MAX_FIELD = 300     # keep spans small: cut long inputs and outputs
# Example prices in dollars per million tokens (input, output). Check the provider's pricing page.
PRICES = {"qwen3.5:4b": (0.0, 0.0), "claude-haiku-5-5": (0.10, 0.50), "claude-sonnet-5-5": (2.00, 10.00)}

_current = ContextVar("current_span", default=None)     # the span we are inside right now


def _short(value):
    text = value if isinstance(value, str) else json.dumps(value, default=str)
    return text[:MAX_FIELD]


def traced(operation):
    """Decorator. operation is 'invoke_agent', 'retrieval', 'execute_tool' or 'chat'.
    A 'chat' function may return plain text, or a dict with text, provider, model, tokens_in, tokens_out."""
    def wrap(fn):
        @functools.wraps(fn)
        def inner(*args, **kwargs):
            parent = _current.get()
            span = {"trace_id": parent["trace_id"] if parent else uuid.uuid4().hex[:12],
                    "span_id": uuid.uuid4().hex[:8], "parent_id": parent["span_id"] if parent else None,
                    "name": f"{operation} {fn.__name__}", "start": time.time(),
                    "attributes": {"gen_ai.operation.name": operation},
                    "input": _short({"args": args, "kwargs": kwargs})}
            if operation == "execute_tool":
                span["attributes"]["gen_ai.tool.name"] = fn.__name__
            token = _current.set(span)
            t0 = time.perf_counter()
            try:
                result = fn(*args, **kwargs)
                span["status"] = "ok"
                span["output"] = _short(result["text"] if isinstance(result, dict) else result)
                if operation == "chat" and isinstance(result, dict):
                    model, t_in, t_out = result["model"], result["tokens_in"], result["tokens_out"]
                    p_in, p_out = PRICES.get(model, (0.0, 0.0))
                    span["name"] = f"chat {model}"          # the convention: "{operation} {model}"
                    span["attributes"].update({
                        "gen_ai.provider.name": result["provider"], "gen_ai.request.model": model,
                        "gen_ai.usage.input_tokens": t_in, "gen_ai.usage.output_tokens": t_out,
                        "cost_usd": round((t_in * p_in + t_out * p_out) / 1_000_000, 6)})  # our own field
                return result
            except Exception as e:
                span["status"] = "error"
                span["attributes"]["error.type"] = type(e).__name__
                raise
            finally:
                span["ms"] = round((time.perf_counter() - t0) * 1000, 1)
                _current.reset(token)
                with open(TRACE_FILE, "a", encoding="utf-8") as f:
                    f.write(json.dumps(span) + "\n")
        return inner
    return wrap
