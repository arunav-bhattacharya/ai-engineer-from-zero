# mas/help_a2a_server.py: the Week 8 help agent (rag_agent.ask_agent), served as a remote A2A agent.
# Add once: uv add "a2a-sdk[http-server]>=1.2.3"   (it fits the main project; ADK does not)
# Run: HELP_AGENT_TOKEN=change-me uv run uvicorn mas.help_a2a_server:app --host 127.0.0.1 --port 8002
import asyncio, hmac, json, os, time

from a2a.helpers import new_data_part, new_task_from_user_message, new_text_part
from a2a.server.agent_execution import AgentExecutor, RequestContext
from a2a.server.events import EventQueue
from a2a.server.request_handlers import DefaultRequestHandler
from a2a.server.routes import create_agent_card_routes, create_jsonrpc_routes
from a2a.server.tasks import InMemoryTaskStore, TaskUpdater
from a2a.types import (AgentCapabilities, AgentCard, AgentInterface, AgentSkill,
                       HTTPAuthSecurityScheme, SecurityRequirement, SecurityScheme, StringList)
from starlette.applications import Starlette
from starlette.middleware import Middleware
from starlette.middleware.base import BaseHTTPMiddleware
from starlette.responses import JSONResponse

import rag_agent.agent as rag   # Week 8: rag.ask_agent(question) -> (text, hits, steps)
rag.TOOLS = rag.DOC_TOOLS   # docs only: a remote caller must never reach the account tools

PORT = 8002
TOKEN = os.environ["HELP_AGENT_TOKEN"]   # one shared secret per caller; real setups use OAuth or mTLS
CARD = AgentCard(
    name="help_agent", version="1.0.0",  # bump the version whenever skills or inputs change
    description="Answers Acme BillPay policy and FAQ questions from the help docs, with sources.",
    supported_interfaces=[AgentInterface(url=f"http://localhost:{PORT}/", protocol_binding="JSONRPC", protocol_version="1.0")],
    capabilities=AgentCapabilities(streaming=True),
    default_input_modes=["text/plain"], default_output_modes=["text/plain", "application/json"],
    skills=[AgentSkill(id="answer_help_question", name="Answer a help question", tags=["help", "faq"],
                       description="Policy and FAQ answers. Never sees account data.",
                       examples=["What is the late fee?", "When does AutoPay run?"])],
    security_schemes={"bearer": SecurityScheme(http_auth_security_scheme=HTTPAuthSecurityScheme(scheme="bearer"))},
    security_requirements=[SecurityRequirement(schemes={"bearer": StringList()})],
)


class HelpExecutor(AgentExecutor):
    async def execute(self, context: RequestContext, event_queue: EventQueue) -> None:
        task = TaskUpdater(event_queue, context.task_id, context.context_id)
        if not context.current_task:   # a new task: send the Task object first (state SUBMITTED)
            await event_queue.enqueue_event(new_task_from_user_message(context.message))
        await task.start_work()        # state WORKING
        text, hits, _steps = await asyncio.to_thread(   # approve: never wait on a terminal, never pay
            rag.ask_agent, context.get_user_input(), approve=lambda name, args: False)
        sources = [{k: h[k] for k in ("id", "source", "heading")} for h in hits if h["cited"]]
        # Send only the answer and its sources. Chunks and internal steps stay on this side.
        await task.add_artifact([new_text_part(text), new_data_part({"sources": sources})], name="answer")
        await task.complete()

    async def cancel(self, context: RequestContext, event_queue: EventQueue) -> None:
        await TaskUpdater(event_queue, context.task_id, context.context_id).cancel()


async def auth_and_trace(request, call_next):
    start, path = time.time(), request.url.path
    if path != "/.well-known/agent-card.json":   # the card is public; everything else needs the token
        sent = request.headers.get("authorization", "").removeprefix("Bearer ")
        if not hmac.compare_digest(sent.encode(), TOKEN.encode()):
            return JSONResponse({"error": "unauthorized"}, status_code=401, headers={"WWW-Authenticate": "Bearer"})
    response = await call_next(request)
    trace_id = request.headers.get("traceparent", "00-none-").split("-")[1]   # same id as the caller's trace
    print(json.dumps({"agent": "help_agent", "trace_id": trace_id, "path": path,
                      "status": response.status_code, "ms": round((time.time() - start) * 1000)}), flush=True)
    return response


handler = DefaultRequestHandler(agent_executor=HelpExecutor(), task_store=InMemoryTaskStore(), agent_card=CARD)
app = Starlette(routes=[*create_agent_card_routes(CARD, cache_control="public, max-age=300"),
                        *create_jsonrpc_routes(handler, "/")],
                middleware=[Middleware(BaseHTTPMiddleware, dispatch=auth_and_trace)])
