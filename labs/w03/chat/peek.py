# w03/chat/peek.py: use the stream_reply generator directly, with no chat loop
#   uv run python w03/chat/peek.py    # the local model: no key, no cost
import llm
from w03.chat.providers import stream_reply

usage = {}
messages = [{"role": "user", "content": "Name two ways to pay a card bill."}]
pieces = list(stream_reply(messages, "Answer in one short sentence.", usage))

print(f"{llm.PROVIDER}: {len(pieces)} pieces, the first five: {pieces[:5]}")
print("joined:", "".join(pieces))
print("usage:", usage)
