# w03/chat/chat_cli.py: a chat in the terminal with history, a stream, a cost line and safe error handling
#   uv run python w03/chat/chat_cli.py                       # the local model: no key, no cost
#   LLM_PROVIDER=claude uv run python w03/chat/chat_cli.py   # a paid API: your choice (or: openai)
import llm
from w03.chat.providers import StreamBroke, stream_reply  # the folder of the labs is on the import path

SYSTEM = "You are an assistant for a bill-payment app. Answer in short sentences."
MAX_MESSAGES = 20  # keep the last 10 pairs of a user message and its answer
# EXAMPLE prices in dollars for one million tokens: input, output, cache write, cache read
PRICES = {"ollama": (0, 0, 0, 0), "claude": (0.10, 0.50, 0.125, 0.01), "openai": (0.10, 0.50, 0.125, 0.01)}


def turn_cost(u):
    p_in, p_out, p_write, p_read = PRICES[llm.PROVIDER]
    return (u["in"] * p_in + u["out"] * p_out + u["write"] * p_write + u["read"] * p_read) / 1_000_000


def get_reply(history):
    """Stream one reply. Retry one time if the stream broke before the first text."""
    for attempt in (1, 2):
        usage, reply = {"in": 0, "out": 0, "write": 0, "read": 0}, ""
        try:
            for piece in stream_reply(history, SYSTEM, usage):
                reply += piece
                print(piece, end="", flush=True)
            return reply, usage, "ok"
        except KeyboardInterrupt:
            print(" [stopped]")
            return reply, usage, "stopped"
        except StreamBroke:
            if reply or attempt == 2:
                return reply, usage, "broken"
            print("[the stream broke before the first text; one retry]")
        except Exception as e:  # a wrong model name, a bad key, no network: the SDK did its retries before this
            print(f"\n[error] {type(e).__name__}: {str(e)[:120]}")
            return "", usage, "error"


def trim(history):
    """Drop the oldest user message together with its answer, until the list is short enough."""
    while len(history) > MAX_MESSAGES:
        del history[:2]


def main():
    history, total = [], {"in": 0, "out": 0, "usd": 0.0}
    print(f"Chat with {llm.PROVIDER}. Commands: /reset /cost /quit")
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
            reply += " [stopped by user]"  # keep it, with a mark that it is not complete
        elif status != "ok":
            history.pop()  # do not keep a question that has no full answer
            if status == "broken":
                print("\n[the reply was cut and is not saved; ask again]")
            continue
        elif usage.get("stop") == "max_tokens":
            reply += " [cut at the token limit]"  # no error came, so the stop reason must tell us
            print("\n[the reply is not complete: it reached the token limit]")
        history.append({"role": "assistant", "content": reply})
        trim(history)

        cost = turn_cost(usage)
        total["in"] += usage["in"] + usage["write"] + usage["read"]
        total["out"] += usage["out"]
        total["usd"] += cost
        print(f"\n[{usage['in']} in, {usage['read']} cached, {usage['out']} out, "
              f"${cost:.5f} this turn, ${total['usd']:.4f} total]")
    print("\nBye.")


if __name__ == "__main__":
    main()
