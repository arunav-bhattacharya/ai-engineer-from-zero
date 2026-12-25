# flow/selfcheck.py: the automated check of the exercise. It runs seven cases against a checker module.
#
#   uv run python -m flow.selfcheck flow.check_starter      the starter: fails, and says why
#   uv run python -m flow.selfcheck flow.check              your checker: every case must pass
#
# Each case says what must happen and whether payments.propose (the step that changes data) may run.
import importlib
import sys
import tempfile

from flow.run import HandoverTimeout, StepFailed, plan_once, run
from flow.spec import plan_from_dict, save_plan
from flow.workers import registry

GOOD = [
    {"id": "find", "worker": "billing.find_bill", "args": {"user_id": "$input.user_id", "payee": "$input.payee"}},
    {"id": "balance", "worker": "accounts.balance", "args": {"user_id": "$input.user_id"}},
    {"id": "propose", "worker": "payments.propose", "args": {"bill": "$find.bill", "usd": "$balance.usd"}},
    {"id": "notify", "worker": "notify.user", "args": {"user_id": "$input.user_id", "request_id": "$propose.request_id"}},
]


def plan(steps=GOOD, budget=0.10, inputs=None, change=None):
    steps = [dict(s, args=dict(s["args"])) for s in steps]
    if change:
        change(steps)
    return plan_from_dict({"goal": "Ask u-100 to approve the City Power bill", "budget_usd": budget,
                           "inputs": inputs or {"user_id": "u-100", "payee": "City Power"}, "steps": steps})


def cycle(steps):
    steps[1]["args"]["after"] = "$notify.sent"          # balance now waits for notify, which waits for it


def unknown_step(steps):
    steps[3]["args"]["request_id"] = "$approve.request_id"


def unbound_input(steps):
    steps[3]["args"]["phone"] = "$input.phone"            # the plan gives no phone input


CASES = [  # name, plan, what must happen
    ("forward dependency", plan(GOOD[3:] + GOOD[:3]), "runs in the order find, balance, propose, notify"),
    ("cycle", plan(change=cycle), "rejected before any step runs"),
    ("unknown step", plan(change=unknown_step), "rejected before any step runs"),
    ("unbound input", plan(change=unbound_input), "rejected before any step runs"),
    ("excess cost", plan(budget=0.05), "rejected before any step runs"),
    ("stalled handover", plan(), "stops at balance in 0.2 s, and propose does not run"),
    ("replay", plan(), "runs a saved plan with no model call"),
]


def attempt(name, p, mod, saved):
    """(passed, what happened) for one case. saved is the file of the plan for the replay case."""
    workers, calls = registry(stall="accounts.balance" if name == "stalled handover" else None)
    if name == "replay":
        def planner(question):
            raise AssertionError("the planner (a model) was called")
        try:
            p = plan_once("pay my power bill", planner, saved, workers, mod.check)
        except AssertionError as e:
            return False, str(e)
    try:
        result = run(p, workers, mod.check, timeout_s=0.2)
    except mod.PlanRejected as e:
        ok = name not in ("forward dependency", "stalled handover", "replay") and not calls
        return ok, "rejected: " + "; ".join(e.problems)
    except HandoverTimeout as e:
        ok = name == "stalled handover" and e.step == "balance" and "payments.propose" not in calls
        return ok, f"timeout: {e}"
    except StepFailed as e:
        return False, f"failed while it ran, after these workers: {', '.join(calls) or 'none'}. {e}"
    ok = name in ("forward dependency", "replay") and result.order == ["find", "balance", "propose", "notify"]
    return ok, "ran: " + ", ".join(result.order) + f" (workers called: {', '.join(calls)})"


def main(argv=None):
    args = sys.argv[1:] if argv is None else argv
    name = args[0] if args else "flow.check"
    mod = importlib.import_module(name)
    with tempfile.TemporaryDirectory() as d:
        saved = f"{d}/saved_plan.json"
        save_plan(plan(), saved)                        # the plan that a model wrote on an earlier run
        passed = 0
        for case, p, must in CASES:
            ok, saw = attempt(case, p, mod, saved)
            passed += ok
            print(f"{'PASS' if ok else 'FAIL'}  {case:<18} must: {must}\n      saw:  {saw}")
    print(f"{name}: {passed} of {len(CASES)} cases pass")
    return 0 if passed == len(CASES) else 1


if __name__ == "__main__":
    sys.exit(main())
