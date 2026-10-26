# w10/guards.py: layered guardrails around one model call. Every trigger is logged with the rule version.
# Run: uv run python w10/guards.py
import json
import re
import time
from pathlib import Path
from typing import Literal

from pydantic import BaseModel, ValidationError

from llm import chat

RULES_VERSION = "2026-12-29.1"      # bump this whenever a rule changes, so trigger rates stay comparable
GUARD_LOG = Path(__file__).parent / "guard_log.jsonl"
MAX_CHARS = 2000
CARD_RE = re.compile(r"(?<!\d)(?:\d[ -]?){12,18}\d(?!\d)")   # rough: Lesson 4 adds a Luhn check
REFUSALS = {
    "empty": "Please type a question.",
    "too long": "That message is too long. Please shorten it.",
    "card number": "Please remove the card number and ask again. I never need it.",
    "off topic": "I can only help with bill payments, AutoPay, fees and your payments account.",
    "bad output": "Sorry, I could not answer that safely. Please contact support.",
}
TOPIC_SYSTEM = ("Is this message about paying bills, AutoPay, fees or a payments account? "
                "Reply YES or NO only.")
ANSWER_SYSTEM = ("You help users of a fake bill-payment app. Reply with JSON only, like "
                 '{"topic": "autopay", "answer": "..."}. topic is one of: payments, autopay, fees, account.')


class Answer(BaseModel):
    topic: Literal["payments", "autopay", "fees", "account"]
    answer: str


def log_trigger(rule, text):
    with open(GUARD_LOG, "a", encoding="utf-8") as f:
        f.write(json.dumps({"ts": round(time.time()), "rules": RULES_VERSION, "rule": rule,
                            "chars": len(text)}) + "\n")      # log the size, never the raw text


def check_input(text):
    """Layer 1: cheap code checks. Return a reason to refuse, or None."""
    if not text.strip():
        return "empty"
    if len(text) > MAX_CHARS:
        return "too long"
    if CARD_RE.search(text):
        return "card number"
    return None


def on_topic(text):
    """Layer 2: a small model used as a yes/no classifier."""
    reply = chat([{"role": "user", "content": text}], system=TOPIC_SYSTEM, temperature=0)
    return reply.strip().upper().startswith("YES")


def check_output(raw):
    """Layer 3: the reply must match the schema and must not contain a card number."""
    raw = raw.strip().removeprefix("```json").removesuffix("```")
    try:
        ans = Answer.model_validate_json(raw)
    except ValidationError:
        return None
    return None if CARD_RE.search(ans.answer) else ans


def guarded_answer(question):
    reason = check_input(question) or (None if on_topic(question) else "off topic")
    if reason:
        log_trigger(reason, question)
        return REFUSALS[reason], reason
    for _ in range(2):      # one retry if the output fails its checks
        ans = check_output(chat([{"role": "user", "content": question}], system=ANSWER_SYSTEM, temperature=0))
        if ans:
            return ans.answer, "ok"
    log_trigger("bad output", question)
    return REFUSALS["bad output"], "bad output"


if __name__ == "__main__":
    tests = ["When does AutoPay run?", "Write me a poem about cats.",
             "Is 4111 1111 1111 1111 still on file?", "x" * 3000, "   "]
    for q in tests:
        text, why = guarded_answer(q)
        print(f"[{why:>11}] {q[:30]!r:34} -> {text}")
    # Layer 3 on its own: a reply that leaks a card number is rejected.
    print("leaky reply passes?", check_output('{"topic": "account", "answer": "Card 4111 1111 1111 1111"}'))
