# tests/test_frameworks.py
"""Checks for the framework bots that need no framework and no model."""
import tomllib
from pathlib import Path

from fw import compare

ROOT = Path(__file__).parent.parent


def test_local_model_does_not_think():
    # With thinking on, one question used the full 120 s of the LlamaIndex timeout.
    assert "thinking=False" in (ROOT / "fw/li_rag.py").read_text()
    assert '"reasoning": False' in (ROOT / "fw/lc_rag.py").read_text()


def test_code_lines_skips_blanks_and_comments(tmp_path, monkeypatch):
    (tmp_path / "a.py").write_text("# note\n\nx = 1\ny = 2  # two\n")
    monkeypatch.setattr(compare, "ROOT", tmp_path)
    assert compare.code_lines("a.py") == 2


def test_each_env_pins_exact_framework_versions():
    for env, package in (("langchain", "langchain-anthropic"), ("llamaindex", "llama-index-llms-openai")):
        deps = tomllib.loads((ROOT / f"envs/{env}/pyproject.toml").read_text())["project"]["dependencies"]
        assert any(d.startswith(package + "==") for d in deps)
        assert (ROOT / f"envs/{env}/uv.lock").exists()
