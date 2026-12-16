# w08/force_tool.py: does the model obey tool_choice?
#   uv run python w08/force_tool.py                       # the local model: no key, no cost
#   LLM_PROVIDER=claude uv run python w08/force_tool.py   # the paid API, two models: your choice
import anthropic

import llm
from bills import DESCRIPTION, NAME, PARAMETERS, QUESTION

TOOLS = [{"name": NAME, "description": DESCRIPTION, "input_schema": PARAMETERS}]
TESTS = [("any", "Hello, how are you?"),   # any: the model must call a tool, also here
         ("none", QUESTION)]               # none: the model must not call a tool, also here
models = ["claude-haiku-5-5", "claude-sonnet-5-5"] if llm.PROVIDER == "claude" else [llm.claude_model()]

for model in models:
    for choice, question in TESTS:
        try:
            resp = llm.claude_client().messages.create(
                model=model, max_tokens=300, tools=TOOLS, tool_choice={"type": choice},
                messages=[{"role": "user", "content": question}], **llm.claude_extras())
            called = any(b.type == "tool_use" for b in resp.content)
            print(f"{model}  tool_choice={choice:4}  {'a tool call' if called else 'no tool call'}")
        except anthropic.BadRequestError as e:
            print(f"{model}  tool_choice={choice:4}  HTTP {e.status_code}")
