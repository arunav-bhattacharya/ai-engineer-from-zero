# llm.py
import os
import anthropic
from openai import OpenAI

PROVIDER = os.getenv("LLM_PROVIDER", "ollama")   # "ollama" | "claude" | "openai"
MODELS = {"ollama": "qwen3.5:4b", "claude": "claude-haiku-5-5", "openai": "gpt-6-luna"}
_CLIENTS = {}   # one client for each provider and address, made at the first call

def _base_url(provider):
    if provider == "ollama":
        return os.getenv("OLLAMA_URL", "http://localhost:11434") + "/v1"
    return None

def _new_client(provider):
    if provider == "claude":
        return anthropic.Anthropic()
    if provider == "ollama":
        return OpenAI(base_url=_base_url(provider), api_key="ollama")
    return OpenAI()

def _client(provider):
    key = (provider, _base_url(provider))
    if key not in _CLIENTS:
        _CLIENTS[key] = _new_client(provider)
    return _CLIENTS[key]

def takes_temperature(provider, model):
    """True if this provider and model accept a temperature setting."""
    if provider == "ollama":
        return True
    if provider == "claude":
        # API version 2026-10-21 (the anthropic 2.x SDK) removed temperature, top_p and top_k.
        return _client("claude").default_headers.get("anthropic-version", "") < "2026-10-21"
    # The GPT-6 model pages do not mention temperature, so send it only to older chat models.
    return model.startswith(("gpt-4", "gpt-3.5"))

# 4096, not 1024: hidden thinking and the answer share max_tokens (Haiku 5.5 thinks by default).
def chat(messages, system=None, provider=None, model=None, temperature=None, max_tokens=4096, think=False):
    """Send a list of {"role","content"} messages. Returns the reply text."""
    provider = provider or PROVIDER
    # LLM_MODEL changes the default model of the provider that LLM_PROVIDER selects.
    model = model or (os.getenv("LLM_MODEL") if provider == PROVIDER else None) or MODELS[provider]
    # A model that rejects temperature does not get it, so the same script runs on each provider.
    send_temperature = temperature is not None and takes_temperature(provider, model)
    if provider == "claude":
        kwargs = {"model": model, "max_tokens": max_tokens, "messages": messages}
        if system:
            kwargs["system"] = system
        if send_temperature:
            kwargs["temperature"] = temperature
        resp = _client("claude").messages.create(**kwargs)
        return "".join(b.text for b in resp.content if b.type == "text")
    msgs = ([{"role": "system", "content": system}] if system else []) + messages
    kwargs = {"model": model, "messages": msgs}
    if send_temperature:
        kwargs["temperature"] = temperature
    # qwen3.5 thinks before it answers by default; "none" turns that off so local calls stay fast.
    # Pass think=True to let the local model think. Claude and OpenAI ignore this flag.
    if provider == "ollama" and not think:
        kwargs["reasoning_effort"] = "none"
    resp = _client(provider).chat.completions.create(**kwargs)
    return resp.choices[0].message.content

def embed(texts, provider=None):
    """Return one vector per text. Claude has no embedding model, so it falls back to Ollama."""
    provider = provider or PROVIDER
    if provider == "openai":
        client, model = _client("openai"), "text-embedding-3-small"
    else:
        client, model = _client("ollama"), "nomic-embed-text"
    resp = client.embeddings.create(model=model, input=texts)
    return [d.embedding for d in resp.data]
