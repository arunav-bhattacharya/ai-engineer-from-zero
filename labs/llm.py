# llm.py
import getpass
import json
import os
import pathlib
import sys
import anthropic
from openai import OpenAI

PROVIDER = os.getenv("LLM_PROVIDER", "ollama")   # "ollama" | "lmstudio" | "claude" | "openai"
# The default models are short-life facts: they come from facts.json next to this file (with a source and a check date),
# so a new model id changes in one place. The lesson shows the same values written out.
_FACTS = {f["id"]: f["value"] for f in json.loads(pathlib.Path(__file__).with_name("facts.json").read_text())["facts"]}
MODELS = {"ollama": _FACTS["model.local"], "lmstudio": _FACTS["model.lmstudio"],
          "claude": _FACTS["model.claude"], "openai": _FACTS["model.openai"]}
EMBEDDERS = {"ollama": "nomic-embed-text", "lmstudio": _FACTS["model.lmstudio.embed"], "openai": "text-embedding-3-small"}
# The local runtimes and their addresses: the one place for them. Ollama is the default. LM Studio is optional
# (LLM_PROVIDER=lmstudio, after `lms server start`). A variable in the shell changes an address (the w10 Dockerfile sets OLLAMA_URL).
LOCAL_URLS = {"ollama": ("OLLAMA_URL", "http://localhost:11434"), "lmstudio": ("LMSTUDIO_URL", "http://localhost:1234")}
_CLIENTS = {}   # one client for each provider and address, made at the first call
KEY_ENV = {"claude": "ANTHROPIC_API_KEY", "openai": "OPENAI_API_KEY"}
_KEYS = {}      # a key that you typed at the prompt: it stays in memory and goes away with the process

def api_key(provider):
    """Return the key of a paid provider. No code here writes it to a file or prints it."""
    env = KEY_ENV[provider]
    key = os.getenv(env) or _KEYS.get(provider)
    if key:
        return key
    if not sys.stdin.isatty():
        raise SystemExit(f"{provider} needs a key: set {env} in this shell. LLM_PROVIDER=ollama needs no key.")
    # getpass hides the input, so the key is not on the screen and not in the shell history.
    _KEYS[provider] = getpass.getpass(f"{env} (hidden, not saved): ").strip()
    return _KEYS[provider]

def local_runtime():
    """The local runtime of this run: LLM_PROVIDER if it is local, else Ollama (a paid provider falls back to it)."""
    return PROVIDER if PROVIDER in LOCAL_URLS else "ollama"

def is_local(provider=None):
    """True for a local runtime (Ollama or LM Studio): no key, no cost."""
    return (provider or PROVIDER) in LOCAL_URLS

def local_root(runtime=None):
    """The root address of the local runtime (local_runtime() if you give none), with or without /v1 in the variable:
    the w10 Dockerfile sets OLLAMA_URL with /v1. The Messages API of the Claude SDK starts here."""
    env, default = LOCAL_URLS[runtime or local_runtime()]
    return os.getenv(env, default).rstrip("/").removesuffix("/v1")

def local_url(runtime=None):
    """The OpenAI-compatible address of the local runtime: the base_url for OpenAI(...)."""
    return local_root(runtime) + "/v1"

def local_model(runtime=None):
    """The default model id of the local runtime. LLM_MODEL changes it."""
    return (os.getenv("LLM_MODEL") if is_local() else None) or MODELS[runtime or local_runtime()]

def _ollama_root():   # the old name, kept for the labs that use it
    return local_root("ollama")

def _base_url(provider):
    if provider in LOCAL_URLS:
        return local_url(provider)
    return None

def _new_client(provider):
    if provider == "claude":
        return anthropic.Anthropic(api_key=api_key("claude"))
    if provider in LOCAL_URLS:   # a local server ignores the key, so a fixed word is enough
        return OpenAI(base_url=_base_url(provider), api_key=provider)
    return OpenAI(api_key=api_key("openai"))

def _client(provider):
    key = (provider, _base_url(provider))
    if key not in _CLIENTS:
        _CLIENTS[key] = _new_client(provider)
    return _CLIENTS[key]

def claude_client():
    """A Claude SDK client. With LLM_PROVIDER=claude it calls the paid API; if not, it calls the local model."""
    if PROVIDER == "claude":
        return _client("claude")
    key = ("claude-sdk", local_root())
    if key not in _CLIENTS:
        # Ollama and LM Studio answer the Messages API at the root address. They ignore the key, so a fixed word is enough.
        _CLIENTS[key] = anthropic.Anthropic(base_url=key[1], api_key=local_runtime())
    return _CLIENTS[key]

def claude_model():
    """The model name that goes with claude_client()."""
    if PROVIDER == "claude":
        return os.getenv("LLM_MODEL") or MODELS["claude"]
    return (os.getenv("LLM_MODEL") if is_local() else None) or MODELS[local_runtime()]

def claude_extras():
    """Extra arguments for messages.create() that go with claude_client()."""
    # Measured with qwen3.5:4b on Ollama: with thinking on, the local model used 4096 tokens and gave no answer.
    return {} if PROVIDER == "claude" else {"thinking": {"type": "disabled"}}

def takes_temperature(provider, model):
    """True if this provider and model accept a temperature setting."""
    if provider in LOCAL_URLS:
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
    # Ollama and LM Studio both accept it. Pass think=True to let the local model think. Claude and OpenAI ignore this flag.
    if provider in LOCAL_URLS and not think:
        kwargs["reasoning_effort"] = "none"
    resp = _client(provider).chat.completions.create(**kwargs)
    return resp.choices[0].message.content

def embed(texts, provider=None):
    """Return one vector per text. Claude has no embedding model, so it falls back to the local runtime."""
    provider = provider or PROVIDER
    if provider not in EMBEDDERS:
        provider = local_runtime()
    client, model = _client(provider), EMBEDDERS[provider]
    resp = client.embeddings.create(model=model, input=texts)
    return [d.embedding for d in resp.data]
