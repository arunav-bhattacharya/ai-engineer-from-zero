# w11/merge_toy.py
# Model merging on one small weight matrix, in numpy. Two "fine-tunes" each changed the base a little.
# Merge them by averaging, or by adding both task vectors, and score each task on its own test.
import numpy as np

rng = np.random.default_rng(0)
D = 64
base = rng.normal(0, 0.1, (D, D))
task_a = rng.normal(0, 0.05, (D, D))     # the change task A's fine-tune made (its "task vector")
task_b = rng.normal(0, 0.05, (D, D))     # the change task B's fine-tune made
X = rng.normal(0, 1, (256, D))


def error(weights, task):                # how far a model is from the fine-tune that owns this task
    return float(np.mean((X @ weights.T - X @ (base + task).T) ** 2))


models = {
    "fine-tune A": base + task_a,
    "fine-tune B": base + task_b,
    "average": base + (task_a + task_b) / 2,
    "task arithmetic": base + task_a + task_b,
}
for name, w in models.items():
    print(f"{name:16} error on task A {error(w, task_a):.3f}   on task B {error(w, task_b):.3f}")
