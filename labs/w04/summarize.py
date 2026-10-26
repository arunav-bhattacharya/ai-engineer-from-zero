# w04/summarize.py
# Call a versioned prompt and log which version and model produced each answer.
import json
import time
from pathlib import Path
from llm import chat, PROVIDER
from prompts import ticket_summary as prompt

LOG = Path(__file__).parent / "calls.jsonl"  # next to this script


def summarize(ticket):
    system, messages = prompt.build(ticket)
    model = prompt.MODELS[PROVIDER]  # use the model this prompt version was tested on
    start = time.time()
    reply = chat(messages, system=system, model=model)
    record = {"ts": round(start), "prompt": prompt.NAME, "version": prompt.VERSION,
              "sha": prompt.fingerprint(), "provider": PROVIDER, "model": model,
              "secs": round(time.time() - start, 2), "reply": reply}
    with open(LOG, "a") as f:
        f.write(json.dumps(record) + "\n")
    return reply


if __name__ == "__main__":
    print(summarize("Paid $142.50 for electric on Monday, ref BP-20931, biller never got it."))
