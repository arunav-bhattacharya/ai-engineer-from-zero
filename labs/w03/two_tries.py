# w03/two_tries.py: a retry gives a new answer, so store the answer that you accept
#   uv run python w03/two_tries.py    # the local model: no key, no cost
from llm import chat

NOTE = "Dispute note (test data): I was charged twice for my November card bill."
ASK = [{"role": "user", "content": f"Summarize this note in one short sentence. {NOTE}"}]

print("try 1:", chat(ASK))
print("try 2:", chat(ASK))

accepted = {}  # idempotency key -> the reply that you accepted


def summarize_once(key):
    if key not in accepted:  # only the first call with this key gets to the model
        accepted[key] = chat(ASK)
    return accepted[key]


a, b = summarize_once("note-1001"), summarize_once("note-1001")
print("with a key, the same text the two times:", a == b)
