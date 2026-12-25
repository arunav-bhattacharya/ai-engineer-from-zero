# ft_data/learning_curve.py
# Does more data still help? Train on 25, 50 and 100 percent of ft_data/clean/train.jsonl.
# It writes ft_data/curve/25/ and ft_data/curve/50/ (train, plus the same valid and test) for real
# mlx-lm runs, for example:  uv run mlx_lm.lora -c w11/intent_lora.yaml --train --data ft_data/curve/25
# For a quick look it also scores a tiny word-count classifier (naive Bayes) on clean/test.jsonl.
# The tiny model only shows the shape of the curve. Your fine-tune's curve is the one that counts.
# Run: uv run python ft_data/learning_curve.py
import json
import math
import random
import shutil
from collections import Counter, defaultdict
from pathlib import Path

HERE = Path(__file__).parent
SHARES = [25, 50, 100]


def load(path):  # (text, label) pairs from chat rows
    rows = [json.loads(line) for line in path.open()]
    return [(r["messages"][1]["content"], r["messages"][-1]["content"]) for r in rows]


rows = load(HERE / "clean" / "train.jsonl")
test = load(HERE / "clean" / "test.jsonl")
frozen = load(HERE / "frozen_eval.jsonl")             # new wording, never seen in the logs
random.Random(7).shuffle(rows)                        # one fixed order, so 25% sits inside 50%


def train_nb(data):
    words, labels = defaultdict(Counter), Counter(label for _, label in data)
    for text, label in data:
        words[label].update(text.lower().split())
    vocab = {w for c in words.values() for w in c}
    return words, labels, vocab


def predict(model, text):
    words, labels, vocab = model
    total = sum(labels.values())

    def score(lab):
        n = sum(words[lab].values()) + len(vocab)
        return math.log(labels[lab] / total) + sum(math.log((words[lab][w] + 1) / n) for w in text.lower().split())

    return max(labels, key=score)


lines = (HERE / "clean" / "train.jsonl").read_text().splitlines()
random.Random(7).shuffle(lines)                       # the same fixed order as `rows` above
for share in SHARES:
    part = rows[: len(rows) * share // 100]
    if share < 100:
        folder = HERE / "curve" / str(share)
        folder.mkdir(parents=True, exist_ok=True)
        (folder / "train.jsonl").write_text("\n".join(lines[: len(part)]) + "\n")
        for name in ("valid.jsonl", "test.jsonl"):
            shutil.copy(HERE / "clean" / name, folder / name)
    model = train_nb(part)
    acc = sum(predict(model, t) == y for t, y in test) / len(test)
    new = sum(predict(model, t) == y for t, y in frozen) / len(frozen)
    print(f"{share:3}% = {len(part):3} rows -> test {acc:.0%}, frozen set with new wording {new:.0%}")
print("Still rising from 50% to 100%? More of this data helps. Flat? Add new kinds of messages instead.")
