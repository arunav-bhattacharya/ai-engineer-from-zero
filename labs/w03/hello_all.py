# w03/hello_all.py: send the same question to all three providers
import os
import time
from llm import chat

QUESTION = "In one sentence, what is an idempotency key?"

# Show which keys are set, without ever printing them
for name in ("ANTHROPIC_API_KEY", "OPENAI_API_KEY"):
    print(f"{name}: {'set' if os.getenv(name) else 'MISSING'}")

for provider in ["ollama", "claude", "openai"]:
    start = time.perf_counter()
    try:
        reply = chat([{"role": "user", "content": QUESTION}], provider=provider)
    except Exception as e:  # missing key, Ollama not running, wrong model name
        reply = f"FAILED: {type(e).__name__}: {e}"
    seconds = time.perf_counter() - start
    print(f"\n--- {provider} ({seconds:.1f}s)\n{reply}")
