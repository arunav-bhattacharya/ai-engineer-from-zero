# w08/tool_claude.py: one tool and one full round trip in the format of Claude (the Messages API)
#   uv run python w08/tool_claude.py                       # the local model: no key, no cost
#   LLM_PROVIDER=claude uv run python w08/tool_claude.py   # the paid API: your choice
import sys

import llm
from bills import DESCRIPTION, NAME, PARAMETERS, QUESTION, SYSTEM, run_tool

client, model = llm.claude_client(), llm.claude_model()
question = " ".join(sys.argv[1:]) or QUESTION

# strict: the Claude API makes the arguments match the schema. The local server does not promise this.
TOOLS = [{"name": NAME, "description": DESCRIPTION, "input_schema": PARAMETERS, "strict": True}]
messages = [{"role": "user", "content": question}]


def ask():
    return client.messages.create(model=model, max_tokens=1024, system=SYSTEM, tools=TOOLS, messages=messages,
                                  **llm.claude_extras())


# Request 1: the model decides if it needs the tool.
resp = ask()
print("stop_reason:", resp.stop_reason)
for block in resp.content:
    print("  block:", block.type, getattr(block, "input", None) or getattr(block, "text", ""))
if resp.stop_reason != "tool_use":
    raise SystemExit("The model answered without the tool.")

# Your code runs each call. The model only asked.
results = []
for block in resp.content:
    if block.type == "tool_use":
        text, is_error = run_tool(block.name, block.input)
        results.append({"type": "tool_result", "tool_use_id": block.id, "content": text, "is_error": is_error})

# Request 2: the reply of the model as it came, then ONE user message with each result.
messages.append({"role": "assistant", "content": resp.content})
messages.append({"role": "user", "content": results})
resp = ask()
print("stop_reason:", resp.stop_reason)
print("answer:", "".join(b.text for b in resp.content if b.type == "text") or "none, the model asks for a tool again")
