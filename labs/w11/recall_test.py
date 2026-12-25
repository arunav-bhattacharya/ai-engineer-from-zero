# w11/recall_test.py
"""One fact in three places of a long text. Does the model find it?
Run: uv run python w11/recall_test.py               (the full text)
     uv run python w11/recall_test.py --last 4096    (only about the last 4,096 tokens, like a small limit)
"""
import json
import random
import sys
import urllib.request

MODEL = "qwen3.5:4b"
LAST = int(sys.argv[sys.argv.index("--last") + 1]) if "--last" in sys.argv else None   # None: send all
RULE = "The tenant must not keep dogs in the flat."
ASK = "\n\nQuestion: can the tenant keep a dog? Answer yes, no or not mentioned, and quote the rule."
PLACES = {"start": 0.03, "middle": 0.5, "end": 0.97}
TOPICS = ["rent", "heating", "windows", "the cellar", "the bicycle room", "keys", "noise", "the garden", "waste", "repairs"]
VERBS = ["The landlord explains", "The tenant reports", "The office answers questions about", "Both sides agree on the dates for"]


def contract(place, clauses=1150):
    """A fake contract of about 30,000 tokens, with the rule at one place."""
    random.seed(7)
    lines = [f"{i}. {random.choice(VERBS)} {random.choice(TOPICS)} within {random.randint(2, 30)} days, in writing, by letter {i}."
             for i in range(1, clauses + 1)]
    lines.insert(int(clauses * PLACES[place]), RULE)
    return "\n".join(lines)


def ask(text):
    if LAST:
        text = text[-LAST * 4:]          # about 4 characters for each token
    body = {"model": MODEL, "stream": False, "think": False, "options": {"num_ctx": 32_768, "temperature": 0, "num_predict": 60},
            "messages": [{"role": "user", "content": text + ASK}]}
    req = urllib.request.Request("http://localhost:11434/api/chat", json.dumps(body).encode(), {"Content-Type": "application/json"})
    with urllib.request.urlopen(req, timeout=600) as r:
        d = json.load(r)
    return d["message"]["content"], d.get("prompt_eval_count")


if __name__ == "__main__":
    for place in PLACES:
        answer, read = ask(contract(place))
        found = "not keep dogs" in answer.lower()
        print(f"{place:7} {'found' if found else 'MISSED':7} tokens read: {read}  {answer[:70]!r}", flush=True)
