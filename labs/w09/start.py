# w09/start.py: start one agent run, show its approval request, and send your decision as an Update.
# Run: uv run python w09/start.py "Pay my power bill in full on its due date"
#      uv run python w09/start.py --ui "Pay my water bill in full today"   (decide in the Temporal UI instead)
#      uv run python w09/start.py --wait 30 --ui                            (send nothing: no answer means no)
import argparse
import asyncio
import json
import uuid

from temporalio.client import Client, WorkflowExecutionStatus
from workflow import APPROVAL_WAIT, AgentInput, BillPayAgent, Decision

USER_ID = "u-100"   # from login in a real app


def ask(prompt):
    """input() that treats the end of input (Ctrl+D, or the end of a piped script) as an empty answer."""
    try:
        return input(prompt).strip()
    except EOFError:
        return ""


async def main(question, in_ui, wait):
    client = await Client.connect("localhost:7233")
    handle = await client.start_workflow(BillPayAgent.run, AgentInput(USER_ID, question, wait),
                                         id=f"billpay-agent-{uuid.uuid4().hex[:8]}", task_queue="billpay-agent")
    print("started", handle.id, "| UI: http://localhost:8233")
    shown = None
    while (await handle.describe()).status == WorkflowExecutionStatus.RUNNING:
        pending = await handle.query(BillPayAgent.pending_payment)
        if pending and pending["request_id"] != shown:
            shown = pending["request_id"]
            print("approval needed:", pending["tool"], pending["args"])
            if in_ui:
                print("In the UI, send Update 'decide' with:",
                      json.dumps({"request_id": shown, "approver_id": USER_ID, "approve": True}))
            else:
                yes = ask("approve? [y/N] ").lower() == "y"
                # An Update waits for the answer of the workflow. The validator can reject it first.
                print("workflow says:", await handle.execute_update(
                    BillPayAgent.decide, Decision(shown, USER_ID, yes)))
        await asyncio.sleep(1)
    print("result:", await handle.result())


if __name__ == "__main__":
    p = argparse.ArgumentParser()
    p.add_argument("question", nargs="*")
    p.add_argument("--ui", action="store_true", help="print the Update for the Web UI, and do not ask here")
    p.add_argument("--wait", type=int, default=int(APPROVAL_WAIT.total_seconds()), help="seconds a payment waits for a person (default 1 day)")
    a = p.parse_args()
    asyncio.run(main(" ".join(a.question) or "Pay my power bill in full on its due date", a.ui, a.wait))
