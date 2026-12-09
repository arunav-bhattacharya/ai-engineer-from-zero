# llm.py
import os
import anthropic
from openai import OpenAI

PROVIDER = os.getenv("LLM_PROVIDER", "ollama")   # "ollama" | "claude" | "openai"
MODELS = {"ollama": "qwen3.5:4b", "claude": "claude-haiku-5-5", "openai": "gpt-6-luna"}

def _openai_client(provider):
    if provider == "ollama":
        return OpenAI(base_url="http://localhost:11434/v1", api_key="ollama")
    return OpenAI()

# 4096, not 1024: hidden thinking and the answer share max_tokens (Haiku 5.5 thinks by default).
def chat(messages, system=None, provider=None, model=None, temperature=None, max_tokens=4096, think=False):
    """Send a list of {"role","content"} messages. Returns the reply text."""
    provider = provider or PROVIDER
    model = model or MODELS[provider]
    if provider == "claude":
        kwargs = {"model": model, "max_tokens": max_tokens, "messages": messages}
        if system:
            kwargs["system"] = system
        # Newer Claude models do not take a temperature setting, so it is skipped here.
        resp = anthropic.Anthropic().messages.create(**kwargs)
        return "".join(b.text for b in resp.content if b.type == "text")
    msgs = ([{"role": "system", "content": system}] if system else []) + messages
    kwargs = {"model": model, "messages": msgs}
    # Hosted GPT-6 models reject temperature unless reasoning is off, so only the local model gets it.
    if temperature is not None and provider == "ollama":
        kwargs["temperature"] = temperature
    # qwen3.5 thinks before it answers by default; "none" turns that off so local calls stay fast.
    # Pass think=True to let the local model think. Claude and OpenAI ignore this flag.
    if provider == "ollama" and not think:
        kwargs["reasoning_effort"] = "none"
    resp = _openai_client(provider).chat.completions.create(**kwargs)
    return resp.choices[0].message.content

def embed(texts, provider=None):
    """Return one vector per text. Claude has no embedding model, so it falls back to Ollama."""
    provider = provider or PROVIDER
    if provider == "openai":
        client, model = OpenAI(), "text-embedding-3-small"
    else:
        client, model = _openai_client("ollama"), "nomic-embed-text"
    resp = client.embeddings.create(model=model, input=texts)
    return [d.embedding for d in resp.data]
