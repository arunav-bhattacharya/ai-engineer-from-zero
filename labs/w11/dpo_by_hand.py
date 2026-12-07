# w11/dpo_by_hand.py
"""Preference tuning by hand: the reward-model loss, the DPO loss, and the KL penalty in RLHF.
The scores and log-probabilities are made-up numbers for one prompt and two answers.
Run: uv run python w11/dpo_by_hand.py
     uv run python w11/dpo_by_hand.py --beta 0.5
"""
import math
import sys


def arg(name, default):
    """Read --name value from the command line, or use the default."""
    return type(default)(sys.argv[sys.argv.index(name) + 1]) if name in sys.argv else default


BETA = arg("--beta", 0.1)        # how strongly the model must stay near the reference model


def sigmoid(z):
    return 1 / (1 + math.exp(-z))


print("1. Reward model loss for one pair: -log sigmoid(r_chosen - r_rejected)")
for r_chosen, r_rejected in [(2.0, -1.0), (0.5, 0.4), (-1.0, 1.0)]:
    loss = -math.log(sigmoid(r_chosen - r_rejected))
    print(f"   chosen {r_chosen:5.1f}, rejected {r_rejected:5.1f}: loss {loss:.3f}")

print(f"\n2. DPO, beta = {BETA}. Log-probability of each whole answer: model in training vs frozen reference")
steps = [("before training", -42.0, -40.0), ("after training", -38.0, -46.0)]
REF_CHOSEN, REF_REJECTED = -42.0, -40.0          # the reference model never changes
for label, chosen, rejected in steps:
    reward_c = BETA * (chosen - REF_CHOSEN)          # DPO's implicit reward
    reward_r = BETA * (rejected - REF_REJECTED)
    loss = -math.log(sigmoid(reward_c - reward_r))
    print(f"   {label:15} implicit rewards {reward_c:+.2f} and {reward_r:+.2f}: loss {loss:.3f}")

print(f"\n3. RLHF with a KL penalty: reward model score - beta x (log p_model - log p_reference)")
for label, score, drift in [("normal answer", 2.0, 2.0), ("reward hack", 3.0, 25.0)]:
    print(f"   {label:13} score {score:.1f}, drift {drift:4.1f}: training reward {score - BETA * drift:+.2f}")
