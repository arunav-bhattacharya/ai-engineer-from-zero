# pya/screen.py: the support screen, first with no plan for errors, then with all the tools of pyd5.
# Start pya/fake_api.py first. The second call goes to /flaky: it answers 503, 503, then 200.
import asyncio
import time

import httpx

BASE = "http://127.0.0.1:8765"
CALLS = {"P-1001": "/status/P-1001", "P-1002": "/flaky", "P-9999": "/status/P-9999"}
RETRY_STATUS = {429, 500, 502, 503, 504}


def simple_screen() -> dict:
    rows = {}
    for pid, url in CALLS.items():
        resp = httpx.get(BASE + url)
        resp.raise_for_status()
        rows[pid] = resp.json()
    return rows                                    # one bad answer, and nothing comes back


async def one(client: httpx.AsyncClient, url: str, attempts: int = 4) -> str:
    for attempt in range(attempts):
        try:
            resp = await client.get(url)
        except httpx.TransportError as e:
            last = type(e).__name__
        else:
            if resp.status_code == 404:
                return "unknown"
            if resp.status_code not in RETRY_STATUS:
                resp.raise_for_status()
                return resp.json().get("status", "ok")
            last = f"HTTP {resp.status_code}"
        if attempt < attempts - 1:                  # no wait after the last try
            await asyncio.sleep(0.2 * 2 ** attempt)
    return f"no answer ({last})"


async def screen() -> dict:
    async with httpx.AsyncClient(base_url=BASE, timeout=2.0) as client:
        rows = await asyncio.gather(*(one(client, url) for url in CALLS.values()))
    return dict(zip(CALLS, rows, strict=True))


if __name__ == "__main__":
    try:
        print(simple_screen())
    except httpx.HTTPStatusError as e:
        print("simple screen: empty,", type(e).__name__, e.response.status_code)
    start = time.perf_counter()
    for pid, row in asyncio.run(screen()).items():
        print(f"{pid}: {row}")
    print(f"{time.perf_counter() - start:.1f} s")
