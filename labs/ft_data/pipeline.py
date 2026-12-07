# ft_data/pipeline.py
# Raw support logs -> scrubbed, deduplicated, filtered, leak-free chat JSONL in ft_data/clean/.
# The output is the folder mlx-lm reads, so Lesson 6's commands work on it unchanged:
#   uv run mlx_lm.lora -c w11/intent_lora.yaml --train --data ft_data/clean --adapter-path adapters/intent-clean
# Run: uv run python ft_data/make_logs.py && uv run python ft_data/pipeline.py
import hashlib
import json
from collections import Counter
from pathlib import Path

from ft_data.near_dupes import clusters, minhash, norm, similarity
from ft_data.scrub import scrub, still_has_pii

HERE = Path(__file__).parent
RAW, OUT = HERE / "raw_logs.jsonl", HERE / "clean"
EVAL_FILES = ["frozen_eval.jsonl", "valid.jsonl", "test.jsonl"]   # held-out sets that must never leak in
SYSTEM = "Label this bill-pay message."     # must match Lesson 6 exactly
LABELS = {"payment_status", "schedule_payment", "cancel_payment", "autopay", "late_fee", "card_update"}
MIN_WORDS, MAX_WORDS = 3, 60
NEAR = 0.7                                  # estimated Jaccard at or above this counts as "the same text"
CUTS = [("train", 80), ("valid", 90), ("test", 100)]

rows = [json.loads(line) for line in RAW.open()]
stats = Counter(raw=len(rows))
print("1. inspect: tags in the raw logs:", Counter(r["agent_tag"] for r in rows).most_common())

for r in rows:  # 2. scrub first, so no later step or file ever holds personal data
    r["text"] = scrub(r.pop("message"), r.pop("customer_name"))

seen, unique = set(), []  # 3. exact duplicates, after lowercasing and removing punctuation
for r in rows:
    key = hashlib.sha256(norm(r["text"]).encode()).hexdigest()
    if key not in seen:
        seen.add(key)
        unique.append(r)
stats["exact_dupes"] = len(rows) - len(unique)

kept, review = [], []  # 4. clean and filter
for r in unique:
    if not MIN_WORDS <= len(r["text"].split()) <= MAX_WORDS:
        stats["too_short_or_long"] += 1
    elif still_has_pii(r["text"]):
        stats["pii_left"] += 1
    elif r["agent_tag"] not in LABELS:
        stats["no_valid_tag"] += 1
        review.append(r)                    # a person labels these later
    else:
        kept.append(r)

for r in kept:
    r["sig"] = minhash(r["text"])          # 64 numbers per row, computed once
final = []  # 5. near duplicates: keep one per group; groups whose tags disagree go to review
for group in clusters([r["sig"] for r in kept], NEAR):
    if len({kept[i]["agent_tag"] for i in group}) > 1:
        stats["tag_conflicts"] += len(group)
        review += [kept[i] for i in group]
    else:
        stats["near_dupes"] += len(group) - 1
        final.append(kept[group[0]])

eval_texts = [json.loads(line)["messages"][1]["content"] for f in EVAL_FILES for line in (HERE / f).open()]
eval_sigs = [minhash(t) for t in eval_texts]
clean = [r for r in final if max(similarity(r["sig"], e) for e in eval_sigs) < NEAR]
stats["eval_contamination"] = len(final) - len(clean)  # 6. never train on your exam


def bucket(customer_id):  # 7. split by customer: stable, and one person never sits on both sides
    return int(hashlib.sha256(customer_id.encode()).hexdigest(), 16) % 100


parts = {name: [] for name, _ in CUTS}
for r in clean:
    parts[next(name for name, cut in CUTS if bucket(r["customer_id"]) < cut)].append(r)

for name in ("valid", "test"):  # 8. leakage: drop held-out rows close to any training row, then prove it
    before = len(parts[name])
    parts[name] = [r for r in parts[name] if all(similarity(r["sig"], t["sig"]) < NEAR for t in parts["train"])]
    stats["held_out_near_train"] += before - len(parts[name])
shared = {r["customer_id"] for r in parts["train"]} & {r["customer_id"] for r in parts["valid"] + parts["test"]}
assert not shared, f"leakage: {len(shared)} customers on both sides"


def chat_row(r):  # 9. the chat format mlx-lm reads; ticket_id is lineage, and mlx-lm ignores extra keys
    return {"messages": [{"role": "system", "content": SYSTEM}, {"role": "user", "content": r["text"]},
                         {"role": "assistant", "content": r["agent_tag"]}],
            "ticket_id": r["ticket_id"]}


OUT.mkdir(exist_ok=True)
for name, part in list(parts.items()) + [("review_queue", review)]:
    with open(OUT / f"{name}.jsonl", "w") as f:
        for r in part:
            r.pop("sig", None)
            f.write(json.dumps(chat_row(r) if name != "review_queue" else r) + "\n")
print("removed:", {k: v for k, v in stats.items() if k != "raw"})
for name, part in parts.items():
    print(f"{name}: {len(part)} rows", dict(sorted(Counter(r["agent_tag"] for r in part).items())))
print(f"review_queue: {len(review)} rows for a person to label. Leakage check passed.")
