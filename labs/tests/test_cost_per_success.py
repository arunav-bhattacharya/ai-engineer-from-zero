# tests/test_cost_per_success.py
"""The cost per successful task: every try counts, and only a pass divides. Scripted agent runs, no model."""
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


def test_failed_tasks_cost_tokens_but_do_not_divide():
    row = [2, 0, 3000, 1000]            # 2 passes; the 4,000 tokens of every run count
    tokens, dollars = cps.per_pass("qwen3.5:4b", row)
    assert tokens == 2000
    assert dollars == pytest.approx((3000 * 0.10 + 1000 * 0.50) / 1e6 / 2)


def test_no_pass_has_no_price():
    assert cps.per_pass("qwen3.5:9b", [0, 0, 500, 50]) == (float("inf"), float("inf"))


def test_measure_adds_up_each_kind(monkeypatch):
    monkeypatch.setattr(cps, "task_run", lambda model, prefix, q: ("$84.20" if "BILL-1001" in q else "no", [10, 1], 0))
    rows = cps.measure("m", "", runs=2)
    assert rows["simple"] == [2, 0, 20, 2] and rows["messy"] == [0, 0, 20, 2] and rows["no answer"] == [2, 0, 20, 2]
