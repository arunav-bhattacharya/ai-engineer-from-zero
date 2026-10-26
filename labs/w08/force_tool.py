# w08/force_tool.py: force a tool call on two Claude models and see which one refuses. Costs well under a cent.
import anthropic
from bills import DESCRIPTION, NAME, PARAMETERS, QUESTION

client = anthropic.Anthropic()
TOOLS = [{"name": NAME, "description": DESCRIPTION, "input_schema": PARAMETERS}]
CHOICE = {"type": "any"}   # "must call some tool". Change it to {"type": "auto"} and run again.

for model in ("claude-haiku-5-5", "claude-sonnet-5-5"):
    try:
        resp = client.messages.create(model=model, max_tokens=300, tools=TOOLS, tool_choice=CHOICE,
                                      messages=[{"role": "user", "content": QUESTION}])
        print(f"{model}: stop_reason={resp.stop_reason}")
    except anthropic.BadRequestError as e:
        print(f"{model}: HTTP {e.status_code}: {e.body['error']['message'][:90]}")
