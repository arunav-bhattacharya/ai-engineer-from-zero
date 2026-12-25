# w03/stream_server.py: the chat of the shop as a small server, before and after the change
#   uv run uvicorn stream_server:app --app-dir w03 --port 8000    # needs the local model; no key, no cost
import json

from fastapi import FastAPI
from fastapi.responses import StreamingResponse
from openai import AsyncOpenAI

app = FastAPI()
client = AsyncOpenAI(base_url="http://localhost:11434/v1", api_key="ollama")


async def ask(q, stream=False):
    return await client.chat.completions.create(
        model="qwen3.5:4b", stream=stream, reasoning_effort="none", max_tokens=400,
        messages=[{"role": "user", "content": q}])


@app.get("/wait")  # before: the full answer at one time
async def wait(q: str):
    answer = await ask(q)
    return {"text": answer.choices[0].message.content}


@app.get("/chat")  # after: each piece at once
async def chat(q: str):
    events = await ask(q, stream=True)

    async def pieces():
        reason = None
        async for e in events:
            if not e.choices:
                continue
            reason = e.choices[0].finish_reason or reason
            if e.choices[0].delta.content:
                yield "data: " + json.dumps({"text": e.choices[0].delta.content}) + "\n\n"
        yield "event: done\ndata: " + json.dumps({"reason": reason}) + "\n\n"

    return StreamingResponse(pieces(), media_type="text/event-stream")
