# w09/activities.py: everything that touches the outside world. Temporal records each result
# and retries failures; the workflow itself never does I/O. Used by w09/worker.py.
# The model is local (Ollama, through llm.py), so a run is free and needs no key.
# Claude is your choice: LLM_PROVIDER=claude with your own ANTHROPIC_API_KEY in the shell of the worker.
import os
from dataclasses import dataclass

import anthropic
from temporalio import activity
from temporalio.exceptions import ApplicationError

import llm
from w08 import billpay_tools as bp  # the w08/ tools, unchanged

NON_RETRYABLE = {400, 401, 403, 404, 422}      # our request is wrong, so a retry cannot help


def model_client():
    # Retries belong to Temporal. The SDK retries 2 times by default, and two retry layers multiply.
    return llm.claude_client().with_options(max_retries=0)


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
        resp = model_client().messages.create(model=llm.claude_model(), max_tokens=2048, system=req.system,
                                              tools=req.tools, messages=req.messages, **llm.claude_extras())
    except anthropic.APIStatusError as e:
        if e.status_code in NON_RETRYABLE:
            raise ApplicationError(f"model call rejected ({e.status_code})", non_retryable=True) from e
        raise   # 429, 5xx and overloaded: Temporal retries with backoff
    except anthropic.APIConnectionError:
        # The model server is down. Temporal retries; a short error keeps the history and the log small.
        raise ApplicationError("cannot reach the model server", type="ModelUnreachable") from None
    return {"stop_reason": resp.stop_reason,
            "content": [b.model_dump(exclude_none=True) for b in resp.content]}


@activity.defn
def run_tool(req: ToolRequest) -> dict:
    """Run one w08/ tool. schedule_payment is idempotent, so a retry never pays twice."""
    activity.logger.info("run_tool: %s %s (attempt %d)", req.name, req.args, activity.info().attempt)
    text, is_error = bp.run_tool(req.name, req.args, req.user_id)
    # A practice fault: FAIL_FIRST_PAYMENT=1 loses the reply of the first payment attempt, after the write.
    if os.getenv("FAIL_FIRST_PAYMENT") == "1" and req.name in bp.NEEDS_APPROVAL and activity.info().attempt == 1:
        raise RuntimeError(f"the reply was lost after the write: {text}")
    return {"text": text, "is_error": is_error}
