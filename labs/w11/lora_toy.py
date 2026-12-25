# w11/lora_toy.py
# LoRA on one weight matrix, in plain numpy. No GPU and no model download.
# A frozen matrix W needs a small change for a new task. We learn that change as B @ A.
# Run: uv run python w11/lora_toy.py      Try other ranks:  RANK=1 uv run python w11/lora_toy.py
import os

import numpy as np

D = 256                                  # the layer is D x D (real layers are 1,000s wide)
RANK = int(os.getenv("RANK", "4"))       # r: how thin A and B are
ALPHA = 2 * RANK                         # a common starting point; the update is scaled by ALPHA / RANK
STEPS = 400
LR = float(os.getenv("LR", "0.02"))      # too high and the loss blows up to nan

rng = np.random.default_rng(0)
W = rng.normal(0, 0.05, (D, D))                                    # frozen "pretrained" weights
TASK_RANK = int(os.getenv("TASK_RANK", "2"))                       # how many "directions" the task changes
task_change = rng.normal(0, 0.1, (D, TASK_RANK)) @ rng.normal(0, 0.1, (TASK_RANK, D))
X = rng.normal(0, 1, (1024, D))                                    # example inputs
Y = X @ (W + task_change).T                                        # outputs we want after tuning

A = rng.normal(0, 1 / np.sqrt(D), (RANK, D))   # random start
B = np.zeros((D, RANK))                         # zeros, so the adapter starts as "no change"
scale = ALPHA / RANK


def forward(x):
    return x @ W.T + scale * (x @ A.T) @ B.T    # base output + adapter output


print("at the start the adapter changes nothing:", np.allclose(forward(X), X @ W.T))
for step in range(STEPS + 1):
    err = forward(X) - Y
    if step % 100 == 0:
        print(f"step {step:3}: loss {np.mean(err ** 2):.6f}")
    grad_B = scale * err.T @ (X @ A.T) / len(X)      # only A and B get gradients
    grad_A = scale * B.T @ err.T @ X / len(X)        # W never changes
    B -= LR * grad_B
    A -= LR * grad_A

merged = W + scale * B @ A                           # bake the adapter in: same size as W
print("merged weights give the same output:", np.allclose(X @ merged.T, forward(X)))
full, lora = D * D, RANK * D * 2
print(f"numbers trained: full {full:,} vs LoRA {lora:,} ({lora / full:.1%})")
