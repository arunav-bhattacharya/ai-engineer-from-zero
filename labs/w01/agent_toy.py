# w01/agent_toy.py
# A tiny agent loop with one fake tool. Small local models sometimes skip the
# tool; the Tools and agents section runs agents on a paid model for that reason.
import json

from openai import OpenAI

# Config
MODEL = "qwen3.5:4b"
MAX_STEPS = 5
QUESTION = "Why did payment P-1003 not go through?"
FAKE_PAYMENTS = {"P-1001": "posted", "P-1002": "pending", "P-1003": "failed: card expired"}

client = OpenAI(base_url="http://localhost:11434/v1", api_key="ollama")

TOOLS = [{
    "type": "function",
    "function": {
        "name": "get_payment_status",
        "description": "Look up the status of one bill payment by its ID, like P-1001.",
        "parameters": {
            "type": "object",
            "properties": {"payment_id": {"type": "string"}},
            "required": ["payment_id"],
        },
    },
}]


def get_payment_status(payment_id):
    return FAKE_PAYMENTS.get(payment_id, "not found")


TOOL_FUNCS = {"get_payment_status": get_payment_status}

messages = [{"role": "user", "content": QUESTION}]
for step in range(MAX_STEPS):
    resp = client.chat.completions.create(
        model=MODEL, messages=messages, tools=TOOLS, reasoning_effort="none"
    )
    msg = resp.choices[0].message
    print(f"turn {step + 1}: sent {len(messages)} messages, {resp.usage.prompt_tokens} input tokens")
    if not msg.tool_calls:  # no tool requested: this is the final answer
        print("ANSWER:", msg.content)
        break
    messages.append({"role": "assistant", "content": msg.content or "",
                     "tool_calls": [tc.model_dump() for tc in msg.tool_calls]})
    for tc in msg.tool_calls:
        args = json.loads(tc.function.arguments)
        func = TOOL_FUNCS.get(tc.function.name)
        result = func(args.get("payment_id", "")) if func else "unknown tool"
        print(f"   {tc.function.name}({args}) returned {result!r}")
        messages.append({"role": "tool", "tool_call_id": tc.id, "content": result})
else:
    print("Stopped: hit MAX_STEPS before a final answer")
