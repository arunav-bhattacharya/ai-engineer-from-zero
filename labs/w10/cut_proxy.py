# w10/cut_proxy.py: stand between w10/app_lesson6.py and Ollama, and cut each streamed answer after CUT_AFTER chunks.
# It gives you a model that fails halfway, after the 200, on your own Mac. No key, no paid call.
# Run from the repo root, in three tabs:
#   uv run uvicorn w10.cut_proxy:app --host 127.0.0.1 --port 8002
#   OLLAMA_URL=http://localhost:8002/v1 uv run uvicorn w10.app_lesson6:app --host 127.0.0.1 --port 8001
#   BOT_API=http://localhost:8001 uv run python w10/client.py
import os

import httpx
from fastapi import FastAPI, Request
from fastapi.responses import StreamingResponse

import llm

UPSTREAM = os.getenv("UPSTREAM") or llm.local_root()          # Ollama (LM Studio with LLM_PROVIDER=lmstudio)
CUT_AFTER = int(os.getenv("CUT_AFTER", "8"))                    # data chunks that get through

app = FastAPI()
client = httpx.AsyncClient(base_url=UPSTREAM, timeout=60)


async def cut(lines, limit):
    """Pass the SSE lines through, and raise after `limit` data lines, as a dropped model connection does."""
    n = 0
    async for line in lines:
        if line.startswith("data:"):
            n += 1
            if n > limit:
                raise ConnectionAbortedError(f"cut_proxy: cut after {limit} chunks")
        yield line + "\n"


@app.post("/v1/chat/completions")
async def chat(request: Request):
    req = client.build_request("POST", "/v1/chat/completions", content=await request.body(),
                               headers={"content-type": "application/json"})
    upstream = await client.send(req, stream=True)

    async def body():
        try:
            async for piece in cut(upstream.aiter_lines(), CUT_AFTER):
                yield piece
        finally:
            await upstream.aclose()     # stop the model too

    return StreamingResponse(body(), status_code=upstream.status_code,
                             media_type=upstream.headers.get("content-type"))
