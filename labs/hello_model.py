# hello_model.py
# Your first call to a model running on your own laptop.
# Setup: done in the lesson "Set up your Mac" (Ollama running, qwen3.5:4b pulled).
# Save it in the root of your course repo and run: uv run python hello_model.py
from openai import OpenAI

import llm

# Config
BASE_URL = llm.local_url()  # Ollama's OpenAI-compatible address (LM Studio with LLM_PROVIDER=lmstudio)
MODEL = "qwen3.5:4b"                    # with 16GB+ of memory, try qwen3.5:9b or gemma4:e4b
SYSTEM = "You are a patient teacher. Use simple words. Keep answers short."

# Ollama ignores the API key, but the client needs some value.
client = OpenAI(base_url=BASE_URL, api_key="ollama")


def ask(messages):
    """Send one request. The model sees only what is in this list."""
    resp = client.chat.completions.create(
        model=MODEL,
        messages=[{"role": "system", "content": SYSTEM}] + messages,
        reasoning_effort="none",  # no thinking step: each answer comes in about 1 second
    )
    print(f"[tokens in: {resp.usage.prompt_tokens}, out: {resp.usage.completion_tokens}]")
    return resp.choices[0].message.content


# Call 1: a normal question.
q1 = {"role": "user", "content": "In two sentences, what is a large language model?"}
a1 = ask([q1])
print(a1, "\n")

# Call 2: a fresh call with no history. The model cannot see call 1.
q2 = {"role": "user", "content": "What did I ask you a moment ago?"}
print(ask([q2]), "\n")

# Call 3: resend the history yourself, the way every chat app does.
print(ask([q1, {"role": "assistant", "content": a1}, q2]))
