# w09/sdk_peek.py: look inside both agent SDKs without a single model call.
# Run: uv run --with "openai-agents==0.24.0" --with "claude-agent-sdk==0.2.174" python w09/sdk_peek.py
import importlib.metadata as m
import inspect

from agents import Agent, function_tool
from claude_agent_sdk import ClaudeAgentOptions

print("openai-agents", m.version("openai-agents"))
print("  approval flag on a tool:", "needs_approval" in inspect.signature(function_tool).parameters)
print("  handoffs on an agent:", "handoffs" in Agent.__dataclass_fields__)
print("claude-agent-sdk", m.version("claude-agent-sdk"))
for name in ("can_use_tool", "hooks", "permission_mode", "allowed_tools"):
    print(f"  {name} option:", name in ClaudeAgentOptions.__dataclass_fields__)
