# flow/workers.py: four workers of the bill-pay helper, on made-up data, with no model and no network.
# Each call goes into `calls`, so a test can see which workers ran before a failure.
# payments.propose writes a payment request: it is the step that changes data.
import asyncio

from flow.spec import Worker

BILLS = {("u-100", "City Power"): {"bill_id": "BILL-1001", "payee": "City Power", "amount_usd": 84.20}}
BALANCES = {"u-100": 1250.00}


def registry(stall=None):
    """The workers by name, and the list of calls. stall names a worker that never answers."""
    calls, requests = [], []

    def worker(name, outputs, cost_usd):
        def wrap(fn):
            async def call(**args):
                calls.append(name)
                if name == stall:
                    await asyncio.Event().wait()          # a handover that never comes back
                return fn(**args)
            return Worker(name, frozenset(outputs), cost_usd, call)
        return wrap

    @worker("billing.find_bill", {"bill"}, 0.04)        # a small agent: one model call at most
    def find_bill(user_id, payee):
        return {"bill": BILLS[(user_id, payee)]}

    @worker("accounts.balance", {"usd"}, 0.0)
    def balance(user_id):
        return {"usd": BALANCES[user_id]}

    @worker("payments.propose", {"request_id"}, 0.0)    # a request that waits for approval, never a payment
    def propose(bill, usd):
        if bill["amount_usd"] > usd:
            raise ValueError("the balance is too low for this bill")
        requests.append(bill["bill_id"])
        return {"request_id": f"REQ-{len(requests)}"}

    @worker("notify.user", {"sent"}, 0.02)              # a model writes the message
    def notify(user_id, request_id):
        return {"sent": f"{user_id}: approve {request_id} in the app"}

    workers = {w.name: w for w in (find_bill, balance, propose, notify)}
    return workers, calls
