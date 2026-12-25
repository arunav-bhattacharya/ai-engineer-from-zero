# w14/drills/tool_loop.py
"""Drill 3 (12 minutes): a tool-calling loop with guards that do not trust the model.

Write run_agent(client, question, tools, run_tool, max_steps=6, max_repeats=3). It returns the answer text.
client.messages.create(model=..., max_tokens=..., tools=..., messages=...) returns a reply with
.stop_reason ("tool_use", "end_turn", ...) and .content: a list of blocks, each with .type "text"
(and .text) or .type "tool_use" (and .id, .name, .input). run_tool(name, input) returns (text, is_error).
1. Start the messages with one user message: the question.
2. While stop_reason is "tool_use": add the reply as an assistant message (content = reply.content),
   run EVERY tool_use block, then add ONE user message with a tool_result per block, in order:
   {"type": "tool_result", "tool_use_id": block.id, "content": text, "is_error": is_error}.
3. Return the joined text blocks of the first reply whose stop_reason is not "tool_use".
4. Make at most max_steps model calls. If the loop needs more, return "STOPPED: step limit".
5. Count each (name, json.dumps(input, sort_keys=True)) request. When one reaches max_repeats,
   return f"STOPPED: repeated call to {name}" without running it.
Tests: uv run pytest w14/drills -k loop
"""
import json  # noqa: F401  (you will need it)

MODEL = "qwen3.5:9b"   # the local model in Ollama, as in agent_fix.py


def run_agent(client, question, tools, run_tool, max_steps=6, max_repeats=3):
    raise NotImplementedError("your code here")
