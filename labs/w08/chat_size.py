# w08/chat_size.py: what goes to the model in a long chat, without and with a summary. The numbers of the video "Memory".
# Run: uv run python w08/chat_size.py            (no model, no key)
FOLD_AT, KEEP_LAST = 10, 6   # as in memory.py: more than 10 messages, then keep the newest 6
SIZE = 100                   # example: tokens of one message, and of the summary


def chat(messages):
    """Play a chat, one question and one answer at a time. Returns (messages in the summary, messages word for word)."""
    folded, kept = 0, 0
    for _ in range(messages // 2):
        kept += 2
        if kept > FOLD_AT:
            folded, kept = folded + kept - KEEP_LAST, KEEP_LAST
    return folded, kept


def next_call(messages):
    """Tokens of the call with the next question: the summary, the kept messages, the question."""
    folded, kept = chat(messages)
    return (SIZE if folded else 0) + (kept + 1) * SIZE


if __name__ == "__main__":
    print("messages  in the summary  word for word  next call  without a summary")
    for n in (10, 12, 14, 16, 18, 36, 38, 40):
        folded, kept = chat(n)
        print(f"{n:8}  {folded:14}  {kept:13}  {next_call(n):9,}  {(n + 1) * SIZE:17,}")
    print("the largest call in a chat of 200 messages:", f"{max(next_call(n) for n in range(0, 201, 2)):,}")
