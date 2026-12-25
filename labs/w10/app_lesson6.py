# w10/app_lesson6.py: the first version of w10/app.py, from w10d6, kept for reference (w10d8 grew w10/app.py).
# Needs FastAPI 0.135.0 or newer for fastapi.sse (uv add fastapi uvicorn).
# Run from the repo root: uv run uvicorn w10.app_lesson6:app --host 127.0.0.1 --port 8000
import logging
import os
import uuid
from collections.abc import AsyncIterable

import anthropic
from fastapi import FastAPI, HTTPException
from fastapi.sse import EventSourceResponse, ServerSentEvent
from openai import AsyncOpenAI
from pydantic import BaseModel, Field

import llm  # the course switch: LLM_PROVIDER, LLM_MODEL and the key prompt live there

PROVIDER = llm.PROVIDER                             # "ollama" (the default, no key) or "claude" (your own key); "lmstudio" also works
if PROVIDER not in ("ollama", "lmstudio", "claude"):
    raise SystemExit("app_lesson6.py serves LLM_PROVIDER=ollama, lmstudio or claude.")
MODEL = os.getenv("LLM_MODEL") or llm.MODELS[PROVIDER]       # qwen3.5:4b on Ollama
OLLAMA_URL = llm.local_url()   # OLLAMA_URL with or without /v1, as in the Dockerfile (LMSTUDIO_URL with LLM_PROVIDER=lmstudio)
SYSTEM = "You help users of a fake bill-payment app called Acme BillPay. Be brief."
TIMEOUT = 30.0      # seconds; the clients apply it to each read, so a stalled stream fails too

log = logging.getLogger("uvicorn.error")
ollama = AsyncOpenAI(base_url=OLLAMA_URL, api_key="ollama", timeout=TIMEOUT, max_retries=1)
# llm.api_key reads ANTHROPIC_API_KEY or asks for it, hidden. No line here prints or saves it.
claude = anthropic.AsyncAnthropic(api_key=llm.api_key("claude"), timeout=TIMEOUT,
                                  max_retries=2) if PROVIDER == "claude" else None
app = FastAPI()


class Ask(BaseModel):
    question: str = Field(min_length=1, max_length=2000)    # FastAPI answers 422 if this fails


async def tokens(question):
    """Yield the reply piece by piece from the chosen provider."""
    msgs = [{"role": "user", "content": question}]
    if PROVIDER == "claude":
        async with claude.messages.stream(model=MODEL, max_tokens=512,
                                          system=SYSTEM, messages=msgs) as stream:
            async for text in stream.text_stream:
                yield text
        return
    # reasoning_effort="none" turns thinking off. On our test Mac, with it on, the first word came 28 to 45 s late.
    stream = await ollama.chat.completions.create(
        model=MODEL, messages=[{"role": "system", "content": SYSTEM}] + msgs, stream=True,
        reasoning_effort="none")
    try:
        async for chunk in stream:
            if chunk.choices and chunk.choices[0].delta.content:
                yield chunk.choices[0].delta.content
    finally:
        await stream.close()     # we are done or the caller left: stop generating (and paying)


@app.get("/health")
async def health():
    return {"ok": True, "provider": PROVIDER, "model": MODEL}


@app.post("/ask")
async def ask(body: Ask):
    rid = uuid.uuid4().hex[:12]
    try:
        text = "".join([t async for t in tokens(body.question)])
    except Exception as e:
        log.error("request %s failed: %r", rid, e)
        raise HTTPException(status_code=502, detail=f"The model failed. Please retry. (request {rid})")
    return {"answer": text, "request_id": rid}


@app.post("/ask/stream", response_class=EventSourceResponse)
async def ask_stream(body: Ask) -> AsyncIterable[ServerSentEvent]:
    rid = uuid.uuid4().hex[:12]
    yield ServerSentEvent(data={"request_id": rid}, event="start")
    try:
        async for text in tokens(body.question):
            yield ServerSentEvent(data=text, event="token")
    except Exception as e:      # the status was already 200, so the error must travel as an event
        log.error("request %s failed mid-stream: %r", rid, e)
        yield ServerSentEvent(data={"message": "The answer stopped early. Please retry.",
                                    "request_id": rid}, event="error")
        return
    yield ServerSentEvent(raw_data="[DONE]", event="done")
