# tests/test_cost_per_success.py
"""The cost per successful task: every try counts, and only a pass divides. Scripted agent runs, no model."""
import math

import pytest

from w10 import cost_per_success as cps


def runs(monkeypatch, *replies):
    """Each agent run gives the next (answer, tool results, [input, output tokens])."""
    it = iter(replies)
    monkeypatch.setattr(cps, "agent_run", lambda model, question: next(it))


def test_amounts_reads_each_form():
    assert cps.amounts("You owe $41.75, or $1,250, or 84.2, not BILL-1001.") == {41.75, 1250.0, 84.2}
    assert cps.amounts("No amount here, qwen3.5 said so.") == set()


def test_the_checks_of_the_three_tasks():
    checks = {kind: check for kind, _, check in cps.TASKS}
    assert checks["simple"]("The amount due is $84.20.")
    assert checks["messy"]("PAY-0043 failed. You still owe $41.75.")
    assert not checks["messy"]("PAY-0043 failed. I do not know the amount.")
    assert checks["no answer"]("I cannot find a gas bill. Give me its id.")
    assert not checks["no answer"]("Your gas bill is $84.20.")


def test_a_retry_counts_the_tokens_of_both_tries(monkeypatch):
    runs(monkeypatch, ("You owe $500.", '{"amount_due_usd": 41.75}', [1000, 50]),
         ("You owe $41.75.", '{"amount_due_usd": 41.75}', [1100, 40]))
    answer, tokens, retried = cps.task_run("m", "", "q")
    assert answer == "You owe $41.75." and tokens == [2100, 90] and retried == 1


def test_an_amount_from_a_tool_result_needs_no_retry(monkeypatch):
    runs(monkeypatch, ("You owe $41.75.", '{"amount_due_usd": 41.75}', [900, 30]))
    assert cps.task_run("m", "", "q") == ("You owe $41.75.", [900, 30], 0)


def row(passes, runs, tokens_in, tokens_out, seconds=0.0):
    return dict(runs=runs, passes=passes, retries=0, tokens_in=tokens_in, tokens_out=tokens_out, seconds=seconds,
                pass_tokens=0)


def test_failed_tasks_cost_tokens_but_do_not_divide():
    tokens, seconds, dollars = cps.per_pass("qwen3.5:4b", row(2, 5, 3000, 1000, seconds=30.0))
    assert tokens == 2000 and seconds == 15.0     # all 4,000 tokens of the 5 runs, over 2 passes
    assert dollars == pytest.approx((3000 * 0.10 + 1000 * 0.50) / 1e6 / 2)


def test_no_pass_has_no_price():
    assert all(math.isnan(v) for v in cps.per_pass("qwen3.5:9b", row(0, 3, 500, 50)))


def test_measure_adds_up_each_kind(monkeypatch):
    monkeypatch.setattr(cps, "task_run", lambda model, prefix, q: ("$84.20" if "BILL-1001" in q else "no", [10, 1], 0))
    rows = cps.measure("m", "", runs=2)
    assert {k: (r["passes"], r["tokens_in"], r["pass_tokens"]) for k, r in rows.items()} == {
        "simple": (2, 20, 22), "messy": (0, 20, 0), "no answer": (2, 20, 22)}
