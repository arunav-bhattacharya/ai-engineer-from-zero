# tests/test_keys.py: the labs need no key, and a key never goes to the screen or to a file.
import io
import pathlib
import re

import pytest

import doctor
import llm

LABS = pathlib.Path(__file__).resolve().parents[1]
FAKE = "sk-ant-" + "test-" + "0" * 16   # not a real key: it only has the shape of one. In two parts, so that a search for keys in the files does not find it


@pytest.fixture(autouse=True)
def clean(monkeypatch):
    for env in llm.KEY_ENV.values():
        monkeypatch.delenv(env, raising=False)
    monkeypatch.setattr(llm, "_KEYS", {})
    monkeypatch.setattr(llm, "_CLIENTS", {})


def test_the_default_provider_needs_no_key(monkeypatch):
    monkeypatch.setattr(llm, "PROVIDER", "ollama")
    monkeypatch.setattr(llm.getpass, "getpass", lambda *a: pytest.fail("the local path asked for a key"))
    client = llm.claude_client()
    assert "11434" in str(client.base_url) and client.api_key == "ollama"
    assert llm.claude_model() == llm.MODELS["ollama"]
    assert llm.claude_extras() == {"thinking": {"type": "disabled"}}   # the local model must not think without end
    assert str(llm._client("ollama").base_url).rstrip("/").endswith("/v1")


def test_a_key_from_the_shell_is_used(monkeypatch):
    monkeypatch.setenv("ANTHROPIC_API_KEY", FAKE)
    monkeypatch.setattr(llm, "PROVIDER", "claude")
    assert llm.claude_client().api_key == FAKE
    assert llm.claude_model() == llm.MODELS["claude"] and llm.claude_extras() == {}


def test_a_missing_key_is_asked_once_with_hidden_input(monkeypatch, capsys):
    asked = []
    monkeypatch.setattr(llm.sys, "stdin", type("Tty", (), {"isatty": lambda self: True})())
    monkeypatch.setattr(llm.getpass, "getpass", lambda prompt: asked.append(prompt) or FAKE)
    assert llm.api_key("claude") == FAKE and llm.api_key("claude") == FAKE
    assert len(asked) == 1 and FAKE not in asked[0]
    out = capsys.readouterr()
    assert FAKE not in out.out + out.err


def test_no_terminal_and_no_key_stops_with_a_clear_message(monkeypatch):
    monkeypatch.setattr(llm.sys, "stdin", io.StringIO(""))
    with pytest.raises(SystemExit) as stop:
        llm.api_key("openai")
    assert "OPENAI_API_KEY" in str(stop.value) and "ollama" in str(stop.value)


def test_doctor_shows_no_part_of_a_key(monkeypatch, capsys):
    monkeypatch.setattr(doctor, "results", [])
    doctor.check_keys()
    assert "WARN" not in doctor.results and "FAIL" not in doctor.results   # no key is not a problem
    monkeypatch.setenv("ANTHROPIC_API_KEY", FAKE)
    doctor.check_keys()
    out = capsys.readouterr().out
    assert FAKE not in out and FAKE[-6:] not in out and str(len(FAKE)) not in out


def test_no_setup_file_holds_or_stores_a_key():
    for name in (".env.example", ".envrc.example", "README.md", "starter/overlay/README.md"):
        text = (LABS / name).read_text()
        assert not re.search(r"(API_KEY\s*=\s*\S)|(sk-ant-[A-Za-z0-9])|(sk-[A-Za-z0-9]{20})", text), name
        assert "add-generic-password" not in text and "Keychain" not in text, name
