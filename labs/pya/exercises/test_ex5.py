# pya/exercises/test_ex5.py: checks for exercise set 5 (pyd5). Run: uv run pytest pya/exercises/test_ex5.py -q
# httpx.MockTransport answers requests with a plain function, so no server runs.
import asyncio
from decimal import Decimal

import ex5
import httpx
import pytest

STATUSES = {"P-1001": "settled", "P-1002": "pending"}


def status_api(request: httpx.Request) -> httpx.Response:
    pid = request.url.path.removeprefix("/status/")
    if pid == "P-5000":
        return httpx.Response(500, json={"error": "boom"})
    if pid in STATUSES:
        return httpx.Response(200, json={"payment_id": pid, "status": STATUSES[pid]})
    return httpx.Response(404, json={"error": "unknown payment"})


def test_parse_amount():
    assert ex5.parse_amount("84.20") == Decimal("84.20")
    with pytest.raises(ex5.AmountError, match="not a number: 'abc'") as info:
        ex5.parse_amount("abc")
    assert info.value.__cause__ is not None
    with pytest.raises(ex5.AmountError, match="must be above zero: -5"):
        ex5.parse_amount("-5")
    assert issubclass(ex5.AmountError, ValueError)


def test_collect_errors():
    errors = []
    with ex5.collect_errors(errors):
        int("x")
    with ex5.collect_errors(errors):
        pass
    assert errors == ["invalid literal for int() with base 10: 'x'"]
    with pytest.raises(KeyError):
        with ex5.collect_errors(errors):
            {}["missing"]


def test_fetch_status():
    with httpx.Client(transport=httpx.MockTransport(status_api), base_url="http://fake") as client:
        assert ex5.fetch_status(client, "P-1001") == "settled"
        assert ex5.fetch_status(client, "P-9999") == "unknown"
        with pytest.raises(httpx.HTTPStatusError):
            ex5.fetch_status(client, "P-5000")


def flaky(codes):
    """A handler that answers with each code in turn; "drop" raises a connection error."""
    calls = []

    def handler(request):
        code = codes[min(len(calls), len(codes) - 1)]
        calls.append(code)
        if code == "drop":
            raise httpx.ConnectError("connection refused", request=request)
        return httpx.Response(code, json={"call": len(calls)})
    return handler, calls


def test_retry_then_success():
    handler, calls = flaky(["drop", 503, 200])
    waits = []
    with httpx.Client(transport=httpx.MockTransport(handler)) as client:
        resp = ex5.get_with_retry(client, "http://fake/flaky", sleep=waits.append)
    assert resp.json() == {"call": 3}
    assert waits == [0.1, 0.2]


def test_no_retry_on_4xx():
    handler, calls = flaky([400])
    with httpx.Client(transport=httpx.MockTransport(handler)) as client:
        with pytest.raises(httpx.HTTPStatusError):
            ex5.get_with_retry(client, "http://fake/x", sleep=lambda s: None)
    assert len(calls) == 1


def test_gives_up():
    handler, calls = flaky([503])
    with httpx.Client(transport=httpx.MockTransport(handler)) as client:
        with pytest.raises(RuntimeError):
            ex5.get_with_retry(client, "http://fake/x", attempts=3, sleep=lambda s: None)
    assert len(calls) == 3


def test_fetch_all():
    async def run():
        async with httpx.AsyncClient(transport=httpx.MockTransport(status_api), base_url="http://fake") as client:
            return await ex5.fetch_all(client, ["P-1001", "P-1002"])
    assert asyncio.run(run()) == {"P-1001": "settled", "P-1002": "pending"}
