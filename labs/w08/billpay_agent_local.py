# w08/billpay_agent_local.py: the same agent on a local model, through Ollama's native /api/chat. Free.
# This lab uses Ollama's own /api/ endpoints, so it runs on Ollama also with LLM_PROVIDER=lmstudio.
from datetime import date
import httpx
from billpay_tools import TOOLS, NEEDS_APPROVAL, run_tool

URL = "http://localhost:11434/api/chat"
MODEL = "qwen3.5:9b"   # qwen3.5:4b runs too, but misses more tool calls
MAX_STEPS = 6
USER_ID = "u-100"

# Same tools in Ollama's shape: input_schema becomes function.parameters.
LOCAL_TOOLS = [{"type": "function", "function": {"name": t["name"], "description": t["description"],
                                                 "parameters": t["input_schema"]}} for t in TOOLS]
SYSTEM = (f"You are the assistant in a bill-payment app. Today is {date.today()}. "
          "You are in a loop and can call tools several times. Use tools for every number. "
          "To pay, find the bill, then call billpay_schedule_payment once. The app asks the user to approve.")


def ask(prompt):
    """input() that treats the end of input (Ctrl+D, or the end of a piped script) as an empty answer."""
    try:
        return input(prompt).strip()
    except EOFError:
        return ""


def answer(messages):
    for _ in range(MAX_STEPS):
        body = {"model": MODEL, "messages": messages, "tools": LOCAL_TOOLS, "stream": False, "think": False}
        msg = httpx.post(URL, json=body, timeout=300).json()["message"]
        messages.append(msg)
        if not msg.get("tool_calls"):
            return msg.get("content", "")
        for call in msg["tool_calls"]:
            name, args = call["function"]["name"], call["function"]["arguments"]   # an object, not a string
            if name in NEEDS_APPROVAL and ask(f"  APPROVAL NEEDED: {name} {args}\n  approve? [y/N] ").lower() != "y":
                text = "Not executed: the user declined this payment."
            else:
                text, _ = run_tool(name, args, USER_ID)
            print(f"  [tool] {name} -> {text[:80]}")
            messages.append({"role": "tool", "tool_name": name, "content": text})
    return "Sorry, I could not finish that. A person from support can help."


if __name__ == "__main__":
    history = [{"role": "system", "content": SYSTEM}]
    print("Local bill-pay agent. Type quit to stop.")
    while (q := ask("you> ")) and q != "quit":
        history.append({"role": "user", "content": q})
        print("bot>", answer(history))
