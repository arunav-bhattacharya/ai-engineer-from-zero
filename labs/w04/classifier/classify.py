# w04/classifier/classify.py
# Run each prompt on the 20 tickets and score it against the gold labels.
# Run: uv run python w04/classifier/classify.py                     (the three prompts with rules)
#      uv run python w04/classifier/classify.py names-v0 zero-v1    (without rules and with rules)
#      uv run python w04/classifier/classify.py zero-v1 fixed-v1    (skip the one that needs embeddings)
#      LLM_PROVIDER=claude uv run python w04/classifier/classify.py
import json
import re
import sys
import time
from pathlib import Path
from llm import chat, PROVIDER
from w04.classifier.tickets import TICKETS
from w04.classifier.ticket_prompts import CATEGORIES, PRIORITIES, PROMPTS

HERE = Path(__file__).parent  # result logs go next to this script


def parse(reply):
    """Return a dict with allowed labels, or None if the reply is unusable."""
    text = re.sub(r"<think>.*?</think>", "", reply or "", flags=re.S)
    match = re.search(r"\{.*\}", text, re.S)
    if not match:
        return None
    try:
        data = json.loads(match.group(0))
    except json.JSONDecodeError:
        return None
    if data.get("category") not in CATEGORIES or data.get("priority") not in PRIORITIES:
        return None
    return data


def run(version, build):
    s = {"category": 0, "priority": 0, "both": 0, "bad": 0, "fraud_caught": 0, "secs": 0.0}
    with open(HERE / f"results_{version}.jsonl", "w") as log:
        for tid, text, gold_cat, gold_pri in TICKETS:
            system, messages = build(text)
            start = time.time()
            reply = chat(messages, system=system, temperature=0)  # llm.py sends temperature only to the local model
            s["secs"] += time.time() - start
            data = parse(reply) or {"category": None, "priority": None}
            cat_ok, pri_ok = data["category"] == gold_cat, data["priority"] == gold_pri
            s["bad"] += data["category"] is None
            s["category"] += cat_ok
            s["priority"] += pri_ok
            s["both"] += cat_ok and pri_ok
            s["fraud_caught"] += gold_cat == "fraud" and cat_ok
            if not (cat_ok and pri_ok):
                print(f"  [{version}] #{tid} got {data['category']}/{data['priority']}, want {gold_cat}/{gold_pri}")
            log.write(json.dumps({"prompt": version, "provider": PROVIDER, "id": tid,
                                  "reply": reply, "gold": [gold_cat, gold_pri]}) + "\n")
    return s


def main():
    chosen = sys.argv[1:] or [p for p in PROMPTS if p != "names-v0"]
    n = len(TICKETS)
    n_fraud = sum(1 for row in TICKETS if row[2] == "fraud")
    results = {version: run(version, PROMPTS[version]) for version in chosen}
    print(f"\nprovider: {PROVIDER}, tickets: {n}")
    for version, s in results.items():
        print(f"{version:13} category {s['category'] / n:4.0%}  priority {s['priority'] / n:4.0%}  "
              f"both {s['both'] / n:4.0%}  fraud caught {s['fraud_caught']}/{n_fraud}  "
              f"bad JSON {s['bad']}  avg secs {s['secs'] / n:4.1f}")


if __name__ == "__main__":
    main()
