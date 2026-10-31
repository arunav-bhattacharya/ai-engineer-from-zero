# tests/test_client.py: the HTTP client, against httpx.MockTransport (no server, no network)
from decimal import Decimal

import httpx
import pytest

from billsum.client import post_summary
from billsum.models import Summary

SUMMARY = Summary(valid=1, invalid=0, settled_total=Decimal("10.00"), by_status={"settled": 1},
                  by_biller={"Power Co": Decimal("10.00")}, largest="P-0001")


def fake_server(codes):
    """Answer with each code in turn ("drop" means a connection error) and record every request."""
    seen = []

    def handler(request: httpx.Request) -> httpx.Response:
        code = codes[min(len(seen), len(codes) - 1)]
        seen.append(request)
        if code == "drop":
            raise httpx.ConnectError("connection refused", request=request)
        return httpx.Response(code, json={"id": "S-0001", "duplicate": False})
    return httpx.Client(transport=httpx.MockTransport(handler)), seen


def test_posts_json_with_key():
    client, seen = fake_server([201])
    assert post_summary(client, "http://fake/summaries", SUMMARY, key="k1") == {"id": "S-0001", "duplicate": False}
    assert seen[0].headers["Idempotency-Key"] == "k1"
    assert b'"settled_total":"10.00"' in seen[0].content


def test_retries_then_succeeds_with_the_same_key():
    client, seen = fake_server(["drop", 503, 201])
    waits = []
    post_summary(client, "http://fake/summaries", SUMMARY, key="k1", sleep=waits.append)
    assert len(seen) == 3 and waits == [0.2, 0.4]
    assert {r.headers["Idempotency-Key"] for r in seen} == {"k1"}


def test_never_retries_a_400():
    client, seen = fake_server([400])
    with pytest.raises(httpx.HTTPStatusError):
        post_summary(client, "http://fake/summaries", SUMMARY, key="k1", sleep=lambda s: None)
    assert len(seen) == 1


def test_gives_up():
    client, seen = fake_server([503])
    with pytest.raises(RuntimeError, match="gave up after 3 attempts"):
        post_summary(client, "http://fake/summaries", SUMMARY, key="k1", sleep=lambda s: None)
    assert len(seen) == 3
