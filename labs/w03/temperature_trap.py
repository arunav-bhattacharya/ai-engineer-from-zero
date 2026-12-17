# w03/temperature_trap.py: the same old setting, sent to two providers
import anthropic
from openai import OpenAI

import llm

ASK = [{"role": "user", "content": "Say hi in three words."}]

# Ollama still honors temperature (free, local)
local = OpenAI(base_url=llm.local_url(), api_key="ollama")
resp = local.chat.completions.create(
    model="qwen3.5:4b", messages=ASK, temperature=0, reasoning_effort="none")
print("ollama, temperature=0:", resp.choices[0].message.content)

# The Claude SDK refuses it before anything is sent, so this costs nothing
try:
    anthropic.Anthropic(api_key="not-sent").messages.create(
        model="claude-haiku-5-5", max_tokens=50, messages=ASK, temperature=0.7)
except TypeError as e:
    print("claude:", e)
