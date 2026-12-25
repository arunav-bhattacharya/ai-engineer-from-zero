# w02/logprobs_confidence.py
# Label support tickets with the local model, and read how sure it was from logprobs.
# Uses Ollama's native /api/chat, which takes think and options directly and returns logprobs.
# This lab uses Ollama's own /api/ endpoints, so it runs on Ollama also with LLM_PROVIDER=lmstudio.
import math

import httpx

OLLAMA_URL = "http://localhost:11434/api/chat"
MODEL = "qwen3.5:4b"
LABELS = ["billing", "fraud", "other"]   # pick labels whose first tokens differ
THRESHOLD = 0.80                         # below this, a person reviews the ticket
TICKETS = [
    "I was charged twice for my October statement.",
    "There is a purchase on my card that I never made.",
    "My payment went through, but the balance looks wrong and I don't recognize one charge.",
]


def label_with_odds(ticket):
    body = {
        "model": MODEL,
        "messages": [
            {"role": "system", "content": "Label the ticket. Reply with one word: billing, fraud or other."},
            {"role": "user", "content": ticket},
        ],
        "stream": False,
        "think": False,         # no hidden thinking, so the first token is the label
        "logprobs": True,
        "top_logprobs": 5,      # the 5 most likely tokens at each position
        "options": {"temperature": 0, "num_predict": 4, "stop": ["\n"]},
    }
    data = httpx.post(OLLAMA_URL, json=body, timeout=120).json()
    first = data["logprobs"][0]   # the first token the model wrote
    odds = {}
    for alt in first["top_logprobs"]:
        piece = alt["token"].strip().lower()
        for label in LABELS:
            if piece and label.startswith(piece):   # "bill" counts toward "billing"
                odds[label] = odds.get(label, 0.0) + math.exp(alt["logprob"])   # logprob -> probability
    return data["message"]["content"].strip(), odds


for ticket in TICKETS:
    label, odds = label_with_odds(ticket)
    top = max(odds.values(), default=0.0)
    route = "auto" if top >= THRESHOLD else "send to a person"
    shown = "  ".join(f"{k} {v:.0%}" for k, v in sorted(odds.items(), key=lambda kv: -kv[1]))
    print(f"{label:8} | {shown:32} | {route}\n         {ticket}")
