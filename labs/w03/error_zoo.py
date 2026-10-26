# w03/error_zoo.py: trigger three kinds of failure and read their classes (none reaches a model)
import anthropic
from openai import OpenAI

ASK = [{"role": "user", "content": "hi"}]
local = OpenAI(base_url="http://localhost:11434/v1", api_key="ollama", max_retries=0)


def claude(client):
    return client.messages.create(model="claude-haiku-5-5", max_tokens=20, messages=ASK)


cases = {
    "bad key (Claude)": lambda: claude(anthropic.Anthropic(api_key="bad-key", max_retries=0)),
    "wrong model (Ollama)": lambda: local.chat.completions.create(model="qwen9:404b", messages=ASK),
    "nothing listening": lambda: claude(
        anthropic.Anthropic(base_url="http://127.0.0.1:9", api_key="x", max_retries=0)),
}

for name, call in cases.items():
    try:
        call()
    except Exception as e:  # on purpose: we want to see every class
        print(f"{name:22} {type(e).__name__:22} status={getattr(e, 'status_code', None)}")
