# flow/run.py: run a plan. It checks the whole plan first, then runs one step at a time.
# Each handover to a worker has a time limit, so a stalled worker stops the run at that step.
# A saved plan runs again with no model call: plan_once() asks the planner only when no plan is saved.
#
#   uv run python -m flow.run flow/plans/pay_city_power.json
#   uv run python -m flow.run flow/plans/pay_city_power.json --stall accounts.balance --timeout 0.5
#   uv run python -m flow.run flow/plans/pay_city_power.json --checker flow.check_starter
import argparse
import asyncio
import importlib
import pathlib
import sys
from dataclasses import dataclass

from flow.spec import load_plan, save_plan
from flow.workers import registry


class HandoverTimeout(RuntimeError):
    def __init__(self, step, seconds, not_run):
        super().__init__(f"step {step} gave no answer in {seconds} s. These steps did not run: "
                         + (", ".join(not_run) or "none"))
        self.step, self.not_run = step, not_run


class StepFailed(RuntimeError):
    """A step could not run. With a good checker, this happens only inside a worker."""


@dataclass
class RunResult:
    order: list
    outputs: dict


def resolve(value, plan, outputs, step):
    if not (isinstance(value, str) and value.startswith("$")):
        return value
    source, _, name = value[1:].partition(".")
    held = plan.inputs if source == "input" else outputs.get(source)
    if held is None or name not in held:
        raise StepFailed(f"step {step.id} needs {value}, and it has no value yet")
    return held[name]


async def run_plan(plan, workers, checker, timeout_s=2.0):
    steps = checker(plan, workers)                 # every plan problem stops the run here, before any worker
    outputs = {}
    for i, step in enumerate(steps):
        if step.worker not in workers:
            raise StepFailed(f"step {step.id} calls {step.worker}, and no such worker exists")
        args = {k: resolve(v, plan, outputs, step) for k, v in step.args.items()}
        try:
            outputs[step.id] = await asyncio.wait_for(workers[step.worker].fn(**args), timeout_s)
        except TimeoutError:                       # wait_for cancels the stalled call
            raise HandoverTimeout(step.id, timeout_s, [s.id for s in steps[i + 1:]]) from None
    return RunResult([s.id for s in steps], outputs)


def run(plan, workers, checker, timeout_s=2.0):
    return asyncio.run(run_plan(plan, workers, checker, timeout_s))


def plan_once(question, planner, saved, workers, checker):
    """The plan for a question. A saved plan loads with no model call. Else the planner writes one,
    and only a plan that passes the checker is saved. A replay still goes through the checker in run()."""
    saved = pathlib.Path(saved)
    if saved.exists():
        return load_plan(saved)
    plan = planner(question)
    checker(plan, workers)
    save_plan(plan, saved)
    return plan


def main(argv=None):
    ap = argparse.ArgumentParser(description="Replay a saved plan with the bill-pay workers. No model call.")
    ap.add_argument("plan")
    ap.add_argument("--checker", default="flow.check", help="flow.check (yours) or flow.check_starter")
    ap.add_argument("--stall", help="a worker that never answers, such as accounts.balance")
    ap.add_argument("--timeout", type=float, default=2.0, help="seconds for each handover")
    a = ap.parse_args(argv)
    checker = importlib.import_module(a.checker)
    workers, calls = registry(stall=a.stall)
    plan = plan_once(None, None, a.plan, workers, checker.check)
    print(f"replay {a.plan}: no model call")
    print("written order:", ", ".join(s.id for s in plan.steps))
    try:
        result = run(plan, workers, checker.check, a.timeout)
    except checker.PlanRejected as e:
        print("REJECTED before any step ran:", *e.problems, sep="\n  ")
        return 1
    except (HandoverTimeout, StepFailed) as e:
        print(f"STOPPED: {e}\n  workers that ran: {', '.join(calls) or 'none'}")
        return 1
    print("run order:    ", ", ".join(result.order))
    for step_id in result.order:
        print(f"  {step_id:<8} {result.outputs[step_id]}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
