# w03/hello_all.py: one question to each provider that you can use now
import os
import time
from llm import KEY_ENV, chat

QUESTION = "In one sentence, what is an idempotency key?"
# The three errors that you see most. The text of an error is not printed: it can show a part of a key.
HINTS = {"APIConnectionError": "no server answers. Open the Ollama app.",
         "NotFoundError": "the model name is wrong, or the model is not pulled.",
         "AuthenticationError": "the provider did not accept the key."}

for provider in ["ollama", "claude", "openai"]:
    env = KEY_ENV.get(provider)  # None for the local model: it needs no key
    if env and not os.getenv(env):
        # A paid API is your choice. This script does not ask for a key.
        print(f"\n--- {provider}: skipped ({env} is not in this shell)")
        continue
    start = time.perf_counter()
    try:
        reply = chat([{"role": "user", "content": QUESTION}], provider=provider)
    except Exception as e:
        name = type(e).__name__
        reply = f"FAILED: {name}: {HINTS.get(name, 'see the lesson for the fix.')}"
    seconds = time.perf_counter() - start
    print(f"\n--- {provider} ({seconds:.1f}s)\n{reply}")
