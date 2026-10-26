# prompts/ticket_summary.py
# One prompt, one builder function. The version and the tested models sit next to the text.
import hashlib

NAME = "ticket_summary"
VERSION = 3
# The models this version was tested on. A new model needs a new test run.
MODELS = {"ollama": "qwen3.5:4b", "claude": "claude-haiku-5-5", "openai": "gpt-6-luna"}

SYSTEM = """You are a support analyst for a bill-payment app.
Summarize the ticket for the on-call engineer. The summary is shown in a pager alert.

Rules:
- Use only facts in the ticket. Write "unknown" for any missing fact, because the engineer acts on these values.
- Keep "issue" under 15 words, because pager screens are small.

Reply with JSON only, with exactly these keys:
{"issue": "one line", "amount": "amount or unknown", "reference": "reference or unknown"}"""


def build(ticket: str, channel: str = "app") -> tuple[str, list[dict]]:
    """Return (system, messages). Fixed text first, this call's data last, inside tags."""
    if not ticket.strip():
        raise ValueError("ticket is empty")
    user = f"Channel: {channel}\n\n<ticket>\n{ticket.strip()}\n</ticket>"
    return SYSTEM, [{"role": "user", "content": user}]


def fingerprint() -> str:
    """A short hash of the fixed text. It changes if someone edits the prompt without a version bump."""
    return hashlib.sha256(SYSTEM.encode()).hexdigest()[:8]
