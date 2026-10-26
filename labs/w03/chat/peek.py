# w03/chat/peek.py: drive the stream_reply generator by hand, outside the chat loop
import os
from w03.chat.providers import stream_reply

provider = os.getenv("LLM_PROVIDER", "ollama")
usage = {}
messages = [{"role": "user", "content": "Name two ways to pay a card bill."}]
pieces = list(stream_reply(provider, messages, "Answer in one short sentence.", usage))

print(f"{provider}: {len(pieces)} pieces, first five: {pieces[:5]}")
print("joined:", "".join(pieces))
print("usage:", usage)
