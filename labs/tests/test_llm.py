# tests/test_llm.py: llm.py with fake clients. No network, no keys.
from types import SimpleNamespace

import pytest

import llm


class FakeChat:
    """Records each create() call and returns a Chat Completions shape."""
    def __init__(self, log):
        self.completions = SimpleNamespace(create=self.create)
        self.log = log

    def create(self, **kwargs):
        self.log.append(kwargs)
        return SimpleNamespace(choices=[SimpleNamespace(message=SimpleNamespace(content="ok"))])


class FakeOpenAI:
    def __init__(self, base_url=None):
        self.base_url = base_url
        self.log = []
        self.chat = FakeChat(self.log)
        self.embeddings = SimpleNamespace(create=self.embed)

    def embed(self, model, input):
        self.log.append({"model": model, "input": input})
        return SimpleNamespace(data=[SimpleNamespace(embedding=[0.0]) for _ in input])


class FakeAnthropic:
    def __init__(self, api_version):
        self.default_headers = {"anthropic-version": api_version}
        self.log = []
        self.messages = SimpleNamespace(create=self.create)

    def create(self, **kwargs):
        self.log.append(kwargs)
        return SimpleNamespace(content=[SimpleNamespace(type="thinking", text=""),
                                        SimpleNamespace(type="text", text="ok")])


@pytest.fixture
def fakes(monkeypatch):
    """Put fake clients in place of the real ones. Returns the list of clients made."""
    made = []
    version = {"claude": "2026-10-21"}

    def new_client(provider):
        if provider == "claude":
            client = FakeAnthropic(version["claude"])
        else:
            client = FakeOpenAI(llm._base_url(provider))
        made.append((provider, client))
        return client

    monkeypatch.setattr(llm, "_new_client", new_client)
    llm._CLIENTS.clear()
    monkeypatch.delenv("LLM_MODEL", raising=False)
    monkeypatch.delenv("OLLAMA_URL", raising=False)
    yield SimpleNamespace(made=made, version=version)
    llm._CLIENTS.clear()


ASK = [{"role": "user", "content": "hi"}]


def test_one_client_per_provider(fakes):
    llm.chat(ASK, provider="ollama")
    llm.chat(ASK, provider="ollama")
    llm.embed(["a"], provider="ollama")
    llm.chat(ASK, provider="claude")
    llm.chat(ASK, provider="claude")
    assert [p for p, _ in fakes.made] == ["ollama", "claude"]


def test_llm_model_env_overrides_the_default(fakes, monkeypatch):
    monkeypatch.setenv("LLM_MODEL", "qwen3.5:9b")
    llm.chat(ASK, provider="ollama")
    assert fakes.made[0][1].log[-1]["model"] == "qwen3.5:9b"
    llm.chat(ASK, provider="ollama", model="other")       # model= still wins for one call
    assert fakes.made[0][1].log[-1]["model"] == "other"
    llm.chat(ASK, provider="claude")                      # another provider keeps its own default
    assert fakes.made[1][1].log[-1]["model"] == llm.MODELS["claude"]


def test_ollama_url_env_sets_the_base_url(fakes, monkeypatch):
    monkeypatch.setenv("OLLAMA_URL", "http://host.docker.internal:11434")
    llm.chat(ASK, provider="ollama")
    assert fakes.made[0][1].base_url == "http://host.docker.internal:11434/v1"


def test_ollama_keeps_temperature_and_thinking_switch(fakes):
    llm.chat(ASK, provider="ollama", temperature=0)
    sent = fakes.made[0][1].log[-1]
    assert sent["temperature"] == 0 and sent["reasoning_effort"] == "none"
    llm.chat(ASK, provider="ollama", think=True)
    assert "reasoning_effort" not in fakes.made[0][1].log[-1]


def test_current_claude_api_gets_no_sampling_settings(fakes):
    assert llm.chat(ASK, provider="claude", system="s", temperature=0.7) == "ok"
    sent = fakes.made[0][1].log[-1]
    assert not {"temperature", "top_p", "top_k"} & set(sent)
    assert sent["system"] == "s" and sent["model"] == llm.MODELS["claude"]


def test_older_claude_api_version_gets_temperature(fakes):
    fakes.version["claude"] = "2023-06-01"
    llm.chat(ASK, provider="claude", temperature=0.2)
    assert fakes.made[0][1].log[-1]["temperature"] == 0.2


def test_openai_temperature_depends_on_the_model(fakes):
    llm.chat(ASK, provider="openai", temperature=0)                  # GPT-6: llm.py sends no temperature
    assert "temperature" not in fakes.made[0][1].log[-1]
    llm.chat(ASK, provider="openai", model="gpt-4.1-mini", temperature=0)
    assert fakes.made[0][1].log[-1]["temperature"] == 0
    assert "reasoning_effort" not in fakes.made[0][1].log[-1]


def test_takes_temperature_table(fakes):
    assert llm.takes_temperature("ollama", "qwen3.5:4b")
    assert not llm.takes_temperature("claude", "claude-haiku-5-5")
    assert not llm.takes_temperature("openai", "gpt-6-luna")
    assert llm.takes_temperature("openai", "gpt-4o")


def test_ollama_url_with_v1_is_not_doubled(fakes, monkeypatch):
    monkeypatch.setenv("OLLAMA_URL", "http://host.docker.internal:11434/v1")     # as the w10 Dockerfile sets it
    llm.chat(ASK, provider="ollama")
    assert fakes.made[0][1].base_url == "http://host.docker.internal:11434/v1"
