# w08/openapi_agent.py: the agent loop with tools from the OpenAPI file. A person approves each write. (Local model, free)
#   uv run python w08/openapi_agent.py "Pay my water bill in full on its due date"
import json
import sys

import llm
from agent_loop import run_agent
from load_handlers import registry, snake
from openapi_tools import load, safe_tools
from tool_notes import NOTES

USER_ID = "u-100"                                   # from login in a real app, never from the model
OPS = load()
TOOLS = {t["name"]: t for t in safe_tools(OPS, NOTES)}
HANDLERS = registry(OPS)                            # each tool has its function, or the program stops here
WRITE_NAMES = {op["operationId"] for op in OPS if op["method"] != "GET"}


def ask_person(name, args):
    return input(f"Allow {name} {json.dumps(args)}? [y/N] ").strip().lower() == "y"


def run_tool(name, args, approve=ask_person):
    """Returns (text, is_error). Code checks the names of the arguments, and adds the user."""
    if name not in TOOLS:
        return f"No tool '{name}'. Use one of: {', '.join(TOOLS)}.", True
    schema = TOOLS[name]["input_schema"]
    missing, unknown = set(schema["required"]) - set(args), set(args) - set(schema["properties"])
    if missing or unknown:
        return f"Wrong arguments. Missing: {sorted(missing)}. Not known: {sorted(unknown)}. Call again.", True
    if name in WRITE_NAMES and not approve(name, args):
        return "Not done: the user said no. Do not try again.", True
    try:
        return json.dumps(HANDLERS[name](USER_ID, **{snake(k): v for k, v in args.items()})), False
    except (ValueError, TypeError) as e:
        return f"Error: {e}", True


def call_model(messages):
    return llm.claude_client().messages.create(model=llm.claude_model(), max_tokens=1024, tools=list(TOOLS.values()),
                                               messages=messages, **llm.claude_extras())


if __name__ == "__main__":
    question = " ".join(sys.argv[1:]) or "Pay my water bill in full on its due date"
    print(run_agent(question, model=call_model, tool=run_tool))
