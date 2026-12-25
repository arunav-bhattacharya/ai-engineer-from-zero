# w03/test_retries.py: does the app stop after three requests, and does the customer pay one time?
#   uv run --with pytest python -m pytest -q w03/test_retries.py    # fake servers on your Mac: no key, no cost
import anthropic
import pytest

from w03 import fake_errors, pay_twice


@pytest.fixture
def server():
    server = fake_errors.start(port=0)
    yield server
    server.shutdown()


def ask(server, mode):
    client = anthropic.Anthropic(base_url=server.url, api_key="fake", max_retries=2, timeout=20.0)
    return client.messages.create(model=f"fake-{mode}", max_tokens=20, messages=[{"role": "user", "content": "hi"}])


def test_a_short_overload_gets_an_answer(server):
    assert ask(server, "flaky").content[0].text
    assert server.count == 3


def test_a_long_overload_stops(server):
    with pytest.raises(anthropic.APIStatusError):
        ask(server, "529")
    assert server.count == 3


def test_two_tries_one_payment():
    assert pay_twice.pay(lambda: "BILL-2040:day-28").endswith("payments: 1")
