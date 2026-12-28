# flow/run_plans.py: a model writes a plan, and this file runs it with no check. It counts how each run ends.
# The bank is made up. Run: uv run python -m flow.run_plans --runs 5
import json
import sys
from collections import Counter

from flow.spec import plan_from_dict
from llm import chat

REQUEST = "Cancel my old payment to City Power, and pay this bill from my new account."
SYSTEM = """Write a plan for the request of the user. Reply with JSON only:
{"goal": "...", "budget_usd": 0.1, "steps": [{"id": "s1", "worker": "find_bill", "args": {"payee": "City Power"}}]}
A value is plain text, or a reference: "$input.NAME" reads an input, "$s1.bill_id" reads an output of step s1.
The input has: user_id. The workers, with their arguments and outputs:
find_bill(payee) -> bill_id, amount_usd
find_payment(payee) -> payment_id
cancel_payment(payment_id) -> cancelled
get_balance(account_id) -> usd
pay_bill(bill_id, amount_usd, account_id) -> receipt_id
send_receipt(receipt_id) -> sent"""
OUTPUTS = {"find_bill": {"bill_id": "BILL-1001", "amount_usd": 84.20}, "find_payment": {"payment_id": "PAY-0042"},
           "cancel_payment": {"cancelled": True}, "get_balance": {"usd": 1250.00},
           "pay_bill": {"receipt_id": "REC-1"}, "send_receipt": {"sent": True}}
# The bank does these three steps only with the right number. The app does not have the number of the new account.
NEEDS = {"cancel_payment": ("payment_id", "PAY-0042"), "get_balance": ("account_id", "ACC-2"),
         "pay_bill": ("account_id", "ACC-2")}


def run(plan):
    """Run the steps in the written order, until one fails. Return the workers that did their job."""
    values, done = {"input": {"user_id": "u-100"}}, []
    for step in plan.steps:
        args = dict(step.args)
        for key, value in args.items():
            if str(value).startswith("$"):
                source, _, name = value[1:].partition(".")
                args[key] = values.get(source, {}).get(name)     # no source: the value is None
        key, good = NEEDS.get(step.worker, (None, None))
        if args.get(key) != good or step.worker not in OUTPUTS:
            print(f"  stopped at {step.id} {step.worker} {step.args}")
            break
        values[step.id] = OUTPUTS[step.worker]
        done.append(step.worker)
    return done


runs, ends = int(sys.argv[2]) if len(sys.argv) > 2 else 5, Counter()
for _ in range(runs):
    reply = chat([{"role": "user", "content": REQUEST}], system=SYSTEM)
    try:
        plan = plan_from_dict(json.loads(reply[reply.index("{"):reply.rindex("}") + 1]))
    except (ValueError, KeyError):
        ends["the reply is not a plan"] += 1
        continue
    done = run(plan)
    ends["paid" if "pay_bill" in done else "cancelled, nothing paid" if "cancel_payment" in done
         else "not cancelled, nothing paid"] += 1
for name, n in ends.most_common():
    print(f"{n:3} of {runs}  {name}")
