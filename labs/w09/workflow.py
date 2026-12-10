# w09/workflow.py: the agent loop from w08/ as a durable Temporal workflow. It only decides;
# activities do the work. After a crash, replay reuses recorded results instead of asking again.
import asyncio
from dataclasses import dataclass
from datetime import timedelta

from temporalio import workflow
from temporalio.common import RetryPolicy

with workflow.unsafe.imports_passed_through():
    from activities import LlmRequest, ToolRequest, call_llm, run_tool
    from w08.billpay_tools import NEEDS_APPROVAL, TOOLS

MAX_STEPS = 8
APPROVAL_WAIT = timedelta(hours=24)
LLM_RETRY = RetryPolicy(initial_interval=timedelta(seconds=2), maximum_interval=timedelta(seconds=30))
SYSTEM = ("You are the assistant in a FAKE bill-payment app. Use the tools for every bill, amount and date. "
          "To pay a bill, find it first, then call billpay_schedule_payment once. The user approves every payment.")


@dataclass
class AgentInput:
    user_id: str
    question: str


@dataclass
class Decision:
    request_id: str
    approver_id: str
    approve: bool


@workflow.defn
class BillPayAgent:
    def __init__(self) -> None:
        self.user_id = ""
        self.pending: dict | None = None      # the payment waiting for a person, if any
        self.decision: Decision | None = None

    @workflow.query
    def pending_payment(self) -> dict | None:
        return self.pending

    @workflow.update
    def decide(self, d: Decision) -> str:
        self.decision, self.pending = d, None   # one decision per request
        return "approved" if d.approve else "denied"

    @decide.validator
    def check_decision(self, d: Decision) -> None:
        # Runs before anything is written to history. Raising here rejects the update.
        if self.pending is None or d.request_id != self.pending["request_id"]:
            raise ValueError("no pending payment with that request_id")
        if d.approver_id != self.user_id:
            raise ValueError("only the account holder can approve")

    async def ask_human(self, name: str, args: dict) -> bool:
        self.decision = None
        self.pending = {"request_id": str(workflow.uuid4()), "tool": name, "args": args}
        workflow.logger.info("waiting for approval of %s", self.pending["request_id"])   # silent on replay
        try:   # waiting costs no compute, even for a day
            await workflow.wait_condition(lambda: self.decision is not None, timeout=APPROVAL_WAIT)
        except asyncio.TimeoutError:
            self.pending = None
            return False                       # silence never approves
        return self.decision.approve

    @workflow.run
    async def run(self, inp: AgentInput) -> str:
        self.user_id = inp.user_id
        messages = [{"role": "user", "content": inp.question}]
        for _ in range(MAX_STEPS):
            reply = await workflow.execute_activity(
                call_llm, LlmRequest(SYSTEM, messages, TOOLS), retry_policy=LLM_RETRY,
                start_to_close_timeout=timedelta(seconds=60),      # one attempt
                schedule_to_close_timeout=timedelta(minutes=10))   # all attempts together
            messages.append({"role": "assistant", "content": reply["content"]})
            if reply["stop_reason"] != "tool_use":
                await workflow.wait_condition(workflow.all_handlers_finished)
                return "".join(b["text"] for b in reply["content"] if b["type"] == "text")
            results = []
            for b in (b for b in reply["content"] if b["type"] == "tool_use"):
                if b["name"] in NEEDS_APPROVAL and not await self.ask_human(b["name"], b["input"]):
                    out = {"text": "Not executed: the user declined or did not answer in time.", "is_error": True}
                else:
                    out = await workflow.execute_activity(run_tool, ToolRequest(b["name"], b["input"], self.user_id),
                                                          start_to_close_timeout=timedelta(seconds=30))
                results.append({"type": "tool_result", "tool_use_id": b["id"],
                                "content": out["text"], "is_error": out["is_error"]})
            messages.append({"role": "user", "content": results})
        return "Sorry, I could not finish that. A person from support can help."
