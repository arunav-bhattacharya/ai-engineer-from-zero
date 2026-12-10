# w09/billpay_groupchat.py: the same helper as a group chat in Microsoft Agent Framework, AutoGen's successor.
# Two agents share one conversation. Plain code picks who speaks next, and two caps stop runaway loops.
# Add once: uv add "agent-framework-core>=1.23" agent-framework-openai agent-framework-orchestrations
# Run: uv run python w09/billpay_groupchat.py   (the API moves fast, so check the current Agent Framework docs)
import asyncio
import json
import re
import sqlite3
import sys
from typing import Annotated

from agent_framework import Agent, tool
from agent_framework.openai import OpenAIChatCompletionClient
from agent_framework.orchestrations import GroupChatBuilder, GroupChatState

from w08.billpay_tools import DB_PATH, run_tool   # the w08/ tools; run w08/billpay_db.py first

USER_ID = "u-100"     # comes from login, never from the model
MAX_ROUNDS = 4        # cap on turns in the group chat
MAX_TOOL_LOOPS = 3    # cap on model calls inside one agent's turn
client = OpenAIChatCompletionClient(model="qwen3.5:4b", base_url="http://localhost:11434/v1", api_key="ollama",
                                    function_invocation_configuration={"max_iterations": MAX_TOOL_LOOPS})
# OpenAI: OpenAIChatClient(model="gpt-6-luna") from the same module. Claude: the agent-framework-anthropic package.


@tool
def billpay_find_bills(payee: Annotated[str, "Part of the payee name, for example 'power'. '' for all."]) -> str:
    """Search the user's bills by payee name. Returns JSON. Read only."""
    return run_tool("billpay_find_bills", {"payee": payee}, USER_ID)[0]


NO_THINK = {"reasoning_effort": "none"}   # qwen3.5 thinks by default; llm.py turns it off the same way
clerk = Agent(client=client, name="Clerk", tools=[billpay_find_bills], default_options=NO_THINK,
              instructions="You find the user's bills with the tool and repeat the tool's JSON exactly.")
planner = Agent(client=client, name="Planner", default_options=NO_THINK,
                instructions="You cannot pay. Reply with only a JSON proposal: bill_id, amount_usd, pay_date, reason.")


def next_speaker(state: GroupChatState) -> str:   # code, not a model, picks the speaker: cheap and predictable
    return ["Clerk", "Planner"][state.current_round % 2]


def planner_done(conversation) -> bool:           # stop as soon as the planner has written a proposal
    return any(m.author_name == "Planner" and '"bill_id"' in m.text for m in conversation)


def check(p):
    """Plain-code checker: the bill is this user's, unpaid, and the amount is above 0 and at most what is due."""
    with sqlite3.connect(DB_PATH) as conn:
        row = conn.execute("SELECT amount_due_cents FROM bills WHERE bill_id = ? AND user_id = ? AND status = 'UNPAID'",
                           (p.get("bill_id"), USER_ID)).fetchone()
    if row is None:
        return f"{p.get('bill_id')} is not an unpaid bill of this user"
    return None if 0 < round(p["amount_usd"] * 100) <= row[0] else f"amount {p['amount_usd']} is not allowed"


async def main(request):
    chat = GroupChatBuilder(participants=[clerk, planner], selection_func=next_speaker, output_from="all",
                            termination_condition=planner_done, max_rounds=MAX_ROUNDS).build()
    turns = (await chat.run(request)).get_outputs()   # one response per turn, in order
    for t in turns:
        print(f"  [{t.messages[-1].author_name}] {t.text[:90]}")
    said = next((t.text for t in reversed(turns) if t.messages[-1].author_name == "Planner"), "")
    found = re.search(r"\{.*\}", said, re.S)
    if not found:
        sys.exit("no proposal within the round cap, so nothing is paid")
    p = json.loads(found.group(0))
    if problem := check(p):
        sys.exit(f"blocked by the checker: {problem}")
    if input(f"Pay ${p['amount_usd']:.2f} for {p['bill_id']} on {p['pay_date']}? yes/no: ").strip().lower() != "yes":
        sys.exit("not paid")
    args = {k: p[k] for k in ("bill_id", "amount_usd", "pay_date")}
    print(run_tool("billpay_schedule_payment", args, USER_ID)[0])


if __name__ == "__main__":
    asyncio.run(main(sys.argv[1] if len(sys.argv) > 1 else "Pay my power bill in full on its due date"))
