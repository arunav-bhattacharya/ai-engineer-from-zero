# w03/batch_demo.py: three fake dispute notes as one batch, at half price
#   submit:  uv run python w03/batch_demo.py
#   check:   uv run python w03/batch_demo.py <batch_id>
import sys
import anthropic

NOTES = {
    "note-1": "Charged twice for my November bill.",
    "note-2": "Autopay took the wrong amount.",
    "note-3": "A payment I did not make shows on my card.",
}
client = anthropic.Anthropic()

if len(sys.argv) == 1:
    batch = client.messages.batches.create(requests=[
        {"custom_id": cid, "params": {"model": "claude-haiku-5-5", "max_tokens": 300, "messages": [
            {"role": "user", "content": f"Label this fake dispute note in one or two words: {note}"}]}}
        for cid, note in NOTES.items()
    ])
    print(f"submitted {batch.id}, status {batch.processing_status}")
else:
    batch = client.messages.batches.retrieve(sys.argv[1])
    print("status:", batch.processing_status, batch.request_counts)
    if batch.processing_status == "ended":
        for r in client.messages.batches.results(batch.id):  # any order, so match by custom_id
            if r.result.type == "succeeded":
                text = "".join(b.text for b in r.result.message.content if b.type == "text")
            else:
                text = r.result.type  # errored, canceled or expired: not billed
            print(f"{r.custom_id}: {text}")
