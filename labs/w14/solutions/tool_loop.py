# w14/solutions/tool_loop.py: a model answer for Drill 3. Try the drill before you read it.
#   uv run python w14/solutions/tool_loop.py     an offline demo: a fake model that loops forever
import json

MODEL = "qwen3.5:9b"   # the local model in Ollama, as in agent_fix.py


def run_agent(client, question, tools, run_tool, max_steps=6, max_repeats=3):
    messages = [{"role": "user", "content": question}]
    seen = {}
    for _ in range(max_steps):
        reply = client.messages.create(model=MODEL, max_tokens=1024, tools=tools, messages=messages)
        if reply.stop_reason != "tool_use":             # end_turn, max_tokens, refusal...
            return "".join(b.text for b in reply.content if b.type == "text")
        messages.append({"role": "assistant", "content": reply.content})
        results = []
        for block in (b for b in reply.content if b.type == "tool_use"):
            call = (block.name, json.dumps(block.input, sort_keys=True))
            seen[call] = seen.get(call, 0) + 1
            if seen[call] >= max_repeats:
                return f"STOPPED: repeated call to {block.name}"
            text, is_error = run_tool(block.name, block.input)
            print(f"  {block.name} {block.input} -> {'ERROR ' if is_error else ''}{text}")
            results.append({"type": "tool_result", "tool_use_id": block.id, "content": text, "is_error": is_error})
        messages.append({"role": "user", "content": results})
    return "STOPPED: step limit"


if __name__ == "__main__":
    from types import SimpleNamespace as NS

    class LoopingModel:              # always asks for the same call, like the buggy agent in the lesson
        def __init__(self):
            self.messages = self

        def create(self, **kw):
            block = NS(type="tool_use", id=f"t{len(kw['messages'])}", name="get_status", input={"payment_id": "PAY-0042"})
            return NS(stop_reason="tool_use", content=[block])

    print(run_agent(LoopingModel(), "Did PAY-0042 go through?", [], lambda name, inp: ("None", False)))
