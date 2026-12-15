# w03/error_zoo.py: get each error class of the SDK from a fake server, and one real error from Ollama
#   uv run python w03/error_zoo.py    # no key, no cost; no call gets to a paid API
import anthropic
from openai import OpenAI

from w03 import fake_errors

ASK = [{"role": "user", "content": "hi"}]
GROUP = {400: "you fix the request", 401: "you fix the request", 403: "you fix the request",
         404: "you fix the request", 413: "you fix the request", 402: "a person acts",
         429: "wait, then retry", 500: "wait, then retry", 504: "wait, then retry", 529: "wait, then retry"}

server = fake_errors.start()
client = anthropic.Anthropic(base_url=server.url, api_key="fake", max_retries=0)  # no SDK retries here

for mode in ("400", "401", "402", "403", "404", "413", "429", "spend-cap", "500", "504", "529"):
    try:
        client.messages.create(model=f"fake-{mode}", max_tokens=20, messages=ASK)
    except anthropic.APIStatusError as e:
        details = (e.body.get("error") or {}).get("details") or {}
        group = "a person acts" if details.get("error_code") else GROUP[e.status_code]
        print(f"{mode:10} {type(e).__name__:22} {e.body['error']['type']:22} {group}")

# Two real failures on your Mac: a model name that Ollama does not have, and a port with no server.
local = OpenAI(base_url="http://localhost:11434/v1", api_key="ollama", max_retries=0)
dead = anthropic.Anthropic(base_url="http://127.0.0.1:9", api_key="fake", max_retries=0)
for name, call in {
    "no model": lambda: local.chat.completions.create(model="qwen9:404b", messages=ASK),
    "no server": lambda: dead.messages.create(model="x", max_tokens=20, messages=ASK),
}.items():
    try:
        call()
    except Exception as e:  # on purpose: the script shows each class
        print(f"{name:10} {type(e).__name__:22} status={getattr(e, 'status_code', None)}")
