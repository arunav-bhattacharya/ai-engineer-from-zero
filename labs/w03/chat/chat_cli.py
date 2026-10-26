# w03/chat/chat_cli.py: terminal chat with history, streaming, cost and safe error handling
import os
from w03.chat.providers import StreamBroke, stream_reply  # the repo root is on the import path

PROVIDER = os.getenv("LLM_PROVIDER", "ollama")
SYSTEM = "You are a helpful assistant for a fake bill-payment app. Answer in short, plain sentences."
MAX_MESSAGES = 20  # keep the last 10 user/assistant pairs
# EXAMPLE prices in dollars per million tokens: input, output, cache write, cache read (Oct 2026)
PRICES = {"ollama": (0, 0, 0, 0), "claude": (0.10, 0.50, 0.125, 0.01), "openai": (0.10, 0.50, 0.125, 0.01)}


def turn_cost(u):
    p_in, p_out, p_write, p_read = PRICES[PROVIDER]
    return (u["in"] * p_in + u["out"] * p_out + u["write"] * p_write + u["read"] * p_read) / 1_000_000


def get_reply(history):
    """Stream one reply. Retry once if the stream broke before any text was shown."""
    for attempt in (1, 2):
        usage, reply = {"in": 0, "out": 0, "write": 0, "read": 0}, ""
        try:
            for piece in stream_reply(PROVIDER, history, SYSTEM, usage):
                reply += piece
                print(piece, end="", flush=True)
            return reply, usage, "ok"
        except KeyboardInterrupt:
            print(" [stopped]")
            return reply, usage, "stopped"
        except StreamBroke:
            if reply or attempt == 2:
                return reply, usage, "broken"
            print("[stream broke before any text; retrying once]")
        except Exception as e:  # bad key, spend cap, network: the SDK already retried what it could
            print(f"\n[error] {type(e).__name__}: {e}")
            return "", usage, "error"


def main():
    history, total = [], {"in": 0, "out": 0, "usd": 0.0}
    print(f"Chatting with {PROVIDER}. Commands: /reset /cost /quit")
    while True:
        try:
            text = input("\nyou> ").strip()
        except (EOFError, KeyboardInterrupt):
            break
        if text == "/quit":
            break
        if text == "/reset":
            history.clear()
            print("History cleared.")
            continue
        if text == "/cost":
            print(f"Session: {total['in']} in, {total['out']} out, about ${total['usd']:.4f}")
            continue
        if not text:
            continue

        history.append({"role": "user", "content": text})
        print("bot> ", end="", flush=True)
        reply, usage, status = get_reply(history)
        if status == "stopped" and reply:
            reply += " [stopped by user]"  # keep it, but mark it as unfinished
        elif status != "ok":
            history.pop()  # never save half a reply as if it were whole
            if status == "broken":
                print("\n[reply was cut off and not saved; please ask again]")
            continue
        history.append({"role": "assistant", "content": reply})
        while len(history) > MAX_MESSAGES:
            del history[:2]  # drop the oldest user + assistant pair together

        cost = turn_cost(usage)
        total["in"] += usage["in"] + usage["write"] + usage["read"]
        total["out"] += usage["out"]
        total["usd"] += cost
        print(f"\n[{usage['in']} in, {usage['read']} cached, {usage['out']} out, "
              f"${cost:.5f} this turn, ${total['usd']:.4f} total]")
    print("\nBye.")


if __name__ == "__main__":
    main()
