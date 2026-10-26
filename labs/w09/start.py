# w09/start.py: start one agent run, show its approval request, and send your decision as an Update.
# Run: uv run python w09/start.py "Pay my power bill in full on its due date"
#      uv run python w09/start.py --ui "Pay my power bill..."   (decide in the Temporal UI instead)
import asyncio
import json
import sys
import uuid

from temporalio.client import Client, WorkflowExecutionStatus

from workflow import AgentInput, BillPayAgent, Decision

USER_ID = "u-100"   # from login in a real app


async def main(question, in_ui):
    client = await Client.connect("localhost:7233")
    handle = await client.start_workflow(BillPayAgent.run, AgentInput(USER_ID, question),
                                         id=f"billpay-agent-{uuid.uuid4().hex[:8]}", task_queue="billpay-agent")
    print("started", handle.id, "| UI: http://localhost:8233")
    shown = None
    while (await handle.describe()).status == WorkflowExecutionStatus.RUNNING:
        pending = await handle.query(BillPayAgent.pending_payment)
        if pending and in_ui and pending["request_id"] != shown:
            shown = pending["request_id"]
            print("approval needed:", pending["tool"], pending["args"])
            print("In the UI, send Update 'decide' with:",
                  json.dumps({"request_id": shown, "approver_id": USER_ID, "approve": True}))
        elif pending and not in_ui:
            print("approval needed:", pending["tool"], pending["args"])
            yes = input("approve? [y/N] ").strip().lower() == "y"
            # An Update waits for the workflow's answer. The validator can reject it first.
            print("workflow says:", await handle.execute_update(
                BillPayAgent.decide, Decision(pending["request_id"], USER_ID, yes)))
        await asyncio.sleep(1)
    print("result:", await handle.result())


if __name__ == "__main__":
    args = sys.argv[1:]
    ui = "--ui" in args
    words = [a for a in args if a != "--ui"]
    asyncio.run(main(" ".join(words) or "Pay my power bill in full on its due date", ui))
