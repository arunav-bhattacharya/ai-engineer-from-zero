# w08/tool_claude.py: one tool, one full round trip on Claude, printed step by step.
import sys

import anthropic
from bills import NAME, DESCRIPTION, PARAMETERS, QUESTION, get_bill

MODEL = "claude-haiku-5-5"       # cheap and fast; use claude-sonnet-5-5 for harder agents
client = anthropic.Anthropic()   # reads ANTHROPIC_API_KEY
question = " ".join(sys.argv[1:]) or QUESTION

# strict=True: the arguments always match the schema. tool_choice stays at its default, "auto".
TOOLS = [{"name": NAME, "description": DESCRIPTION, "input_schema": PARAMETERS, "strict": True}]
messages = [{"role": "user", "content": question}]

# Request 1: the model decides whether it needs the tool.
resp = client.messages.create(model=MODEL, max_tokens=1024, tools=TOOLS, messages=messages)
print("stop_reason:", resp.stop_reason)
for block in resp.content:
    print("  block:", block.type, getattr(block, "input", None) or getattr(block, "text", ""))
if resp.stop_reason != "tool_use":
    raise SystemExit("The model answered without the tool.")

# Your code runs every requested call. The model only asked.
results = []
for block in resp.content:
    if block.type == "tool_use":
        results.append({"type": "tool_result", "tool_use_id": block.id,
                        "content": get_bill(**block.input)})

# Request 2: the assistant turn exactly as it came back, then ONE user turn holding every result.
messages.append({"role": "assistant", "content": resp.content})
messages.append({"role": "user", "content": results})
resp = client.messages.create(model=MODEL, max_tokens=1024, tools=TOOLS, messages=messages)
print("stop_reason:", resp.stop_reason)
print("answer:", "".join(b.text for b in resp.content if b.type == "text"))
