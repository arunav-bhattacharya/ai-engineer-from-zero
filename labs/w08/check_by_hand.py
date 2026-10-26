# w08/check_by_hand.py: feed check_plan some bad plans by hand, the way a confused planner might. No model.
from plan_check import check_plan

PAY = {"account_id": "ACC-1001", "amount": 120.0, "pay_date": "2030-01-15"}
PLANS = {
    "good": [{"tool": "get_balance", "args": {"account_id": "ACC-1001"}}],
    "made-up tool": [{"tool": "refund_everything", "args": {}}],
    "missing arg": [{"tool": "propose_payment", "args": {"account_id": "ACC-1001", "amount": 120.0}}],
    "wrong type": [{"tool": "propose_payment", "args": {**PAY, "amount": "120"}}],
    "over limit": [{"tool": "propose_payment", "args": {**PAY, "amount": 900}}],
    "repeat": [{"tool": "get_balance", "args": {"account_id": "ACC-1001"}}] * 2,
}
for name, steps in PLANS.items():
    print(f"{name:13} {check_plan(steps) or 'OK'}")
