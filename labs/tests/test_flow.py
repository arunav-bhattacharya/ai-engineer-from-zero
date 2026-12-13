# tests/test_flow.py
"""The plan-check exercise (flow/). The reference checker finds every plan problem before any worker runs,
the runner stops a stalled handover and replays a saved plan with no model call, and the starter keeps its gap.
If a starter test fails, someone finished the starter by mistake, and the exercise has nothing to find.
Run from the repo root: uv run pytest tests/test_flow.py -q
"""
import time

import pytest

from flow import check as ref
from flow import check_starter as starter
from flow import run as runner
from flow import selfcheck
from flow.spec import load_plan, plan_from_dict, save_plan
from flow.workers import registry

PLAN = "flow/plans/pay_city_power.json"


def problems(plan):
    workers, calls = registry()
    with pytest.raises(ref.PlanRejected) as e:
        runner.run(plan, workers, ref.check)
    assert calls == []                                  # nothing ran: the checker stopped it first
    return e.value.problems


def edited(change=None, **top):
    plan = selfcheck.plan(change=change)
    d = {"goal": plan.goal, "inputs": plan.inputs, "budget_usd": plan.budget_usd,
         "steps": [{"id": s.id, "worker": s.worker, "args": dict(s.args)} for s in plan.steps]}
    d.update(top)
    return plan_from_dict(d)


def test_a_forward_dependency_is_accepted_and_reordered():
    workers, calls = registry()
    plan = load_plan(PLAN)
    assert [s.id for s in plan.steps] == ["notify", "find", "balance", "propose"]
    result = runner.run(plan, workers, ref.check)
    assert result.order == ["find", "balance", "propose", "notify"]
    assert result.outputs["notify"]["sent"] == "u-100: approve REQ-1 in the app"
    assert calls == ["billing.find_bill", "accounts.balance", "payments.propose", "notify.user"]


def test_a_cycle_is_rejected_with_its_path():
    assert problems(edited(selfcheck.cycle)) == [
        "cycle: balance -> notify -> propose -> balance (each step reads from the next)"]


def test_a_step_that_reads_itself_is_a_cycle():
    def self_read(steps):
        steps[0]["args"]["again"] = "$find.bill"
    assert problems(edited(self_read)) == ["cycle: find -> find (each step reads from the next)"]


def test_an_unknown_step_and_an_unknown_worker_are_rejected():
    def unknown_worker(steps):
        steps[1]["worker"] = "accounts.overdraft"
    assert problems(edited(selfcheck.unknown_step)) == [
        "unknown step: step notify reads $approve.request_id, and the plan has no step approve"]
    assert problems(edited(unknown_worker)) == ["unknown worker: step balance calls accounts.overdraft"]


def test_an_unbound_input_and_a_missing_output_field_are_rejected():
    def wrong_field(steps):
        steps[2]["args"]["usd"] = "$balance.cents"
    assert problems(edited(selfcheck.unbound_input)) == [
        "unbound input: step notify reads $input.phone, and the plan has no input phone"]
    assert problems(edited(wrong_field)) == [
        "unbound input: step propose reads $balance.cents, and accounts.balance does not return cents"]


def test_excess_cost_is_rejected_and_the_exact_budget_passes():
    assert problems(edited(budget_usd=0.05)) == ["excess cost: the steps can cost $0.06, and the budget is $0.05"]
    workers, _ = registry()
    assert len(ref.check(edited(budget_usd=0.06), workers)) == 4


def test_every_problem_comes_back_in_one_rejection():
    def many(steps):
        selfcheck.cycle(steps)
        selfcheck.unbound_input(steps)
        steps[1]["args"]["limit"] = "$review.limit"
        steps.append(dict(steps[0]))                     # a second step with the id find
    found = problems(edited(many, budget_usd=0.01))
    kinds = [p.split(":")[0] for p in found]
    assert kinds == ["duplicate step", "unknown step", "unbound input", "cycle", "excess cost"]


def test_a_stalled_handover_times_out_and_stops_the_run():
    workers, calls = registry(stall="accounts.balance")
    start = time.monotonic()
    with pytest.raises(runner.HandoverTimeout) as e:
        runner.run(load_plan(PLAN), workers, ref.check, timeout_s=0.05)
    assert time.monotonic() - start < 1.0
    assert e.value.step == "balance" and e.value.not_run == ["propose", "notify"]
    assert calls == ["billing.find_bill", "accounts.balance"]      # propose never ran: no payment request


def test_a_saved_plan_replays_with_no_model_call(tmp_path):
    saved = tmp_path / "plan.json"
    asked = []

    def planner(question):
        asked.append(question)
        return load_plan(PLAN)

    workers, _ = registry()
    first = runner.plan_once("pay my power bill", planner, saved, workers, ref.check)
    again = runner.plan_once("pay my power bill", planner, saved, workers, ref.check)
    assert asked == ["pay my power bill"] and again == first
    assert runner.run(again, workers, ref.check).order == ["find", "balance", "propose", "notify"]


def test_a_bad_plan_from_the_planner_is_not_saved(tmp_path):
    saved = tmp_path / "plan.json"
    workers, _ = registry()
    with pytest.raises(ref.PlanRejected):
        runner.plan_once("pay", lambda q: edited(selfcheck.cycle), saved, workers, ref.check)
    assert not saved.exists()


def test_a_replay_is_checked_again(tmp_path):
    saved = tmp_path / "plan.json"
    save_plan(edited(budget_usd=0.05), saved)            # saved before the budget rule, say
    workers, calls = registry()
    plan = runner.plan_once("pay", None, saved, workers, ref.check)
    with pytest.raises(ref.PlanRejected):
        runner.run(plan, workers, ref.check)
    assert calls == []


def test_the_selfcheck_passes_the_reference(capsys):
    assert selfcheck.main(["flow.check"]) == 0
    assert "flow.check: 7 of 7 cases pass" in capsys.readouterr().out


def test_the_starter_still_fails_for_the_intended_reason(capsys):
    assert selfcheck.main(["flow.check_starter"]) == 1
    out = capsys.readouterr().out
    assert "flow.check_starter: 2 of 7 cases pass" in out
    for case in ("forward dependency", "cycle", "unknown step", "unbound input", "excess cost"):
        assert f"FAIL  {case}" in out
    for case in ("stalled handover", "replay"):           # the runner does these, so they pass
        assert f"PASS  {case}" in out
    assert "after these workers: billing.find_bill, accounts.balance, payments.propose" in out


def test_the_starter_writes_a_payment_request_before_it_fails():
    workers, calls = registry()
    with pytest.raises(runner.StepFailed, match=r"needs \$input.phone"):
        runner.run(edited(selfcheck.unbound_input), workers, starter.check)
    assert "payments.propose" in calls


def test_the_command_line_replay(capsys):
    assert runner.main([PLAN]) == 0
    out = capsys.readouterr().out
    assert "no model call" in out and "run order:     find, balance, propose, notify" in out
    assert runner.main([PLAN, "--stall", "accounts.balance", "--timeout", "0.05"]) == 1
    assert "STOPPED: step balance gave no answer" in capsys.readouterr().out
