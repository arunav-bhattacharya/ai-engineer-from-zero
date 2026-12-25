# w11/colab/train_lora.py
# FALLBACK for a Colab notebook, a rented NVIDIA GPU, or Linux with no MLX: the same intent fine-tune
# with TRL and PEFT. On your Mac, use mlx-lm instead (w11d5). Upload ft_data/train.jsonl and test.jsonl first.
#   pip install trl peft datasets transformers torch        (written against TRL 1.16; check its docs)
#   python train_lora.py            DRY_RUN=1 python train_lora.py checks the data and config only
# Linux dev container, CPU only (slow; not measured by the course). From the repo root:
#   DATA=ft_data BASE_MODEL=Qwen/Qwen3-0.6B MAX_STEPS=10 TEST_ROWS=8 \
#     uv run --with trl --with peft --with datasets --with transformers python w11/colab/train_lora.py
import json
import os
import re

import torch
from datasets import Dataset
from peft import LoraConfig
from trl import SFTConfig, SFTTrainer

BASE = os.getenv("BASE_MODEL", "Qwen/Qwen3-1.7B")   # a plain text model that TRL loads directly
DRY_RUN = os.getenv("DRY_RUN") == "1"
DATA = os.getenv("DATA", ".")                        # the folder with train.jsonl and test.jsonl
MAX_STEPS = int(os.getenv("MAX_STEPS", "-1"))        # -1: two full epochs; a small number: a short CPU try
TEST_ROWS = int(os.getenv("TEST_ROWS", "0"))         # 0: score all held-out rows


def rows(path):  # chat rows -> TRL prompt-completion rows, so the loss covers the label only
    for line in open(path):
        msgs = json.loads(line)["messages"]
        yield {"prompt": msgs[:-1], "completion": msgs[-1:]}


train = Dataset.from_list(list(rows(os.path.join(DATA, "train.jsonl"))))
gpu = torch.cuda.is_available()
bf16 = gpu and torch.cuda.is_bf16_supported()        # older free GPUs lack bf16, so check
args = SFTConfig(output_dir="intent-lora", num_train_epochs=2, learning_rate=2e-4,
                 per_device_train_batch_size=4, max_steps=MAX_STEPS, max_length=256,
                 bf16=bf16, fp16=gpu and not bf16,
                 logging_steps=10, save_strategy="no", report_to="none", seed=7)
peft = LoraConfig(r=16, lora_alpha=32, lora_dropout=0.05, target_modules="all-linear", task_type="CAUSAL_LM")
trainer = SFTTrainer(BASE, args=args, train_dataset=train, peft_config=peft)
trainer.model.print_trainable_parameters()
if DRY_RUN:
    raise SystemExit("dry run: data and config load fine. Nothing was trained.")
trainer.train()
trainer.save_model("intent-lora")                   # saves only the adapter

model, tok = trainer.model.eval(), trainer.processing_class
right = total = 0
for i, r in enumerate(rows(os.path.join(DATA, "test.jsonl"))):   # held-out rows, same template as training
    if TEST_ROWS and i >= TEST_ROWS:
        break
    enc = tok.apply_chat_template(r["prompt"], add_generation_prompt=True, enable_thinking=False,
                                  return_tensors="pt", return_dict=True).to(model.device)
    with torch.no_grad():
        out = model.generate(**enc, max_new_tokens=12, do_sample=False)
    reply = tok.decode(out[0, enc["input_ids"].shape[1]:], skip_special_tokens=True)
    reply = re.sub(r"<think>.*?</think>", "", reply, flags=re.S).strip().lower()
    right, total = right + (reply == r["completion"][0]["content"]), total + 1
print(f"held-out: {right}/{total} right")
