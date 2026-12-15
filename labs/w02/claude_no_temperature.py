# w02/claude_no_temperature.py: the Claude SDK takes no temperature, so the tone goes in the prompt
#   uv run python w02/claude_no_temperature.py                       # the local model: no key, no cost
#   LLM_PROVIDER=claude uv run python w02/claude_no_temperature.py   # the paid API: your choice (4 short calls, less than 1 cent)
import anthropic

import llm

PROMPT = "Write a one-line reminder that a credit card bill is due on Friday."
MESSAGES = [{"role": "user", "content": PROMPT}]

client = llm.claude_client()  # the local model, or the paid API with LLM_PROVIDER=claude
model = "claude-sonnet-5-5" if llm.PROVIDER == "claude" else llm.claude_model()

# 1. The anthropic 2.x SDK has no temperature argument. Old tutorial code fails in Python, before a call goes out.
try:
    client.messages.create(model=model, max_tokens=1024, messages=MESSAGES, temperature=0)
except TypeError as e:
    print("SDK refused:", e)

# 2. A client that you build by hand can put temperature in the body. The paid API answers 400. Ollama accepts the field.
try:
    client.messages.create(model=model, max_tokens=1024, messages=MESSAGES,
                           extra_body={"temperature": 0}, **llm.claude_extras())
    print("The local model accepted temperature in the body. The paid API refuses it.\n")
except anthropic.BadRequestError as e:
    print(f"API refused with {e.status_code}: {str(e)[:120]}\n")

# 3. Send no sampling setting. The prompt sets the tone. On the paid API, effort sets how hard the model works.
extras = {"output_config": {"effort": "low"}} if llm.PROVIDER == "claude" else llm.claude_extras()
for run in range(3):
    resp = client.messages.create(
        model=model,
        max_tokens=1024,   # includes any hidden thinking tokens
        messages=MESSAGES,
        **extras,
    )
    text = "".join(b.text for b in resp.content if b.type == "text")
    print(f"{run + 1}. {text.strip()}")
