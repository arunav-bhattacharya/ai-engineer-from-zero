# w09/activities.py: everything that touches the outside world. Temporal records each result
# and retries failures; the workflow itself never does I/O. Used by w09/worker.py.
import os
from dataclasses import dataclass

import anthropic
from temporalio import activity
from temporalio.exceptions import ApplicationError

from w08 import billpay_tools as bp   # the Week 8 tools, unchanged

MODEL = os.getenv("BILLPAY_MODEL", "claude-sonnet-5-5")
NON_RETRYABLE = {400, 401, 403, 404, 422}      # our request is wrong, so a retry cannot help
client = anthropic.Anthropic(max_retries=0)   # retries belong to Temporal; two retry layers multiply


@dataclass
class LlmRequest:
    system: str
    messages: list
    tools: list


@dataclass
class ToolRequest:
    name: str
    args: dict
    user_id: str


@activity.defn
def call_llm(req: LlmRequest) -> dict:
    """Ask the model for its next step. Returns plain dicts, because Temporal stores the result."""
    activity.logger.info("call_llm: asking the model (attempt %d)", activity.info().attempt)
    try:
        resp = client.messages.create(model=MODEL, max_tokens=2048, system=req.system,
                                      tools=req.tools, messages=req.messages)
    except anthropic.APIStatusError as e:
        if e.status_code in NON_RETRYABLE:
            raise ApplicationError(f"model call rejected ({e.status_code})", non_retryable=True) from e
        raise   # 429, 5xx and overloaded: Temporal retries with backoff
    return {"stop_reason": resp.stop_reason,
            "content": [b.model_dump(exclude_none=True) for b in resp.content]}


@activity.defn
def run_tool(req: ToolRequest) -> dict:
    """Run one Week 8 tool. schedule_payment is idempotent, so a retry never pays twice."""
    activity.logger.info("run_tool: %s %s", req.name, req.args)
    text, is_error = bp.run_tool(req.name, req.args, req.user_id)
    return {"text": text, "is_error": is_error}
