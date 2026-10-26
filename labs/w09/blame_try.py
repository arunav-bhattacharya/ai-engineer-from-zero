# w09/blame_try.py: hand the checks a run whose ticket lost the payment ID, and see who gets the blame.
# Run: uv run python w09/blame_try.py   (no model: the trace is written by hand)
from mas.evals.checks import CHECKS, blame

case = {"route": ["billing"], "handoff_must_include": ["PAY-0043"], "new_payments": ["BILL-1002"],
        "must_call": ["billpay_get_payment_status", "billpay_schedule_payment"], "must_include": []}
out = {"trace": [{"kind": "route", "to": "billing", "task": "Check the user's failed payment and pay it again."},
                 {"kind": "tool", "agent": "billing", "tool": "billpay_find_bills", "error": False}],
       "notes": [], "answer": "", "new_payments": [], "model_calls": 3, "finish": "done"}
results = {f.__name__: f(case, out) for f in CHECKS}
for name, (ok, detail) in results.items():
    print("ok  " if ok else "FAIL", f"{name:<19}", detail)
print("blame ->", blame(case, out, results))
