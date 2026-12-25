# w11/bench_stream.py
# Measure TTFT, TPOT, p95 latency, throughput and goodput while load ramps up.
# Works with any OpenAI-compatible server: fake_server.py, Ollama, mlx_lm.server, vLLM or SGLang.
#   uv run python w11/bench_stream.py                                   against w11/fake_server.py
#   BASE_URL=http://localhost:11434/v1 MODEL=qwen3.5:4b LEVELS=1,2,4 uv run python w11/bench_stream.py
#   BASE_URL=http://localhost:1234/v1 MODEL=qwen/qwen3.5-4b LEVELS=1,2,4 uv run python w11/bench_stream.py   (LM Studio)
import asyncio, os, statistics, time
from openai import AsyncOpenAI

BASE_URL = os.getenv("BASE_URL", "http://localhost:8811/v1")   # mlx_lm.server: http://127.0.0.1:8080/v1
MODEL = os.getenv("MODEL", "fake-model")                       # mlx_lm.server: "default_model"
LEVELS = [int(n) for n in os.getenv("LEVELS", "1,2,4,8,16,32").split(",")]   # concurrent users
REQUESTS_PER_USER = 3
MAX_TOKENS = 64
SLO_TTFT, SLO_TPOT = 0.5, 0.05          # targets in seconds: first token in 0.5 s, then 50 ms per token
PROMPT = "Explain in two sentences why a card payment can show as pending. " * 20

client = AsyncOpenAI(base_url=BASE_URL, api_key="not-needed", max_retries=0, timeout=120)
EXTRA = {"reasoning_effort": "none"} if any(p in BASE_URL for p in (":11434", ":1234")) else {}   # qwen3.5 on Ollama or LM Studio: answer, do not think

async def one_request():
    start = time.perf_counter()
    first, chunks, usage = None, 0, None
    stream = await client.chat.completions.create(
        model=MODEL, messages=[{"role": "user", "content": PROMPT}], max_tokens=MAX_TOKENS,
        stream=True, stream_options={"include_usage": True}, **EXTRA)
    async for chunk in stream:
        if chunk.usage:
            usage = chunk.usage
        if chunk.choices and chunk.choices[0].delta.content:
            first = first or time.perf_counter()
            chunks += 1
    end = time.perf_counter()
    tokens = usage.completion_tokens if usage else chunks   # chunks are only a rough token count
    tpot = (end - first) / max(tokens - 1, 1)
    return {"ttft": first - start, "tpot": tpot, "e2e": end - start, "tokens": tokens}

async def user(results, errors):
    for _ in range(REQUESTS_PER_USER):
        try:
            results.append(await one_request())
        except Exception as e:                  # under load, count failures (429s, timeouts) too
            errors.append(type(e).__name__)

def p95(values):
    return statistics.quantiles(values, n=20)[-1] if len(values) > 1 else values[0]

async def main():
    await one_request()                         # warm up: open the connection, load the model
    print(f"{'users':>5} {'p50 ttft':>9} {'p95 ttft':>9} {'p95 tpot':>9} {'p95 e2e':>8} {'tok/s':>7} {'good/s':>7} {'ok %':>5} {'errors':>6}")
    for users in LEVELS:
        results, errors, t0 = [], [], time.perf_counter()
        await asyncio.gather(*(user(results, errors) for _ in range(users)))
        wall = time.perf_counter() - t0
        good = [r for r in results if r["ttft"] <= SLO_TTFT and r["tpot"] <= SLO_TPOT]
        ttft = [r["ttft"] for r in results]
        print(f"{users:>5} {statistics.median(ttft):>8.2f}s {p95(ttft):>8.2f}s "
              f"{p95([r['tpot'] for r in results]) * 1000:>7.0f}ms {p95([r['e2e'] for r in results]):>7.2f}s "
              f"{sum(r['tokens'] for r in results) / wall:>7.0f} {len(good) / wall:>7.2f} "
              f"{100 * len(good) / (len(results) + len(errors)):>4.0f}% {len(errors):>6}")

asyncio.run(main())
