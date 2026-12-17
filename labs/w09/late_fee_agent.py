# w09/late_fee_agent.py: a small Google ADK agent, served as an A2A server.
# ADK lives in envs/adk (it pins an older OpenTelemetry, and LiteLLM needs openai<3). Set it up once:
#   uv init --bare --no-workspace --name env-adk envs/adk
#   uv add --project envs/adk "google-adk[a2a]==2.13.0" "litellm>=1.106" mcp   (LiteLLM imports mcp)
# Run: uv run --project envs/adk uvicorn --app-dir w09 late_fee_agent:a2a_app --host 127.0.0.1 --port 8001
import os

from google.adk.a2a.utils.agent_to_a2a import to_a2a
from google.adk.agents import LlmAgent
from google.adk.models.lite_llm import LiteLlm

PORT = 8001
# LiteLLM talks to local Ollama through its OpenAI-compatible API. This file runs in envs/adk, without llm.py,
# so the address is here: for LM Studio, set LLM_BASE_URL=http://localhost:1234/v1.
# For a paid model, change the model string (for example "anthropic/claude-haiku-5-5").
MODEL = LiteLlm(
    model="openai/qwen3.5:4b",
    api_base=os.getenv("LLM_BASE_URL", "http://localhost:11434/v1"),
    api_key="ollama",
    reasoning_effort="none",   # qwen3.5 thinks by default; llm.py turns it off the same way
)

FEE_USD = 25.0   # the same fake rule as the w09d1 MCP server
GRACE_DAYS = 2


def late_fee(days_late: int) -> dict:
    """Return the late fee in US dollars for a payment that posts this many days after its due date."""
    fee = FEE_USD if days_late > GRACE_DAYS else 0.0
    return {"days_late": days_late, "fee_usd": fee}


root_agent = LlmAgent(
    name="late_fee_agent",
    model=MODEL,
    description="Works out late fees for the FAKE Acme BillPay product.",
    instruction="You answer late fee questions. Always call late_fee for the number. Reply in one or two sentences.",
    tools=[late_fee],
)

# to_a2a builds the Agent Card from the agent's name, description and tools, and returns a
# Starlette app. It does not open a port itself, so PORT must match the uvicorn --port.
a2a_app = to_a2a(root_agent, port=PORT)
