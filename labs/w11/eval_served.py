# w11/eval_served.py
# Score a SERVED copy of your fine-tune on the held-out rows. It should match w11/eval_adapter.py,
# which proves that fusing and serving changed nothing.
#   SERVER=ollama uv run python w11/eval_served.py   after `ollama create intent-bot -f w11/Modelfile`
#   SERVER=mlx uv run python w11/eval_served.py      while `uv run mlx_lm.server --model models/intent-bot` runs
import json
import os
import time
from pathlib import Path

from openai import OpenAI

import llm

ROOT = Path(__file__).resolve().parent.parent
SERVER = os.getenv("SERVER", "ollama")
TEST = ROOT / os.getenv("TEST", "ft_data/test.jsonl")

if SERVER == "ollama":
    client = OpenAI(base_url=llm.local_url(), api_key="ollama")
    model, extra = "intent-bot", {"reasoning_effort": "none"}           # no thinking, as in training
else:
    client = OpenAI(base_url="http://127.0.0.1:8080/v1", api_key="not-needed")
    model = "default_model"                                             # the model the server started with
    extra = {"extra_body": {"chat_template_kwargs": {"enable_thinking": False}}}

rows = [json.loads(line) for line in TEST.open(encoding="utf-8")]
right, start = 0, time.perf_counter()
for r in rows:
    resp = client.chat.completions.create(model=model, messages=r["messages"][:-1], max_tokens=12,
                                          temperature=0, **extra)
    got = (resp.choices[0].message.content or "").strip().lower()
    right += got == r["messages"][-1]["content"]
secs = (time.perf_counter() - start) / len(rows)
print(f"{SERVER} {model}: {right}/{len(rows)} = {right / len(rows):.0%} right, {secs:.2f} s per message")
