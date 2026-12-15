# w03/system_place.py: one chat and one set of rules, sent in the three API shapes
#   uv run python w03/system_place.py    # the local model answers all three: no key, no cost
import anthropic
from openai import OpenAI

MODEL = "qwen3.5:4b"
SYSTEM = "You are a support assistant for a fake bill-payment app. Reply in one sentence."
history = [
    {"role": "user", "content": "My bill is due on the 20th."},
    {"role": "assistant", "content": "Thanks. Your bill is due on the 20th."},
    {"role": "user", "content": "Can I move it to the 25th?"},
]
# Ollama answers the three APIs at one address. It ignores the key, so a fixed word is enough.
claude_sdk = anthropic.Anthropic(base_url="http://localhost:11434", api_key="ollama")
openai_sdk = OpenAI(base_url="http://localhost:11434/v1", api_key="ollama")


def show(name, request):
    """Print where the rules are in this request: its fields, and the roles in its list."""
    turns = request.get("messages") or request.get("input")
    print(f"--- {name}\nfields: {sorted(request)}\nroles in the list: {[m['role'] for m in turns]}")


# 1. Messages API (Claude): the rules are a field of their own, next to the list.
request = {"model": MODEL, "max_tokens": 1024, "system": SYSTEM, "messages": history}
show("Messages API", request)
resp = claude_sdk.messages.create(**request, thinking={"type": "disabled"})
print("reply:", "".join(b.text for b in resp.content if b.type == "text"), "\n")

# 2. Chat Completions: the rules are the first message of the list.
request = {"model": MODEL, "messages": [{"role": "system", "content": SYSTEM}] + history}
show("Chat Completions", request)
resp = openai_sdk.chat.completions.create(**request, reasoning_effort="none")
print("reply:", resp.choices[0].message.content, "\n")

# 3. Responses API: the rules are `instructions`, and the list is `input`.
request = {"model": MODEL, "instructions": SYSTEM, "input": history}
show("Responses API", request)
resp = openai_sdk.responses.create(**request, reasoning={"effort": "none"})
print("reply:", resp.output_text)
