# w02/claude_no_temperature.py
# Shows that current Claude models refuse temperature, and how to steer with effort instead.
# Needs ANTHROPIC_API_KEY. Four short calls cost well under one cent.
import anthropic

MODEL = "claude-sonnet-5-5"
PROMPT = "Write a one-line reminder that a credit card bill is due on Friday."
MESSAGES = [{"role": "user", "content": PROMPT}]

client = anthropic.Anthropic()

# 1. The anthropic 2.x SDK has no temperature argument, so old tutorial code fails in Python.
try:
    client.messages.create(model=MODEL, max_tokens=1024, messages=MESSAGES, temperature=0)
except TypeError as e:
    print("SDK refused:", e)

# 2. A hand-built HTTP client might still send it. The API itself answers with a 400.
try:
    client.messages.create(model=MODEL, max_tokens=1024, messages=MESSAGES, extra_body={"temperature": 0})
except anthropic.BadRequestError as e:
    print(f"API refused with {e.status_code}: {str(e)[:120]}\n")

# 3. Leave sampling alone. The effort setting says how hard the model should think.
for run in range(3):
    resp = client.messages.create(
        model=MODEL,
        max_tokens=1024,   # includes any hidden thinking tokens
        messages=MESSAGES,
        output_config={"effort": "low"},
    )
    text = "".join(b.text for b in resp.content if b.type == "text")
    print(f"{run + 1}. {text.strip()}")
