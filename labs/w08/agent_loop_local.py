# w08/agent_loop_local.py: the same loop, tools and guards on a local model (Ollama, free).
# Add --trace to print what the message list holds before every model call.
import json
import sys

from openai import OpenAI
from agent_loop import MAX_RUN_TOKENS, MAX_STEPS, TOOLS, run_tool

MODEL = "qwen3.5:4b"     # qwen3.5:9b misses fewer calls
MAX_TOKENS = 1024        # per reply, like max_tokens on Claude
client = OpenAI(base_url="http://localhost:11434/v1", api_key="ollama")
LOCAL_TOOLS = [{"type": "function", "function": {"name": t["name"], "description": t["description"],
                                                 "parameters": t["input_schema"]}} for t in TOOLS]


def run_agent(question):
    messages, used, seen = [{"role": "user", "content": question}], 0, set()
    for step in range(1, MAX_STEPS + 1):
        if used > MAX_RUN_TOKENS:
            return f"Stopped: run budget spent ({used} tokens)."
        if "--trace" in sys.argv:
            print(f"  call {step} sends: {' '.join(m['role'] for m in messages)}")
        resp = client.chat.completions.create(model=MODEL, messages=messages, tools=LOCAL_TOOLS,
                                              max_tokens=MAX_TOKENS, reasoning_effort="none")
        used += resp.usage.total_tokens
        msg, finish = resp.choices[0].message, resp.choices[0].finish_reason
        if not msg.tool_calls:   # "stop" is a real answer; "length" means the reply was cut off
            return msg.content if finish == "stop" else f"[{finish}] {msg.content}"
        messages.append({"role": "assistant", "content": msg.content or "",
                         "tool_calls": [c.model_dump() for c in msg.tool_calls]})
        for call in msg.tool_calls:
            args = json.loads(call.function.arguments)
            key = (call.function.name, json.dumps(args, sort_keys=True))   # guard 3: no exact repeats
            if key in seen:
                text = "Not run: you already made this exact call. Use the earlier result."
            else:
                text, _ = run_tool(call.function.name, args)
            seen.add(key)
            print(f"step {step}: {call.function.name}({args}) -> {text[:70]}")
            messages.append({"role": "tool", "tool_call_id": call.id, "content": text})
    return f"Stopped after {MAX_STEPS} steps without a final answer."


if __name__ == "__main__":
    question = " ".join(a for a in sys.argv[1:] if a != "--trace")
    print(run_agent(question or "Did payments PAY-0042 and PAY-0043 go through? If one failed, how much is still due?"))
