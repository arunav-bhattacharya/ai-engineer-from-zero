# w10/app.py (w10d8 version): your upgraded RAG bot behind HTTP, now with sources, threads and feedback.
# Needs FastAPI 0.135.0 or newer and the rag/ index (uv run python -m rag.ingest).
# Run from the repo root: uv run uvicorn w10.app:app --host 127.0.0.1 --port 8000
import asyncio
import json
import logging
import os
import re
import time
import uuid
from collections.abc import AsyncIterable
from pathlib import Path
from typing import Literal

import anthropic
from fastapi import FastAPI, HTTPException
from fastapi.sse import EventSourceResponse, ServerSentEvent
from openai import AsyncOpenAI
from pydantic import BaseModel, Field

import llm  # the course switch: LLM_PROVIDER, LLM_MODEL and the key prompt live there
from w10.pii import mask_pii

PROVIDER = llm.PROVIDER                             # "ollama" (the default, no key) or "claude" (your own key); "lmstudio" also works
if PROVIDER not in ("ollama", "lmstudio", "claude"):
    raise SystemExit("w10/app.py serves LLM_PROVIDER=ollama, lmstudio or claude.")
MODEL = os.getenv("LLM_MODEL") or llm.MODELS[PROVIDER]       # qwen3.5:4b on Ollama
OLLAMA_URL = llm.local_url()   # OLLAMA_URL with or without /v1 (LM Studio with LLM_PROVIDER=lmstudio); search uses the same address
REFUSAL = "I don't know based on the Acme BillPay docs."     # the same sentence as rag/grounded.py
SYSTEM = ("You answer questions about Acme BillPay, a fake bill-payment product, using ONLY the numbered "
          f"sources. End each sentence with its source number, like [1]. If the sources do not answer "
          f"the question, reply exactly: {REFUSAL}")
LOW_SCORE = 0.6          # best match under this: the UI warns that the answer may be weak. Tune it.
HISTORY_TURNS = 6        # messages kept per thread
TIMEOUT = 30.0
LOG_DIR = Path(os.getenv("BOT_LOG_DIR", Path(__file__).parent))     # w10/ on your Mac; tests use a temp folder
TRACE_FILE = "traces.jsonl"          # same file and span shape as tracer.py (w10d1)
FEEDBACK_FILE = "feedback.jsonl"     # one line per thumbs up or down, keyed by trace_id
EVENTS_FILE = "events.jsonl"         # quiet UI signals (stop, regenerate, copy), keyed by trace_id

log = logging.getLogger("uvicorn.error")
ollama = AsyncOpenAI(base_url=OLLAMA_URL, api_key="ollama", timeout=TIMEOUT, max_retries=1)
# llm.api_key reads ANTHROPIC_API_KEY or asks for it, hidden. No line here prints or saves it.
claude = anthropic.AsyncAnthropic(api_key=llm.api_key("claude"), timeout=TIMEOUT,
                                  max_retries=2) if PROVIDER == "claude" else None
THREADS: dict[str, list] = {}        # thread id -> recent messages. In memory: lost on restart.
app = FastAPI()


class Ask(BaseModel):
    question: str = Field(min_length=1, max_length=2000)
    thread_id: str | None = Field(default=None, max_length=40)


class Feedback(BaseModel):
    trace_id: str = Field(min_length=1, max_length=40)
    thread_id: str | None = Field(default=None, max_length=40)
    score: int = Field(ge=0, le=1)                        # st.feedback("thumbs"): 0 = down, 1 = up
    comment: str = Field(default="", max_length=500)


class UiEvent(BaseModel):
    trace_id: str = Field(min_length=1, max_length=40)
    thread_id: str | None = Field(default=None, max_length=40)
    event: Literal["stop", "regenerate", "copy"]


async def tokens(messages):
    """Yield the reply piece by piece (the same code as w10d6, now taking messages)."""
    if PROVIDER == "claude":
        async with claude.messages.stream(model=MODEL, max_tokens=512,
                                          system=SYSTEM, messages=messages) as stream:
            async for text in stream.text_stream:
                yield text
        return
    stream = await ollama.chat.completions.create(       # reasoning_effort="none": no thinking, as in llm.py
        model=MODEL, messages=[{"role": "system", "content": SYSTEM}] + messages, stream=True,
        reasoning_effort="none")
    try:
        async for chunk in stream:
            if chunk.choices and chunk.choices[0].delta.content:
                yield chunk.choices[0].delta.content
    finally:
        await stream.close()     # done, or the caller left: stop generating (and paying)


STOP_WORDS = {"what", "when", "where", "which", "does", "with", "that", "this", "have", "your", "from", "about"}


def keeps_words(question, rewrite):
    """True if the rewrite still holds each content word of the question (4 letters or more; 5-letter prefixes, so
    "weekends" matches "weekend"). On our test Mac, qwen3.5:4b rewrote "Who won the 1998 football World Cup?" after
    two AutoPay turns into an AutoPay question, 3 times of 3. This check keeps the question of the user."""
    def words(text):
        return {w[:5] for w in re.findall(r"[a-z0-9]+", text.lower()) if len(w) >= 4 and w not in STOP_WORDS}
    return words(question) <= words(rewrite)


def search(question, history):
    """Search of the upgraded RAG bot: follow-up rewrite, permission filter, gate 1. Imported here, so tests can load
    this file without an index (w10d9)."""
    from rag.acl import CUSTOMER, allowed_for
    from rag.grounded import gate1
    from rag.rewrite import standalone
    search_q = standalone(history, question)
    if not keeps_words(question, search_q):       # the rewrite dropped a word of the user: search the question itself
        search_q = question
    hits, best = gate1(search_q, keep=allowed_for(CUSTOMER))
    return search_q, hits, best


async def find_sources(question, history):
    search_q, hits, best = await asyncio.to_thread(search, question, history)   # blocking code: use a thread
    sources = [{"n": n, "title": f"{h['source']} > {h['heading']}", "text": h["text"]}
               for n, h in enumerate(hits, 1)]
    return search_q, sources, best


def write_span(trace_id, thread_id, question, answer, sources, status, started, search_q=None):
    """One root span per turn, shaped like tracer.py's, so trace_view.py reads it and feedback joins on it."""
    span = {"trace_id": trace_id, "span_id": uuid.uuid4().hex[:8], "parent_id": None,
            "name": "invoke_agent ask_stream", "start": started, "status": status,
            "attributes": {"gen_ai.operation.name": "invoke_agent", "thread_id": thread_id,
                           "search_query": (search_q or question)[:300], "retrieved": [s["title"] for s in sources]},
            "input": question[:300], "output": answer[:300], "ms": round((time.time() - started) * 1000, 1)}
    with open(LOG_DIR / TRACE_FILE, "a", encoding="utf-8") as f:
        f.write(json.dumps(span) + "\n")


@app.get("/health")
async def health():
    return {"ok": True, "provider": PROVIDER, "model": MODEL}


@app.post("/ask/stream", response_class=EventSourceResponse)
async def ask_stream(body: Ask) -> AsyncIterable[ServerSentEvent]:
    trace_id = uuid.uuid4().hex[:12]                  # also the request id: one id to find everything
    thread_id = body.thread_id or uuid.uuid4().hex[:12]
    history = THREADS.setdefault(thread_id, [])
    question, answer, sources, status, started = mask_pii(body.question)[0], "", [], "stopped", time.time()
    search_q = question
    yield ServerSentEvent(data={"request_id": trace_id, "trace_id": trace_id, "thread_id": thread_id},
                          event="start")
    try:
        yield ServerSentEvent(data={"text": "Searching the help docs"}, event="status")
        search_q, sources, best = await find_sources(question, history)
        if search_q != question:                      # show what the bot searched for, so a wrong rewrite is visible
            yield ServerSentEvent(data={"text": f"Searched for: {search_q}"}, event="status")
        yield ServerSentEvent(data=sources, event="sources")
        if sources:
            yield ServerSentEvent(data={"text": f"Writing from {len(sources)} sources"}, event="status")
            numbered = "\n\n".join(f"[{s['n']}] {s['text']}" for s in sources)
            msgs = [{"role": "user", "content": f"Sources:\n\n{numbered}\n\nQuestion: {search_q}"}]
            async for piece in tokens(msgs):
                answer += piece
                yield ServerSentEvent(data=piece, event="token")
        else:                                         # gate 1 refused: say so plainly, no model call
            answer = REFUSAL
            yield ServerSentEvent(data=answer, event="token")
        cited = sorted({int(n) for n in re.findall(r"\[(\d+)\]", answer)} & {s["n"] for s in sources})
        refused = REFUSAL in answer
        status = "ok"
        yield ServerSentEvent(data={"refused": refused, "cited": cited, "best_score": round(best, 3),
                                    "weak": not refused and (best < LOW_SCORE or not cited)}, event="done")
    except Exception as e:      # the status was already 200, so the error must travel as an event
        status = "error"
        log.error("request %s failed mid-stream: %r", trace_id, e)
        yield ServerSentEvent(data={"message": "The answer stopped early. Please retry.",
                                    "request_id": trace_id}, event="error")
    finally:                    # runs on success, on error, and when the user presses stop
        history += [{"role": "user", "content": question}, {"role": "assistant", "content": answer}]
        del history[:-HISTORY_TURNS]
        write_span(trace_id, thread_id, question, answer, sources, status, started, search_q)


@app.post("/ask")
async def ask(body: Ask):
    """The JSON endpoint from w10d6, now built on the same event stream."""
    out = {"answer": "", "sources": []}
    async for ev in ask_stream(body):
        if ev.event == "error":
            raise HTTPException(status_code=502, detail=f"The model failed. Please retry. ({ev.data['request_id']})")
        if ev.event == "token":
            out["answer"] += ev.data
        elif ev.event in ("start", "done"):
            out.update(ev.data)
        elif ev.event == "sources":
            out["sources"] = ev.data
    return out


def append_line(name, record):
    with open(LOG_DIR / name, "a", encoding="utf-8") as f:
        f.write(json.dumps({"ts": round(time.time()), **record.model_dump()}) + "\n")
    return {"ok": True}


@app.post("/feedback")
async def feedback(body: Feedback):
    """Thumbs up or down. The trace id links it to the trace and, later, to an eval case."""
    return append_line(FEEDBACK_FILE, body)


@app.post("/events")
async def ui_event(body: UiEvent):
    """Signals users give without meaning to, such as pressing stop. w10d10 reads them."""
    return append_line(EVENTS_FILE, body)
