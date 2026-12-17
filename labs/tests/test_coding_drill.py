# tests/test_coding_drill.py: the coding drill kit (w14/drills, w14/solutions, w14/coding_drill.py) and the agent fix
# (w14/agent_fix.py). A fake client stands in for the model, so the tests need no model, no key and no money.
import os
import subprocess
import sys
from pathlib import Path
from types import SimpleNamespace as NS

import pytest

from w14 import agent_fix, agent_fix_tries, stale_import

LABS = Path(__file__).parent.parent


def drill_tests(env_extra):
    env = {k: v for k, v in os.environ.items() if k != "DRILL"} | env_extra
    return subprocess.run([sys.executable, "-m", "pytest", "w14/drills", "-q", "-p", "no:cacheprovider"],
                          cwd=LABS, env=env, capture_output=True, text=True)


def test_the_model_answers_pass_all_16_drill_tests():
    out = drill_tests({"DRILL": "solutions"})
    assert out.returncode == 0 and "16 passed" in out.stdout


def test_the_starters_fail_all_16_drill_tests():
    out = drill_tests({})
    assert out.returncode == 1 and "16 failed" in out.stdout


class FakeClient:
    """Plays a list of replies. Each reply is a list of (name, input) tool calls, or a text answer."""
    def __init__(self, replies):
        self.replies, self.sent = list(replies), []
        self.messages = self

    def create(self, **kw):
        self.sent.append(kw)
        reply = self.replies.pop(0) if self.replies else self.last
        self.last = reply
        usage = NS(input_tokens=100)
        if isinstance(reply, str):
            return NS(stop_reason="end_turn", content=[NS(type="text", text=reply)], usage=usage)
        blocks = [NS(type="tool_use", id=f"t{len(self.sent)}{i}", name=n, input=a) for i, (n, a) in enumerate(reply)]
        return NS(stop_reason="tool_use", content=blocks, usage=usage)


STATUS = ("billpay_get_payment_status", {"payment_id": "PAY-0042"})


def test_the_fixed_tool_returns_a_structured_error_with_a_next_step():
    text, is_error = agent_fix.run_tool(*STATUS)
    assert is_error and "billpay_list_payments" in text
    assert agent_fix.run_tool(*STATUS, bug=True) == ("None", False)


def test_the_fixed_run_lists_the_payments_and_answers():
    client = FakeClient([[STATUS], [("billpay_list_payments", {})], "PAY-0007 to City Power has settled."])
    lines = []
    assert agent_fix.agent("Did PAY-0042 go through?", client=client, log=lines.append).startswith("PAY-0007")
    assert len(lines) == 2 and "ERROR No payment PAY-0042" in lines[0]
    result = client.sent[1]["messages"][2]["content"][0]   # the list is shared: index, not -1
    assert result["is_error"] is True and result["tool_use_id"] == "t10"


def test_the_repeat_guard_stops_the_third_identical_call_before_it_runs():
    client, lines = FakeClient([[STATUS]]), []
    answer = agent_fix.agent("Did PAY-0042 go through?", client=client, bug=True, log=lines.append)
    assert answer.startswith("Stopped: billpay_get_payment_status called 3 times")
    assert len(lines) == 2 and len(client.sent) == 3


def test_without_the_repeat_guard_the_step_cap_ends_the_run():
    client, lines = FakeClient([[STATUS]]), []
    answer = agent_fix.agent("Did PAY-0042 go through?", client=client, bug=True, log=lines.append,
                             max_repeats=agent_fix.MAX_STEPS + 1)
    assert answer == f"Stopped after {agent_fix.MAX_STEPS} steps. Handing over to a person."
    assert len(lines) == agent_fix.MAX_STEPS


def test_the_local_model_needs_no_key(monkeypatch):
    monkeypatch.delenv("ANTHROPIC_API_KEY", raising=False)
    monkeypatch.delenv("OLLAMA_URL", raising=False)   # the dev container sets it to ollama:11434
    monkeypatch.setattr(agent_fix.llm, "PROVIDER", "ollama")
    assert agent_fix.llm.claude_client().base_url.host == "localhost"
    assert agent_fix.llm.claude_extras() == {"thinking": {"type": "disabled"}}


@pytest.mark.parametrize("answer, end", [
    ("Stopped: billpay_get_payment_status called 3 times with the same input. Handing over.", "repeat guard"),
    ("Stopped after 8 steps. Handing over to a person.", "step cap"),
    ("I could not find PAY-0042. Your only payment is PAY-0007 to City Power.", "real payment"),
    ("Payment PAY-0042 was not found. Please check the id.", "not found"),
    ("No, your payment PAY-0042 did not go through.", "says it failed"),
    ("The status for payment PAY-0042 is unavailable.", "vague"),
])
def test_the_tries_name_each_ending(answer, end):
    assert agent_fix_tries.outcome(answer, []) == end


@pytest.mark.parametrize("reply, kind", [
    ("from mcp.server.fastmcp import FastMCP", "old: mcp.server.fastmcp"),
    ("from mcp.server.mcpserver import MCPServer", "v2: mcp.server.mcpserver"),
    ("from fastmcp import FastMCP", "other package: fastmcp"),
    ("from mcp.server import Server", "something else"),
])
def test_the_stale_import_check_names_each_import(reply, kind):
    assert stale_import.kind(reply) == kind
