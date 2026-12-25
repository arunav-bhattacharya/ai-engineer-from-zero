# w11/peft_sizes.py
# How many numbers does each method train on Qwen3.5-2B? Prompt tuning versus LoRA.
HIDDEN = 2048                    # the model's hidden size, from its config.json
VIRTUAL_TOKENS = 20              # prompt tuning: 20 trained vectors placed before the input
LORA_RANK_16 = 16_819_200        # from w11/lora_count.py: rank 16 on every linear layer

prompt_tuning = VIRTUAL_TOKENS * HIDDEN
print(f"prompt tuning: {prompt_tuning:>10,} numbers")
print(f"LoRA rank 16:  {LORA_RANK_16:>10,} numbers ({LORA_RANK_16 / prompt_tuning:,.0f} times more)")
