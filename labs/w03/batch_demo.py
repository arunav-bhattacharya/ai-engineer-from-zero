# w03/batch_demo.py: six dispute notes (test data) as one batch of requests, each with its own custom_id
#   uv run python w03/batch_demo.py                                  # the local model: no key, no cost
#   LLM_PROVIDER=claude uv run python w03/batch_demo.py              # the paid API: submit a real batch
#   LLM_PROVIDER=claude uv run python w03/batch_demo.py <batch_id>   # the paid API: read its results
# Ollama has no batch API. So the local run sends the same requests with 6 workers, to show the shape of a batch.
import sys
from concurrent.futures import ThreadPoolExecutor, as_completed

import llm

NOTES = {
    "note-1": "Charged twice for my November bill.",
    "note-2": "Autopay took the wrong amount.",
    "note-3": "A payment I did not make shows on my card.",
    "note-4": "The late fee is wrong.",
    "note-5": "My refund did not arrive.",
    "note-6": "The due date changed without a message.",
}
client = llm.claude_client()  # the Claude SDK, on the local model or on the paid API
REQUESTS = [
    {"custom_id": cid, "params": {"model": llm.claude_model(), "max_tokens": 300, "messages": [
        {"role": "user", "content": f"Label this customer note in one or two words: {note}"}]}}
    for cid, note in NOTES.items()
]


def text_of(message):
    return "".join(b.text for b in message.content if b.type == "text").strip()


if llm.PROVIDER != "claude":
    def run(request):
        return request["custom_id"], text_of(client.messages.create(**request["params"], **llm.claude_extras()))

    with ThreadPoolExecutor(max_workers=6) as pool:
        results = [done.result() for done in as_completed([pool.submit(run, r) for r in REQUESTS])]
    print("sent:    ", " ".join(r["custom_id"] for r in REQUESTS))
    print("returned:", " ".join(cid for cid, _ in results))
    labels = dict(results)  # match each result to its request by custom_id, not by its position
    for cid, note in NOTES.items():
        print(f"{cid}: {labels[cid]:22} {note}")
elif len(sys.argv) == 1:
    batch = client.messages.batches.create(requests=REQUESTS)
    print(f"submitted {batch.id}, status {batch.processing_status}")
else:
    batch = client.messages.batches.retrieve(sys.argv[1])
    print("status:", batch.processing_status, batch.request_counts)
    if batch.processing_status == "ended":
        for r in client.messages.batches.results(batch.id):  # any order, so match by custom_id
            # errored, canceled or expired: the provider sends no bill for the request
            print(f"{r.custom_id}: {text_of(r.result.message) if r.result.type == 'succeeded' else r.result.type}")
