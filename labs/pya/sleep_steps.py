# pya/sleep_steps.py: three functions that each wait one second, with the async sleep and with the normal one (pyd5).
# No server and no key.   uv run python pya/sleep_steps.py
import asyncio
import time


async def good(seconds: float) -> None:
    await asyncio.sleep(seconds)       # gives the thread back


async def bad(seconds: float) -> None:
    time.sleep(seconds)                # holds the thread


async def total(wait, calls: int = 3, seconds: float = 1.0) -> float:
    start = time.perf_counter()
    await asyncio.gather(*(wait(seconds) for _ in range(calls)))
    return time.perf_counter() - start


if __name__ == "__main__":
    print(f"async sleep, 3 calls:  {asyncio.run(total(good)):.1f} s")
    print(f"normal sleep, 3 calls: {asyncio.run(total(bad)):.1f} s")
    print(f"async sleep, 10 calls: {asyncio.run(total(good, 10)):.1f} s")
    waits = [2 ** n for n in range(3)]
    print(f"four tries: waits {waits}, together {sum(waits)} s, and 4 x 2 s for the answers: {sum(waits) + 4 * 2} s")
