# w11/lora_count.py
# Count the numbers LoRA trains on Qwen3.5-2B, the model Lesson 5 fine-tunes.
# Each adapted layer that maps d_in to d_out gets rank * (d_in + d_out) new numbers.
# Shapes come from the model's config.json (hidden 2048, MLP 6144, 24 layers: 18 linear-attention, 6 full).
import os

RANK = int(os.getenv("RANK", "16"))
H, MLP = 2048, 6144
FULL_ATTN = {"q_proj": (H, 8 * 256 * 2), "k_proj": (H, 2 * 256), "v_proj": (H, 2 * 256), "o_proj": (8 * 256, H)}
LINEAR_ATTN = {"in_proj_qkv": (H, 16 * 128 * 3), "in_proj_z": (H, 16 * 128), "in_proj_b": (H, 16),
               "in_proj_a": (H, 16), "out_proj": (16 * 128, H)}
MLP_LAYERS = {"gate_proj": (H, MLP), "up_proj": (H, MLP), "down_proj": (MLP, H)}
TOTAL_PARAMS = 1_881.8e6      # the text model, as mlx-lm counts it


def count(layers):
    return sum(RANK * (d_in + d_out) for d_in, d_out in layers.values())


every_layer = 6 * count(FULL_ATTN) + 18 * count(LINEAR_ATTN) + 24 * count(MLP_LAYERS)
attn_only = 6 * count({k: FULL_ATTN[k] for k in ("q_proj", "v_proj")})
for name, n in (("every linear layer", every_layer), ("q_proj and v_proj only", attn_only)):
    print(f"rank {RANK}, {name:22}: {n:>11,} numbers = {n / TOTAL_PARAMS:.3%} of the model, "
          f"{n * 4 / 1e6:5.1f} MB as float32")
