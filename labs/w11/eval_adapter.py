# w11/eval_adapter.py
# Score the base model plus your LoRA adapter on held-out rows: the same rows w11/baseline.py used.
#   uv run python w11/eval_adapter.py                 base + adapters/intent on ft_data/test.jsonl
#   ADAPTER=none uv run python w11/eval_adapter.py    the base model alone
#   TEST=ft_data/clean/test.jsonl ADAPTER=adapters/intent-clean uv run python w11/eval_adapter.py
import json
import os
import time
from collections import Counter
from pathlib import Path

from mlx_lm import generate, load

ROOT = Path(__file__).resolve().parent.parent              # the repo root
BASE = os.getenv("BASE_MODEL", "mlx-community/Qwen3.5-2B-4bit")
ADAPTER = os.getenv("ADAPTER", "adapters/intent")
TEST = ROOT / os.getenv("TEST", "ft_data/test.jsonl")

adapter = None if ADAPTER == "none" else str(ROOT / ADAPTER)
model, tok = load(BASE, adapter_path=adapter)              # the adapter sits on top of the frozen base


def label(messages):
    # Same chat template and system line as training. enable_thinking=False makes the prompt end with an
    # empty <think></think> block, which is exactly what each training row had before its label.
    prompt = tok.apply_chat_template(messages, add_generation_prompt=True, tokenize=False, enable_thinking=False)
    return generate(model, tok, prompt, max_tokens=12).strip().lower()   # greedy: no sampling


rows = [json.loads(line) for line in TEST.open(encoding="utf-8")]
right, misses, start = 0, Counter(), time.perf_counter()
for r in rows:
    want = r["messages"][-1]["content"]                     # the last message is the label
    got = label(r["messages"][:-1])                         # system line + user message only
    right += got == want
    if got != want:
        misses[(want, got[:30])] += 1
secs = (time.perf_counter() - start) / len(rows)
print(f"adapter={ADAPTER}: {right}/{len(rows)} = {right / len(rows):.0%} right, {secs:.2f} s per message")
for (want, got), n in misses.most_common(5):
    print(f"  {n}x wanted {want}, got {got!r}")
