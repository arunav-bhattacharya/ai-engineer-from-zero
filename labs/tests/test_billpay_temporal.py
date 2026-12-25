# tests/test_billpay_temporal.py
"""The durable bill-pay agent of w09 (Durable agents with Temporal) with false activities, on a Temporal dev server.
No model and no key. It needs the temporal command: uv run pytest tests/test_billpay_temporal.py -q"""
import asyncio
import dataclasses
import pathlib
import shutil
import sys

import anthropic
import httpx
import pytest

pytest.importorskip("temporalio")
if not shutil.which("temporal"):
    pytest.skip("the temporal command is not installed", allow_module_level=True)

from temporalio import activity
from temporalio.client import WorkflowUpdateFailedError
from temporalio.exceptions import ApplicationError
from temporalio.testing import ActivityEnvironment, WorkflowEnvironment
from temporalio.worker import Worker

sys.path.insert(0, str(pathlib.Path(__file__).parents[1] / "w09"))   # the labs of w09 import each other by name
import activities
from workflow import DECLINED, NO_ANSWER, AgentInput, BillPayAgent, Decision

PAY = {"bill_id": "BILL-1001", "amount_usd": 84.2, "pay_date": "2030-01-01"}
REPLIES = [   # what the false model answers, in order: find the bill, ask to pay it, then a text
    {"stop_reason": "tool_use", "content": [{"type": "tool_use", "id": "t1", "name": "billpay_find_bills", "input": {"payee": "power"}}]},
    {"stop_reason": "tool_use", "content": [{"type": "tool_use", "id": "t2", "name": "billpay_schedule_payment", "input": PAY}]},
    {"stop_reason": "end_turn", "content": [{"type": "text", "text": "done"}]},
]


def false_activities(calls, seen):
    @activity.defn(name="call_llm")
    async def call_llm(req: activities.LlmRequest) -> dict:
        seen.append(req.messages[-1])
        calls["llm"] += 1
        return REPLIES[min(calls["llm"], 3) - 1]

    @activity.defn(name="run_tool")
    async def run_tool(req: activities.ToolRequest) -> dict:
        calls[req.name] = calls.get(req.name, 0) + 1
        return {"text": "ok", "is_error": False}
    return [call_llm, run_tool]


def run(test):
    """Runs test(client, new_worker), where new_worker() gives a worker with false activities. Returns the counts."""
    calls, seen = {"llm": 0}, []

    async def main():
        async with await WorkflowEnvironment.start_local(dev_server_existing_path=shutil.which("temporal")) as env:
            def new_worker():
                return Worker(env.client, task_queue="billpay-agent", workflows=[BillPayAgent],
                              activities=false_activities(calls, seen))
            await test(env.client, new_worker)
    asyncio.run(main())
    return calls, seen


async def start(client, wait=3600):
    return await client.start_workflow(BillPayAgent.run, AgentInput("u-100", "pay my power bill", wait),
                                       id=f"t-{wait}", task_queue="billpay-agent")


async def pending(handle):
    for _ in range(100):
        p = await handle.query(BillPayAgent.pending_payment)
        if p:
            return p
        await asyncio.sleep(0.1)
    raise AssertionError("no payment waits")


def test_yes_runs_the_payment_once():
    async def test(client, new_worker):
        async with new_worker():
            h = await start(client)
            p = await pending(h)
            assert await h.execute_update(BillPayAgent.decide, Decision(p["request_id"], "u-100", True)) == "approved"
            assert await h.result() == "done"
    calls, _ = run(test)
    assert calls == {"llm": 3, "billpay_find_bills": 1, "billpay_schedule_payment": 1}


def test_no_skips_the_payment_and_tells_the_model():
    async def test(client, new_worker):
        async with new_worker():
            h = await start(client)
            p = await pending(h)
            assert await h.execute_update(BillPayAgent.decide, Decision(p["request_id"], "u-100", False)) == "declined"
            await h.result()
    calls, seen = run(test)
    assert "billpay_schedule_payment" not in calls
    assert seen[-1]["content"][0]["content"] == DECLINED


def test_the_validator_rejects_before_the_history():
    async def test(client, new_worker):
        async with new_worker():
            h = await start(client)
            p = await pending(h)
            for d in (Decision("old-id", "u-100", True), Decision(p["request_id"], "u-200", True)):
                with pytest.raises(WorkflowUpdateFailedError):
                    await h.execute_update(BillPayAgent.decide, d)
            names = [e.WhichOneof("attributes") async for e in h.fetch_history_events()]
            assert not any("update" in n for n in names)          # a rejected Update leaves no event
            await h.execute_update(BillPayAgent.decide, Decision(p["request_id"], "u-100", True))
            await h.result()
    calls, _ = run(test)
    assert calls["billpay_schedule_payment"] == 1


def test_no_answer_in_time_is_a_no():
    async def test(client, new_worker):
        async with new_worker():
            h = await start(client, wait=1)
            await h.result()
    calls, seen = run(test)
    assert "billpay_schedule_payment" not in calls
    assert seen[-1]["content"][0]["content"] == NO_ANSWER


def test_a_new_worker_replays_and_does_not_ask_the_model_again():
    async def test(client, new_worker):
        async with new_worker():                     # the first worker stops while the payment waits
            h = await start(client)
            p = await pending(h)
        async with new_worker():
            await h.execute_update(BillPayAgent.decide, Decision(p["request_id"], "u-100", True))
            await h.result()
    calls, _ = run(test)
    assert calls == {"llm": 3, "billpay_find_bills": 1, "billpay_schedule_payment": 1}


def status_error(code):
    response = httpx.Response(code, request=httpx.Request("POST", "http://localhost:11434/v1/messages"))
    return anthropic.APIStatusError("error", response=response, body=None)


class FalseClient:
    def __init__(self, error):
        self.messages = self
        self.error = error

    def create(self, **kwargs):
        raise self.error


@pytest.mark.parametrize("code, retry", [(404, False), (401, False), (429, True), (500, True)])
def test_a_wrong_request_is_not_retried(monkeypatch, code, retry):
    monkeypatch.setattr(activities, "model_client", lambda: FalseClient(status_error(code)))
    req = activities.LlmRequest("s", [{"role": "user", "content": "hi"}], [])
    with pytest.raises(Exception) as e:
        ActivityEnvironment().run(activities.call_llm, req)
    assert isinstance(e.value, ApplicationError) is not retry


def test_no_connection_is_retried(monkeypatch):
    error = anthropic.APIConnectionError(request=httpx.Request("POST", "http://127.0.0.1:9/v1/messages"))
    monkeypatch.setattr(activities, "model_client", lambda: FalseClient(error))
    with pytest.raises(ApplicationError) as e:
        ActivityEnvironment().run(activities.call_llm, activities.LlmRequest("s", [], []))
    assert not e.value.non_retryable


def test_the_model_client_does_not_retry():
    assert activities.model_client().max_retries == 0


def test_the_practice_fault_loses_only_the_first_reply(monkeypatch, tmp_path):
    monkeypatch.setenv("FAIL_FIRST_PAYMENT", "1")
    monkeypatch.setattr(activities.bp, "run_tool", lambda name, args, user: ('{"payment_id": "PAY-1"}', False))
    req = activities.ToolRequest("billpay_schedule_payment", PAY, "u-100")
    env = ActivityEnvironment()
    with pytest.raises(RuntimeError, match="lost after the write"):
        env.run(activities.run_tool, req)
    env.info = dataclasses.replace(env.info, attempt=2)
    assert env.run(activities.run_tool, req) == {"text": '{"payment_id": "PAY-1"}', "is_error": False}
