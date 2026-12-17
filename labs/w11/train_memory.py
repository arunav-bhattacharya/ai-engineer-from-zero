# w11/train_memory.py
# Will it train on a 32 GB Mac? Napkin math: full fine-tuning needs about 16 bytes per parameter.
# LoRA keeps the base frozen (2 bytes in bf16, about 0.6 at 4-bit) and trains a small add-on.
GPU_GB = 26.8                  # 25 GiB: what macOS lets the GPU use on the 32 GB test Mac (other Macs differ)
LORA_SHARE = 0.009             # rank 16 on every layer trains about 0.9% of the parameters (w11d5)

for name, params_b in (("2B", 2.0), ("8B", 8.0), ("14B", 14.0)):
    full = params_b * 16                                   # weights, gradients and Adam state
    lora = params_b * 2 + params_b * LORA_SHARE * 16       # bf16 base + trainable part
    qlora = params_b * 0.6 + params_b * LORA_SHARE * 16    # 4-bit base + trainable part
    row = [f"{label} {gb:5.1f} GB {'fits' if gb < GPU_GB else 'NO  '}"
           for label, gb in (("full", full), ("LoRA", lora), ("QLoRA", qlora))]
    print(f"{name:>3}: " + "   ".join(row))
print(f"(about {GPU_GB:.0f} GB usable by the GPU; activations come on top and grow with batch and length)")
