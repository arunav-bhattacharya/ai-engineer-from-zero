# tests/test_agent_loop.py
"""Each guard of the agent loop stops a run, also when the model never stops. A scripted model, no network."""
from itertools import count
from types import SimpleNamespace as NS

from w08.agent_loop import run_agent


def reply(*blocks, stop="tool_use", tokens=100):
    return NS(content=list(blocks), stop_reason=stop, usage=NS(input_tokens=tokens, output_tokens=0))


def bill(bill_id, n=0):
    return NS(type="tool_use", id=f"t{n}", name="get_bill", input={"bill_id": bill_id})


def endless():
    """A model that asks for a new bill on each call and never answers."""
    n = count()
    return lambda messages: reply(bill(f"BILL-{next(n)}"))


def test_the_step_cap_stops_an_endless_model():
    assert run_agent("q", steps=4, model=endless()) == "Stopped: no answer after 4 steps."


def test_the_budget_counts_the_full_run():
    assert "over its budget of 250" in run_agent("q", steps=50, budget=250, model=endless())


def test_the_clock_stops_the_run():
    assert "more than 0 seconds" in run_agent("q", seconds=0, model=endless())


def test_an_exact_repeat_does_not_run_again():
    ran = []
    run_agent("q", steps=5, model=lambda m: reply(bill("BILL-1001")), tool=lambda n, a: (ran.append(a) or "ok", False))
    assert len(ran) == 1


def test_a_cut_off_reply_is_not_an_answer():
    cut = reply(NS(type="text", text="You owe $4"), stop="max_tokens")
    assert run_agent("q", model=lambda m: cut) == "[max_tokens] You owe $4"
    assert run_agent("q", model=lambda m: NS(**{**vars(cut), "content": None})) == "[max_tokens] "


def test_cached_tokens_count():
    cached = reply(bill("BILL-1001"), tokens=10)
    cached.usage.cache_read_input_tokens = 900
    assert "used 910 tokens" in run_agent("q", budget=500, model=lambda m: cached)
