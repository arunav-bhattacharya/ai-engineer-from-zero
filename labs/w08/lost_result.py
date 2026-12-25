# w08/lost_result.py: send the results back, or forget them, and compare the two answers
#   uv run python w08/lost_result.py   # the local model: no key, no cost
import llm
from bills import DESCRIPTION, NAME, PARAMETERS, run_tool

if llm.PROVIDER == "claude":
    raise SystemExit("The Claude API returns a 400 error for a lost result. Run this file on the local model.")

TOOLS = [{"name": NAME, "description": DESCRIPTION, "input_schema": PARAMETERS}]
question = {"role": "user", "content": "What do I owe on BILL-1001 and BILL-1002?"}


def ask(messages):
    return llm.claude_client().messages.create(model=llm.claude_model(), max_tokens=600, tools=TOOLS,
                                               messages=messages, **llm.claude_extras())


first = ask([question])
calls = [b for b in first.content if b.type == "tool_use"]
print("calls in one reply:", [(b.name, b.input) for b in calls])
turn = {"role": "assistant", "content": first.content}
results = [{"type": "tool_result", "tool_use_id": b.id, "content": run_tool(b.name, b.input)[0]} for b in calls]

for label, content in [("each result", results), ("no result", "And?")]:
    reply = ask([question, turn, {"role": "user", "content": content}])
    print(f"\n--- {label} ---")
    print("".join(b.text for b in reply.content if b.type == "text"))
