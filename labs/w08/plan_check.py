# w08/plan_check.py: plan first, check the plan in code, then run it. Replan after a rejected plan or a failed step.
import json

from llm import chat

MAX_STEPS = 4         # a plan longer than this is rejected
MAX_PLANS = 3         # stop after this many plans and hand the task to a person
MAX_AMOUNT = 500.00   # same limit as the Week 10 tool gate
FAKE_PAYMENTS = {"PAY-0050": "scheduled for the 15th, $100.00 to ACC-1001"}
FAKE_BALANCES = {"ACC-1001": 240.00}


def get_payment_status(payment_id):
    return FAKE_PAYMENTS[payment_id]          # an unknown id raises KeyError


def get_balance(account_id):
    return FAKE_BALANCES[account_id]


def propose_payment(account_id, amount, pay_date):
    return f"proposed ${amount:.2f} to {account_id} on {pay_date}; waiting for approval"


TOOLS = {   # name -> (function, {argument: type})
    "get_payment_status": (get_payment_status, {"payment_id": str}),
    "get_balance": (get_balance, {"account_id": str}),
    "propose_payment": (propose_payment, {"account_id": str, "amount": float, "pay_date": str}),
}
PLANNER = (f"You plan steps for a fake bill-payment assistant. Tools: {json.dumps({n: list(a) for n, (_, a) in TOOLS.items()})}. "
           f'Reply with JSON only: {{"steps": [{{"tool": "name", "args": {{}}}}]}}. Use at most {MAX_STEPS} steps.')


def check_plan(steps):
    """Plain code checks before anything runs. Returns a list of problems; empty means OK."""
    if not steps:
        return ["the plan is empty or is not valid JSON"]
    problems = [f"{len(steps)} steps is over the limit of {MAX_STEPS}"] if len(steps) > MAX_STEPS else []
    for i, step in enumerate(steps, start=1):
        name, args = step.get("tool"), step.get("args", {})
        if name not in TOOLS:
            problems.append(f"step {i}: there is no tool called {name}")
            continue
        wanted = TOOLS[name][1]
        if set(args) != set(wanted):
            problems.append(f"step {i}: {name} needs exactly {sorted(wanted)}, got {sorted(args)}")
        for arg, typ in wanted.items():
            ok_type = (int, float) if typ is float else typ
            if arg in args and not isinstance(args[arg], ok_type):
                problems.append(f"step {i}: {arg} must be {typ.__name__}")
        if name == "propose_payment" and isinstance(args.get("amount"), (int, float)) and args["amount"] > MAX_AMOUNT:
            problems.append(f"step {i}: amount {args['amount']} is over the {MAX_AMOUNT} limit")
    if len({json.dumps(s, sort_keys=True) for s in steps}) < len(steps):
        problems.append("the plan repeats a step")
    return problems


def make_plan(task, feedback):
    prompt = f"Task: {task}" + (f"\nYour last plan did not work. Fix this: {feedback}" if feedback else "")
    try:
        return json.loads(chat([{"role": "user", "content": prompt}], system=PLANNER))["steps"]
    except (json.JSONDecodeError, KeyError, TypeError):
        return []


def run(task):
    feedback = None
    for attempt in range(1, MAX_PLANS + 1):
        steps = make_plan(task, feedback)
        problems = check_plan(steps)
        if problems:
            feedback = "; ".join(problems)
            print(f"plan {attempt} rejected: {feedback}")
            continue
        results = []
        for i, step in enumerate(steps, start=1):
            try:
                results.append(TOOLS[step["tool"]][0](**step["args"]))
            except Exception as e:        # reflection: tell the planner what failed and what we have so far
                feedback = f"step {i} ({step['tool']}) failed with {type(e).__name__}: {e}. Results so far: {results}"
                print(f"plan {attempt} failed: {feedback}")
                break
        else:
            print(f"plan {attempt} ran: {results}")
            return results
    print("stopped: no working plan, so a person takes over")
    return None


if __name__ == "__main__":
    run("Is payment PAY-0050 still scheduled, and what is the balance on ACC-1001?")
    run("Pay $900 to ACC-1001 on 2030-01-15.")
