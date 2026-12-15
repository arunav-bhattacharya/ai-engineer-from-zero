"""w03/retry.py: the loop retries what can clear, stops on what cannot, and reads retry-after. No model call."""
import anthropic
import pytest

from w03 import fake_errors, retry

ASK = [{"role": "user", "content": "hi"}]


@pytest.fixture
def server(monkeypatch):
    monkeypatch.setattr(retry.time, "sleep", lambda seconds: None)  # no real waits in a test
    srv = fake_errors.start(port=0)  # a free port
    yield srv
    srv.shutdown()


def client(server):
    return anthropic.Anthropic(base_url=server.url, api_key="fake", max_retries=0)


def test_two_overloads_then_a_reply(server):
    assert retry.ask(ASK, client(server), "fake-flaky") == "A fixed reply of the fake server."
    assert server.count == 3


def test_an_error_that_you_fix_gets_one_request(server):
    with pytest.raises(anthropic.AuthenticationError):
        retry.ask(ASK, client(server), "fake-401")
    assert server.count == 1


def test_a_spend_cap_gets_one_request(server):
    with pytest.raises(anthropic.RateLimitError):
        retry.ask(ASK, client(server), "fake-spend-cap")
    assert server.count == 1


def test_the_fallback_comes_after_the_last_try(server, monkeypatch):
    monkeypatch.setattr(retry, "chat", lambda messages, provider=None: "from the fallback")
    assert retry.ask(ASK, client(server), "fake-529") == "from the fallback"
    assert server.count == retry.MAX_TRIES


def test_wait_time_reads_retry_after(server):
    with pytest.raises(anthropic.RateLimitError) as caught:
        client(server).messages.create(model="fake-429", max_tokens=5, messages=ASK)
    assert retry.wait_time(1, caught.value) == 2.0


def test_wait_time_with_no_header_is_in_the_backoff():
    for attempt, top in ((1, 1.0), (2, 2.0), (3, 4.0), (10, retry.MAX_DELAY)):
        assert all(0 <= retry.wait_time(attempt, None) <= top for _ in range(50))
