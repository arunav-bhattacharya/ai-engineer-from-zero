# pya/async_demo.py: three slow calls one by one, then all at once (pyd5). Start pya/fake_api.py first.
import asyncio
import time

import httpx

URL = "http://127.0.0.1:8765/slow"


async def fetch(client: httpx.AsyncClient, seconds: float) -> float:
    resp = await client.get(URL, params={"seconds": seconds})    # waits without blocking the thread
    return resp.json()["slept"]


async def main() -> None:
    async with httpx.AsyncClient(timeout=5.0) as client:
        start = time.perf_counter()
        for s in (1, 1, 1):
            await fetch(client, s)
        print(f"one by one: {time.perf_counter() - start:.1f} s")

        start = time.perf_counter()
        results = await asyncio.gather(fetch(client, 1), fetch(client, 1), fetch(client, 1))
        print(f"gather: {time.perf_counter() - start:.1f} s, results {results}")


asyncio.run(main())                # like runBlocking { } in Kotlin: start the loop, wait for main
