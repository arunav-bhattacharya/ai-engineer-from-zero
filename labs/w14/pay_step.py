# w14/pay_step.py: a payment Activity that is safe to retry. Its idempotency key is the workflow
# Run ID plus the Activity ID, which stay the same on every retry of this step (Temporal's advice).
# The demo runs the Activity twice in Temporal's test environment to act out a crash and a retry.
# Needs temporalio (as in w09d5): uv add temporalio, then: uv run python w14/pay_step.py
import asyncio
import dataclasses
from dataclasses import dataclass

from temporalio import activity
from temporalio.testing import ActivityEnvironment

PAYMENTS = {}   # stand-in for the payments service: idempotency key -> payment record


@dataclass
class PayRequest:
    bill_id: str
    amount_cents: int


def payments_api_charge(key, req):
    """A fake payments API that honors idempotency keys, as real payment APIs do."""
    if key in PAYMENTS:
        return PAYMENTS[key]              # a repeat: return the first result, charge nothing
    PAYMENTS[key] = {"payment_id": f"PAY-{len(PAYMENTS) + 1:04d}", "bill_id": req.bill_id,
                     "amount_cents": req.amount_cents}
    return PAYMENTS[key]


@activity.defn
async def schedule_payment(req: PayRequest) -> dict:
    info = activity.info()
    key = f"{info.workflow_run_id}:{info.activity_id}"   # the same on every retry of this step
    return payments_api_charge(key, req)


async def main():
    env = ActivityEnvironment()
    req = PayRequest("BILL-1001", 8_450)
    first = await env.run(schedule_payment, req)
    # Pretend the worker crashed before Temporal recorded the result. The retry is attempt 2.
    env.info = dataclasses.replace(env.info, attempt=2)
    retry = await env.run(schedule_payment, req)
    print("first:", first)
    print(f"retry: {retry} (attempt {env.info.attempt})")
    print("payments stored:", len(PAYMENTS))


if __name__ == "__main__":
    asyncio.run(main())
