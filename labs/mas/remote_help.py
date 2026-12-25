# mas/remote_help.py: call the help agent over A2A, with the same shape as rag_agent.ask_agent.
# In mas/agents.py, swap one import:  from mas.remote_help import ask_agent
# Test alone: HELP_AGENT_TOKEN=change-me uv run python -m mas.remote_help
import asyncio, os, secrets

import httpx
from a2a.client import A2ACardResolver, A2AClientError, ClientConfig, create_client
from a2a.helpers import get_data_parts, get_text_parts, new_text_message
from a2a.types import Role, SendMessageRequest, TaskState

HELP_URL = os.getenv("HELP_AGENT_URL", "http://localhost:8002")
TOKEN = os.environ["HELP_AGENT_TOKEN"]
TIMEOUT_S = float(os.getenv("HELP_TIMEOUT_S", "20"))   # a slow answer beats a coordinator that hangs
RETRIES = 1             # safe only because the help agent never changes anything
CARD_MAJOR = "1."       # the card version this caller was written for
FALLBACK = "The help service is not available right now. Please try again in a few minutes."


async def _ask(question: str, trace_id: str):
    headers = {"Authorization": f"Bearer {TOKEN}",
               "traceparent": f"00-{trace_id}-{secrets.token_hex(8)}-01"}   # W3C trace header
    async with httpx.AsyncClient(timeout=TIMEOUT_S, headers=headers) as http:
        card = await A2ACardResolver(http, HELP_URL).get_agent_card()
        if not card.version.startswith(CARD_MAJOR):
            raise RuntimeError(f"help_agent card is {card.version}, this caller expects {CARD_MAJOR}x")
        client = await create_client(card, client_config=ClientConfig(httpx_client=http, streaming=False))
        # Send only the question. No account ids, no chat history, no billing data.
        message = new_text_message(question, role=Role.ROLE_USER)
        for attempt in range(RETRIES + 1):
            try:
                async for event in client.send_message(SendMessageRequest(message=message)):
                    task = event.task
                    if task.status.state != TaskState.TASK_STATE_COMPLETED:
                        raise RuntimeError(f"help_agent task ended as {TaskState.Name(task.status.state)}")
                    parts = [p for a in task.artifacts for p in a.parts]
                    sources = [s for d in get_data_parts(parts) for s in d.get("sources", [])]
                    return "\n".join(get_text_parts(parts)), sources, task.id
            except A2AClientError as err:
                retry = isinstance(err.__cause__, httpx.TransportError)   # timeouts and drops, never a 401
                if not retry or attempt == RETRIES:
                    raise
                await asyncio.sleep(1)   # same message_id on the retry, so the server can spot a repeat


def ask_agent(question: str, history=None, approve=None, trace_id: str | None = None):
    """Drop-in for rag_agent.ask_agent: returns (text, hits, steps).
    history and approve are accepted so callers need no change, but neither is sent:
    the remote agent gets the question only, and it can never approve a payment."""
    trace_id = trace_id or secrets.token_hex(16)
    try:
        text, sources, task_id = asyncio.run(_ask(question, trace_id))
    except Exception as err:   # the coordinator still answers, and the trace shows why
        return FALLBACK, [], [{"kind": "tool", "name": "a2a:help_agent", "args": {"trace_id": trace_id},
                               "result": f"Error: {err!r}"[:200]}]
    hits = [{**s, "cited": True} for s in sources]   # id, source, heading: what mas/agents.py reads
    # One "tool" step and no "model" steps: the remote agent's model calls stay invisible to your budget.
    return text, hits, [{"kind": "tool", "name": "a2a:help_agent", "args": {"trace_id": trace_id},
                         "result": f"task {task_id} completed"}]


if __name__ == "__main__":
    print(ask_agent("What is the late fee?"))
