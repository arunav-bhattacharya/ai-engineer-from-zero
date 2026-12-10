# w09/autogen_legacy.py: the same two-agent chat in AutoGen 0.7, which is now in maintenance mode.
# Read it to understand older code and interview questions. Start new work on Agent Framework instead.
# A one-off run that adds nothing to pyproject.toml:
#   uv run --with "autogen-agentchat==0.7.5" --with "autogen-ext[openai]==0.7.5" python w09/autogen_legacy.py
import asyncio

from autogen_agentchat.agents import AssistantAgent
from autogen_agentchat.conditions import MaxMessageTermination, TextMentionTermination
from autogen_agentchat.teams import RoundRobinGroupChat
from autogen_ext.models.openai import OpenAIChatCompletionClient

from w08.billpay_tools import run_tool   # the w08/ tools; run w08/billpay_db.py first

USER_ID = "u-100"
model = OpenAIChatCompletionClient(
    model="qwen3.5:4b", base_url="http://localhost:11434/v1", api_key="ollama", reasoning_effort="none",
    model_info={"vision": False, "function_calling": True, "json_output": True,
                "family": "unknown", "structured_output": False})   # AutoGen must be told what a local model can do


def billpay_find_bills(payee: str) -> str:
    """Search the user's bills by payee name, for example 'power'. Read only."""
    return run_tool("billpay_find_bills", {"payee": payee}, USER_ID)[0]


clerk = AssistantAgent("Clerk", model_client=model, tools=[billpay_find_bills], reflect_on_tool_use=True,
                       max_tool_iterations=3, system_message="Find the user's bills with the tool. Repeat its JSON exactly.")
planner = AssistantAgent("Planner", model_client=model,
                         system_message="You cannot pay. Reply with a JSON proposal (bill_id, amount_usd, pay_date, "
                                        "reason), then the words PROPOSAL READY.")
stop = TextMentionTermination("PROPOSAL READY", sources=["Planner"]) | MaxMessageTermination(6)   # first one wins
team = RoundRobinGroupChat([clerk, planner], termination_condition=stop)


async def main():
    result = await team.run(task="Pay my power bill in full on its due date")
    for m in result.messages:
        print(f"  [{m.source}] {str(m.content)[:90]}")
    print("stopped because:", result.stop_reason)   # the approval step stays in your code, as before


asyncio.run(main())
