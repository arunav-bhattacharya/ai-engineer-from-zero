# pya/solutions/ex5.py: model answers for exercise set 5 (pyd5)
import asyncio
import time
from contextlib import contextmanager
from decimal import Decimal, InvalidOperation

import httpx


class AmountError(ValueError):
    """Raised by parse_amount for text that is not a valid amount."""


def parse_amount(raw: str) -> Decimal:
    try:
        value = Decimal(raw)
    except InvalidOperation as e:
        raise AmountError(f"not a number: {raw!r}") from e
    if value <= 0:
        raise AmountError(f"must be above zero: {value}")
    return value


@contextmanager
def collect_errors(errors: list):
    try:
        yield
    except ValueError as e:
        errors.append(str(e))


def fetch_status(client: httpx.Client, payment_id: str) -> str:
    resp = client.get(f"/status/{payment_id}")
    if resp.status_code == 404:
        return "unknown"
    resp.raise_for_status()
    return resp.json()["status"]


def get_with_retry(client: httpx.Client, url: str, attempts: int = 3, sleep=time.sleep) -> httpx.Response:
    for attempt in range(1, attempts + 1):
        try:
            resp = client.get(url)
        except httpx.TransportError:
            pass                               # retry below
        else:
            if resp.status_code < 500:
                resp.raise_for_status()        # a 4xx raises here, with no retry
                return resp
        if attempt < attempts:
            sleep(0.1 * 2 ** (attempt - 1))
    raise RuntimeError(f"gave up after {attempts} attempts")


async def fetch_all(client: httpx.AsyncClient, ids: list[str]) -> dict[str, str]:
    async def one(pid: str) -> str:
        resp = await client.get(f"/status/{pid}")
        resp.raise_for_status()
        return resp.json()["status"]

    statuses = await asyncio.gather(*(one(pid) for pid in ids))
    return dict(zip(ids, statuses, strict=True))
