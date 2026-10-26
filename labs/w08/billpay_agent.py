# w08/billpay_agent.py: a 3-tool bill-pay agent on Claude, with a step cap and a human approval stop.
import os
from datetime import date
import anthropic
from billpay_tools import TOOLS, NEEDS_APPROVAL, run_tool

MODEL = os.getenv("BILLPAY_MODEL", "claude-sonnet-5-5")   # claude-haiku-5-5 is cheaper
MAX_STEPS = 8          # model calls allowed for one user message
USER_ID = "u-100"      # from login in a real app, never from the model
client = anthropic.Anthropic()

SYSTEM = f"""You are the assistant in a bill-payment app. Today is {date.today()}.
Use the tools for every bill, amount, date and status. Never guess numbers.
To pay a bill, find it first, then call billpay_schedule_payment once with the exact values.
The app asks the user to approve every payment. If a tool returns an error, explain it plainly."""


def ask(prompt):
    """input() that treats the end of input (Ctrl+D, or the end of a piped script) as an empty answer."""
    try:
        return input(prompt).strip()
    except EOFError:
        return ""


def approve(name, args):
    """The approval stop. Code asks the human, so no prompt or model output can skip it. No answer means no."""
    print(f"  APPROVAL NEEDED: {name} {args}")
    return ask("  approve? [y/N] ").lower() == "y"


def answer(messages):
    for _ in range(MAX_STEPS):
        resp = client.messages.create(model=MODEL, max_tokens=2048, system=SYSTEM,
                                      tools=TOOLS, messages=messages)
        messages.append({"role": "assistant", "content": resp.content})
        if resp.stop_reason != "tool_use":
            return "".join(b.text for b in resp.content if b.type == "text")
        results = []
        for b in (b for b in resp.content if b.type == "tool_use"):
            if b.name in NEEDS_APPROVAL and not approve(b.name, b.input):
                text, err = "Not executed: the user declined this payment. Ask what they want instead.", True
            else:
                text, err = run_tool(b.name, b.input, USER_ID)
            print(f"  [tool] {b.name} -> {text[:80]}")
            results.append({"type": "tool_result", "tool_use_id": b.id, "content": text, "is_error": err})
        messages.append({"role": "user", "content": results})   # all results, one message
    reply = "Sorry, I could not finish that. A person from support can help."
    messages.append({"role": "assistant", "content": reply})   # keeps the turns alternating
    return reply


if __name__ == "__main__":
    history = []   # the whole chat, so a follow-up like "and that payment?" makes sense
    print("Bill-pay agent. Type quit to stop.")
    while (q := ask("you> ")) and q != "quit":
        history.append({"role": "user", "content": q})
        print("bot>", answer(history))
