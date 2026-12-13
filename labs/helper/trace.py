# helper/trace.py
"""Every step of a turn becomes a span, written as one JSON line in helper/data/traces.jsonl.
A turn is a tree: one root span, plus a child span per guard, model call, retrieval and tool call.
Span names follow the OpenTelemetry GenAI conventions, which are still marked "Development".
Read them with: uv run python -m helper.trace_view
Also send them to Phoenix (make up first): HELPER_OTLP=http://localhost:6006/v1/traces
"""
import json
import os
import re
import time
import uuid
from contextlib import contextmanager, nullcontext
from contextvars import ContextVar
from pathlib import Path

TRACE_FILE = os.getenv("HELPER_TRACE", str(Path(__file__).parent / "data" / "traces.jsonl"))
CAPTURE = os.getenv("HELPER_TRACE_CONTENT", "0") == "1"   # prompt and reply text: off unless you opt in
OTLP = os.getenv("HELPER_OTLP")                           # where to export spans over OTLP/HTTP, if anywhere
MAX_TEXT = 300                                            # keep lines small
CARD = re.compile(r"(?<!\d)(?:\d[ -]?){12,18}\d(?!\d)")   # rough on purpose: in a log, over-masking is cheap
EMAIL = re.compile(r"[\w.+-]+@[\w-]+(?:\.[\w-]+)+")
PHONE = re.compile(r"(?<![\d-])(?:\+?1[ .-]?)?\(?\d{3}\)?[ .-]?\d{3}[ .-]?\d{4}(?![\d-])")
IDS = ("trace_id", "span_id", "parent_id", "turn_id")     # hex ids can hold 13 digits in a row: never mask them
_current = ContextVar("current_span", default=None)       # the span we are inside right now
_calls = ContextVar("turn_calls", default=None)           # every model call of this turn, for the cost report
_otel = None
if OTLP:                                                  # needs: uv add opentelemetry-sdk opentelemetry-exporter-otlp-proto-http
    import atexit

    from opentelemetry.exporter.otlp.proto.http.trace_exporter import OTLPSpanExporter
    from opentelemetry.sdk.resources import Resource
    from opentelemetry.sdk.trace import TracerProvider
    from opentelemetry.sdk.trace.export import BatchSpanProcessor

    _provider = TracerProvider(resource=Resource.create({"service.name": "bill-pay-helper",
                                                         "openinference.project.name": "bill-pay-helper"}))
    _provider.add_span_processor(BatchSpanProcessor(OTLPSpanExporter(endpoint=OTLP)))
    atexit.register(_provider.shutdown)                   # send the last spans before the process exits
    _otel = _provider.get_tracer("bill-pay-helper")


def clean(value):
    if isinstance(value, list):
        return [clean(v) for v in value]
    if not isinstance(value, str):
        return value
    value = CARD.sub("[CARD]", value)                     # never write a card number to a log
    value = PHONE.sub("[PHONE]", EMAIL.sub("[EMAIL]", value))   # nor an email address or a phone number
    return value if len(value) <= MAX_TEXT else value[:MAX_TEXT] + "..."


def _append(row):
    out = {k: ({a: clean(v) for a, v in row["attrs"].items()} if k == "attrs" else v if k in IDS else clean(v))
           for k, v in row.items()}
    Path(TRACE_FILE).parent.mkdir(parents=True, exist_ok=True)   # reads TRACE_FILE now, so evals can move it
    with open(TRACE_FILE, "a", encoding="utf-8") as f:
        f.write(json.dumps(out, default=str) + "\n")
    return out


@contextmanager
def span(name, **attrs):
    """with trace.span("chat qwen3.5:4b", step="router") as a: ... then a["key"] = value as you learn it."""
    parent = _current.get()
    op, _, target = name.partition(" ")                    # "{operation} {name}", as OTel names spans
    if op in ("invoke_agent", "chat", "execute_tool"):
        attrs.setdefault("gen_ai.operation.name", op)
    if op == "chat":
        attrs.setdefault("gen_ai.request.model", target)
    with _otel.start_as_current_span(name) if _otel else nullcontext() as ot:
        ctx = ot.get_span_context() if ot else None       # with OTLP on, reuse its ids so Phoenix shows the same ones
        s = {"trace_id": parent["trace_id"] if parent else (f"{ctx.trace_id:032x}" if ctx else uuid.uuid4().hex),
             "span_id": f"{ctx.span_id:016x}" if ctx else uuid.uuid4().hex[:16],
             "parent_id": parent["span_id"] if parent else None,
             "name": name, "start": round(time.time(), 3), "status": "ok", "attrs": dict(attrs)}
        token = _current.set(s)
        calls = _calls.set([]) if parent is None else None    # a root span starts a new list of calls
        t0 = time.perf_counter()
        try:
            yield s["attrs"]
        except Exception as e:
            s["status"] = "error"
            s["attrs"]["error.type"] = type(e).__name__
            raise
        finally:
            s["ms"] = round((time.perf_counter() - t0) * 1000, 1)
            _current.reset(token)
            if op == "chat" and _calls.get() is not None:   # the screen, each retry and each repair count
                a = s["attrs"]
                _calls.get().append({"model": a.get("gen_ai.request.model"), "step": a.get("step"),
                                     "failed": s["status"] == "error" or "error.type" in a,
                                     "tokens_in": a.get("gen_ai.usage.input_tokens"),
                                     "tokens_out": a.get("gen_ai.usage.output_tokens")})
            if calls is not None:
                _calls.reset(calls)
            row = _append(s)
            if ot:                                        # the same masked facts go to the backend
                ot.set_attributes({k: v for k, v in row["attrs"].items() if v not in (None, [], "")})


def content(attrs, key, text):
    """Record prompt, reply or tool-argument text only when capture is on."""
    if CAPTURE:
        attrs[key] = text


def calls():
    """The model calls of the current turn so far. helper/spend.py prices them."""
    return list(_calls.get() or [])


def trace_id():
    s = _current.get()
    return s["trace_id"] if s else None


def write(**fields):
    """A one-off event, such as an approval. Joins the current trace if there is one."""
    row = {"ts": round(time.time(), 3), "turn_id": uuid.uuid4().hex[:12], "trace_id": trace_id(), **fields}
    _append(row)
    return row["turn_id"]
