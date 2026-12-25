# pya/exercises/ex5.py: exercise set 5 (pyd5). Type each body by hand; do not paste.
# Check:    uv run pytest pya/exercises/test_ex5.py -q      (no server needed: the tests fake HTTP)
# Answers:  pya/solutions/ex5.py
import asyncio
import time
from contextlib import contextmanager
from decimal import Decimal

import httpx


class AmountError(ValueError):
    """Raised by parse_amount for text that is not a valid amount."""


def parse_amount(raw: str) -> Decimal:
    """Return Decimal(raw). Decimal("abc") raises decimal.InvalidOperation (import it): turn that into
    AmountError("not a number: 'abc'") with `from e`. Raise AmountError("must be above zero: -5") for 0 or less."""
    raise NotImplementedError


@contextmanager
def collect_errors(errors: list):
    """Inside `with collect_errors(errors):`, a ValueError does not escape. Its message is appended to
    errors instead. Other exceptions still escape. (yield inside try / except ValueError.)"""
    raise NotImplementedError
    yield


def fetch_status(client: httpx.Client, payment_id: str) -> str:
    """GET /status/<payment_id> and return the "status" field. Return "unknown" on a 404.
    Any other 4xx or 5xx raises httpx.HTTPStatusError (raise_for_status)."""
    raise NotImplementedError


def get_with_retry(client: httpx.Client, url: str, attempts: int = 3, sleep=time.sleep) -> httpx.Response:
    """GET url. Retry on httpx.TransportError and on 5xx, waiting sleep(0.1), sleep(0.2), ... between tries.
    Never retry a 4xx: raise_for_status at once. After the last failed try, raise RuntimeError."""
    raise NotImplementedError


async def fetch_all(client: httpx.AsyncClient, ids: list[str]) -> dict[str, str]:
    """GET /status/<id> for every id at the same time (asyncio.gather) and return {id: status}."""
    raise NotImplementedError
    await asyncio.sleep(0)
