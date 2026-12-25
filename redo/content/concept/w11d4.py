#!/usr/bin/env python3
"""The concept video of w11d4, "LoRA (intuition)": writes redo/content/concept/w11d4.json (plan: redo/CONCEPT-VIDEOS.md).

The plan:
- The place: a 32 GB Mac, where the GPU gets about 27 GB, and the small 2B model of the course. The same floors as the
  lesson diagram: the memory tray, the frozen W with the thin A and B, the adapter brick and its loss gauge, the base
  model with its adapters, and the settings card.
- The people: Omar, a backend engineer on a payments team, who wants the model to learn the support labels of his team.
- The stake: if the training run does not fit on the Mac, there is no fine-tune. If the settings are wrong, Omar
  decides that the method does not work.
- The steps of the idea: why full training is heavy; the thin patch; rank as capacity; the size of the adapter; QLoRA;
  merge or keep separate; the settings that matter (the six parts of the lesson, in order).
- The first fix that fails: full fine-tuning needs about 32 GB for the 2B model, so it does not fit. Later, an old
  example with the full learning rate and attention layers only: the adapter barely moves.
- The turn: freeze W and train two thin matrices beside it. Rank is a capacity limit, and the start settings are known:
  r 16, alpha 32, all linear layers, a learning rate near 2e-4.
- The return: the same Mac and the same tray. The run fits, the adapter is a file of about 67 MB on its exact base, and
  the eval decides the rest. In your plan, treat rank as capacity and pin the base of each adapter.

Real panels: each line is copied from a lab run on the test Mac (labs/w11/train_memory.py, lora_toy.py with rank 4 and
rank 1, lora_count.py). A long line can be split or shortened, never typed new.
"""
import json
from pathlib import Path

HERE = Path(__file__).resolve().parent


def B(say, voice=None, **kw):
    b = {"say": say}
    if voice: b["voice"] = voice
    b.update(kw)
    return b


def by(*xs): return {"by": list(xs)}


SERVE_2B = [{"n": 4, "label": "weights", "mat": "blue"}]
FULL_2B = [{"n": 8, "label": "weights, fp32", "mat": "blue"}, {"n": 8, "label": "gradients", "mat": "orange"}, {"n": 16, "label": "Adam state", "mat": "purple"}]
ACT = [{"n": 6, "label": "activations", "mat": "green"}]
LORA_2B = [{"n": 4, "label": "base, bf16", "mat": "blue"}, {"n": 1, "mat": "purple"}, {"n": 3, "label": "activ.", "mat": "green"}]
LORA_8B = [{"n": 16, "label": "base, bf16", "mat": "blue"}, {"n": 1, "mat": "purple"}, {"n": 9, "label": "activations", "mat": "green"}]
QLORA_8B = [{"n": 5, "label": "base, 4-bit", "mat": "blue"}, {"n": 1, "mat": "purple"}, {"n": 4, "label": "activ.", "mat": "green"}]
GOOD = [["r 16", "ok"], ["alpha 32", "ok"], ["all layers", "ok"], ["lr 2e-4", "ok"]]
OLD = [["r 16", "ok"], ["alpha 32", "ok"], ["attention only", "bad"], ["full-tune lr", "bad"]]

PANELS = {
    "memory": {"title": "w11/train_memory.py", "kind": "output",
               "src": "labs/w11/train_memory.py, run on the test Mac; lesson part 1 try box",
               "lines": ["$ uv run python w11/train_memory.py",
                         " 2B: full  32.0 GB NO     LoRA   4.3 GB fits   QLoRA   1.5 GB fits",
                         " 8B: full 128.0 GB NO     LoRA  17.2 GB fits   QLoRA   6.0 GB fits",
                         "14B: full 224.0 GB NO     LoRA  30.0 GB NO     QLoRA  10.4 GB fits",
                         "(about 27 GB usable by the GPU; activations come on top and grow with batch and length)"]},
    "toy": {"title": "w11/lora_toy.py, rank 4 and rank 1", "kind": "output",
            "src": "labs/w11/lora_toy.py, run on the test Mac with rank 4, then the last lines of RANK=1; lesson part 2 try box",
            "lines": ["at the start the adapter changes nothing: True",
                      "step   0: loss 0.047446",
                      "step 200: loss 0.000003",
                      "step 400: loss 0.000000",
                      "numbers trained: full 65,536 vs LoRA 2,048 (3.1%)",
                      "$ RANK=1 uv run python w11/lora_toy.py",
                      "step 400: loss 0.022938"]},
    "count": {"title": "w11/lora_count.py", "kind": "output",
              "src": "labs/w11/lora_count.py, run on the test Mac; lesson part 6 try box",
              "lines": ["$ uv run python w11/lora_count.py",
                        "rank 16, every linear layer    :  16,819,200 numbers = 0.894% of the model,  67.3 MB as float32",
                        "rank 16, q_proj and v_proj only:     835,584 numbers = 0.044% of the model,   3.3 MB as float32"]},
}

STEPS = [
    # ---------------- part 1: why full fine-tuning is heavy
    {"part": 0, "beat": "QUESTION", "title": "Will the training run fit on the Mac?",
     "base": {"lay": "tray", "cells": SERVE_2B},
     "beats": [
         B("Omar works on a payments team. He wants the small 2B model to learn the support labels of his team.",
           "Omar works on a payments team. He wants the small model of the course to learn the support labels of his team.",
           mark=["model"], move=[["mt", "write", 0]]),
         B("His Mac has 32 GB, and the GPU gets about 27 GB of it. To serve the model, the weights take about 4 GB.",
           "His Mac has thirty-two gigabytes, and the GPU gets about twenty-seven of them. To serve the model, the weights take about four gigabytes.",
           mark=["tray"], notes=[["l1", "serving: 2 bytes per weight", "mint"], ["d1", "2B model: about 4 GB", "mint"]]),
         B("But training is not serving. Will a training run fit in the same tray?", mark=["tray"]),
     ]},
    {"part": 0, "beat": "OBVIOUS FIX FAILS", "title": "Full training needs about 16 bytes per weight",
     "base": {"lay": "tray", "cells": by(FULL_2B, FULL_2B, FULL_2B + ACT)},
     "beats": [
         B("Full fine-tuning keeps the weight, its gradient and the running averages of the optimizer, for each weight.",
           mark=["tray"], move=[["mt", "write", 0], ["mt", "write", 600]], notes=[["l1", "weight + gradient + Adam state", "violet"]]),
         B("That is about 16 bytes per weight, so the 2B model needs about 32 GB. It does not fit.",
           "That is about sixteen bytes per weight, so the small model needs about thirty-two gigabytes. It does not fit.",
           mark=["tray"], notes=[["d1", "about 16 bytes per weight: 32 GB", "danger"]]),
         B("The activations come on top, and they grow with the batch and the length. Each full run also writes a new copy of the model.",
           mark=["tray"], notes=[["d2", "activations: batch and length", "danger"]]),
     ]},
    # ---------------- part 2: the thin patch
    {"part": 1, "beat": "TURN + NAME", "title": "A thin patch beside a frozen W",
     "base": {"lay": "patch", "thin": by(False, True, True, True)},
     "beats": [
         B("A layer multiplies the vector of a token by a grid of weights. One grid can hold 16.8 million numbers.",
           "A layer multiplies the vector of a token by a grid of weights. One grid can hold almost seventeen million numbers.",
           mark=["w"], move=[["xw", "req", 0], ["wy", "back", 1100]], notes=[["l1", "every token: one big multiply", "plain"]]),
         B("LoRA bets that the change for a task is much simpler than the weights. It freezes W and adds two thin matrices, A and B.",
           "Lora bets that the change for a task is much simpler than the weights. It freezes W and adds two thin matrices, A and B.",
           mark=["a", "b"], move=[["xa", "req", 0], ["ab", "req", 1100], ["by", "back", 2200]], notes=[["l2", "only A and B train", "mint"]]),
         B("Their product has the shape of W, and the layer adds it on top. W never changes.",
           mark=["y"], notes=[["r1", "W never changes", "mint"]]),
         B("At rank 8, A and B hold 65,536 numbers. That is about 0.4% of W.",
           "At rank eight, A and B hold about sixty-five thousand numbers. That is less than half of one percent of W.",
           mark=["a", "b"], notes=[["r2", "rank 8: 65,536 numbers, about 0.4% of W", "mint"]]),
     ]},
    {"part": 1, "beat": "SHOW", "title": "The patch starts as no change",
     "base": {"lay": "patch", "thin": True},
     "beats": [
         B("A starts random, and B starts as all zeros. So at first, the patch changes nothing.",
           mark=["b"], notes=[["l1", "B starts at zero: no change at first", "sand"]]),
         B("The lab trains one patch at rank 4, on a toy task. The loss falls to zero, and it trains about 3% of the numbers.",
           "The lab trains one patch at rank four, on a toy task. The loss falls to zero, and it trains about three percent of the numbers.",
           mark=["a", "b"], panel="toy"),
         B("Then the lab tries rank 1. Now the loss stops near half its start value.",
           "Then the lab tries rank one. Now the loss stops near half its start value.",
           mark=["a"], notes=[["r1", "rank 1: the loss stops near 0.023", "danger"]]),
     ]},
    # ---------------- rank as capacity
    {"part": 1, "beat": "PREDICT", "title": "Rank counts the directions of the change",
     "base": {"lay": "rank", "r": 1, "dirs": 1, "loss": 0.72},
     "beats": [
         B("Rank counts the independent directions of the change. This toy task needs two of them.",
           mark=["task"], move=[["ta", "mine", 0], ["ag", "mine", 1100]], notes=[["l1", "rank: the directions of the change", "ink"]]),
         B("A rank one adapter has room for one direction only, so it fits only half of the change.",
           mark=["ad"], notes=[["l2", "rank 1: half the change", "danger"]]),
         B("A teammate says that a higher rank is always better. Make a guess: does rank four beat rank two here?",
           mark=["gauge"]),
     ]},
    {"part": 1, "beat": "RULE", "title": "Past what the data needs, rank adds little",
     "base": {"lay": "rank", "r": by(2, 4, 4), "dirs": 2, "loss": 0.04},
     "beats": [
         B("It does not. Rank two reaches zero loss, with only 1.6% of the numbers.",
           "It does not. Rank two reaches zero loss, with less than two percent of the numbers.",
           mark=["ad", "gauge"], move=[["ta", "mine", 0], ["ag", "mine", 1100]], notes=[["r1", "rank 2: 1.6% of W, all of it", "mint"]]),
         B("Rank four also reaches zero, with twice the numbers. It is no better.",
           mark=["ad"], notes=[["r2", "rank 4: 3.1% of W, no better", "sand"]]),
         B("Treat rank as a capacity limit. Past what your data needs, more rank buys little.",
           mark=["ad"], notes=[["l1", "rank = capacity", "violet"]]),
     ]},
    # ---------------- the size of the adapter, and the memory
    {"part": 2, "beat": "SHOW", "title": "The adapter is a small file",
     "base": {"lay": "serve", "extra": {}},
     "beats": [
         B("The trained numbers go into a small file, the adapter. Its size depends on the rank and on the layers that you adapt.",
           mark=["a"], move=[["a", "mine", 0]], notes=[["l1", "adapter: rank × the layers that you adapt", "ink"]]),
         B("At rank 16 on every linear layer of the 2B model, the lab counts the numbers.",
           "At rank sixteen on every linear layer of the small model, the lab counts the numbers.",
           mark=["a"], panel="count"),
         B("That is less than 1% of the model, and a file of about 67 MB.",
           "That is less than one percent of the model, and a file of about sixty-seven megabytes.",
           mark=["a"], notes=[["r1", "rank 16, all layers: 0.894%, about 67 MB", "mint"]]),
     ]},
    {"part": 0, "beat": "SHOW", "title": "Now the 2B run fits",
     "base": {"lay": "tray", "cells": LORA_2B},
     "beats": [
         B("Back to the tray of Omar. The frozen base stays at about 2 bytes per weight, and only the patch trains.",
           "Back to the tray of Omar. The frozen base stays at about two bytes per weight, and only the patch trains.",
           mark=["tray"], move=[["mt", "write", 0]], notes=[["l1", "LoRA, 2B base in bf16: 4.3 GB", "mint"]]),
         B("The lab does the napkin math for three sizes. Full training fails at each size, and LoRA fits the 2B model with room to spare.",
           "The lab does the napkin math for three sizes. Full training fails at each size, and Lora fits the small model with room to spare.",
           mark=["tray"], panel="memory"),
         B("But at 14B, LoRA on a 16 bit base does not fit. And at 8B, it is already tight.",
           "But for a model seven times bigger, Lora on a sixteen bit base does not fit. And at four times bigger, it is already tight.",
           mark=["model"], notes=[["d1", "8B: 17.2 GB · 14B: no", "danger"]]),
     ]},
    # ---------------- QLoRA
    {"part": 3, "beat": "NAME", "title": "QLoRA keeps the base in 4-bit",
     "base": {"lay": "tray", "cells": by(LORA_8B, QLORA_8B, QLORA_8B), "modelName": "8B model", "watch": by(False, False, True)},
     "beats": [
         B("Look at an 8B model. With a 16 bit base, the base and the activations fill most of the tray.",
           "Look at a bigger model. With a sixteen bit base, the base and the activations fill most of the tray.",
           mark=["tray"], move=[["mt", "write", 0]], notes=[["l1", "LoRA, 8B base in bf16: 17.2 GB", "sand"]]),
         B("QLoRA stores the frozen base in 4-bit, and it trains the patch on top. Now the activations have room.",
           "Q Lora stores the frozen base in four bit, and it trains the patch on top. Now the activations have room.",
           mark=["tray"], move=[["mt", "write", 0]], notes=[["d1", "QLoRA: a 4-bit base, room to train", "mint"]]),
         B("It costs time. In one 7B test, memory fell from 21.33 GB to 14.18 GB, and the run took 2.79 hours instead of 1.85.",
           "It costs time. In one test, the memory fell by about a third, and the run took about half as long again.",
           mark=["watch"], notes=[["l2", "memory: 21.33 GB to 14.18 GB", "mint"], ["d2", "time: 1.85 h to 2.79 h", "sand"]]),
     ]},
    # ---------------- merge it or keep it separate
    {"part": 2, "beat": "NAME", "title": "Merge it, or keep many on one base",
     "base": {"lay": "serve", "extra": by({"merged": True}, {"merged": True}, {"b": True, "c": True}, {"b": True, "c": True})},
     "beats": [
         B("After training, you can merge the adapter. The tool adds B times A into W one time.",
           mark=["merged"], move=[["a", "mine", 0], ["m", "write", 1100]], notes=[["l1", "merge: W + B·A, one time", "violet"]]),
         B("The result is a normal model with no extra latency.", mark=["merged"], notes=[["r1", "no extra latency", "mint"]]),
         B("Or keep the adapters separate. One base stays in memory, and each request names its adapter.",
           mark=["base"], move=[["a", "req", 0], ["b", "req", 500], ["c", "req", 1000]], notes=[["l2", "each request names its adapter", "mint"]]),
         B("Each layer then does one small extra multiply. In return, you serve many fine-tunes without many copies of the model.",
           mark=["base"], notes=[["r2", "one small extra multiply per layer", "sand"]]),
     ]},
    {"part": 2, "beat": "BREAK + RULE", "title": "An adapter fits only its own base",
     "base": {"lay": "serve", "extra": {"b": True, "c": True, "other": True}},
     "beats": [
         B("An adapter changes specific weights, so it needs its own base. Omar loads the tone adapter on another base.",
           mark=["other"], move=[["o", "poison", 0]], notes=[["l1", "does not match model parameter shape", "danger"]]),
         B("When the shapes differ, the tool stops with an error. When the shapes match, it loads with no error, and its behavior is unpredictable.",
           mark=["other"], notes=[["r1", "same shapes: unpredictable", "danger"]]),
         B("So train and serve an adapter on the exact same base model.",
           mark=["base"], notes=[["l2", "train and serve on the same base", "ink"]]),
     ]},
    # ---------------- settings that matter
    {"part": 5, "beat": "OBVIOUS FIX FAILS", "title": "An old example: the adapter barely moves",
     "base": {"lay": "settings", "rows": OLD, "loss": 0.5},
     "beats": [
         B("Omar copies the settings from an old example. It adapts the attention layers only, with the learning rate of full fine-tuning.",
           mark=["form"], move=[["fm", "mine", 0]], notes=[["s1", "attention only", "danger"], ["t1", "the full fine-tuning rate", "danger"]]),
         B("The adapter barely moves, and the validation loss stays flat. Omar almost decides that LoRA does not work.",
           "The adapter barely moves, and the validation loss stays flat. Omar almost decides that Lora does not work.",
           mark=["gauge"], move=[["mg", "back", 0, "back"]], notes=[["t2", "the adapter barely moves", "danger"]]),
     ]},
    {"part": 5, "beat": "RULE", "title": "A fair start, then the eval decides",
     "base": {"lay": "settings", "rows": GOOD, "loss": by(0.5, 0.5, 0.35), "runMat": by("blue", "blue", "green")},
     "beats": [
         B("Careful tests give a fair start. Use rank 16 and alpha 32, on all linear layers, the MLP layers too.",
           "Careful tests give a fair start. Use rank sixteen and alpha thirty-two, on all linear layers, the M L P layers too.",
           mark=["form"], move=[["fm", "mine", 0]], notes=[["s1", "rank 16, alpha 32", "mint"], ["t1", "all linear layers, MLP too", "mint"]]),
         B("Use a learning rate near 2e-4, about 10 times the full rate. The best rate barely changes with the rank.",
           "Use a learning rate near two times ten to the minus four, about ten times the full rate. The best rate barely changes with the rank.",
           mark=["form"], notes=[["s2", "learning rate near 2e-4", "violet"], ["t2", "about 10 times the full rate", "violet"]]),
         B("Train for one to three passes, and stop when the validation loss starts to rise. Then check the result with your eval.",
           mark=["gauge"], move=[["mg", "back", 0, "back"]], notes=[["t3", "1 to 3 epochs: stop when it rises", "sand"]]),
     ]},
    {"part": 0, "beat": "RETURN", "title": "The same Mac, a run that fits",
     "base": {"lay": "tray", "cells": LORA_2B},
     "beats": [
         B("Back to the Mac of Omar. The base stays frozen, the run fits, and the adapter is a small file on its exact base.",
           mark=["tray"], move=[["mt", "write", 0]], notes=[["l1", "a frozen base + a small patch", "mint"]]),
         B("Like a database migration, give each adapter a version, pin its base, and switch back to roll back.",
           mark=["model"], notes=[["d1", "version it, pin the base, roll back", "ink"]]),
         B("In your plan, treat rank as capacity. Change one setting at a time, and check the eval after each change.",
           mark=["tray"], notes=[["d2", "one setting at a time, then the eval", "ink"]]),
     ]},
]

STORY = {
    "slug": "w11d4-concept", "lesson": "w11d4", "kind": "concept",
    "title": "LoRA (intuition)",
    "claim": "LoRA freezes the model and trains a thin patch beside it, so the run fits and the adapter is a small file on its own base.",
    "plan": [l.strip("- ").replace("\n  ", " ") for l in __doc__.split("The plan:")[1].split("Real panels:")[0].strip().split("\n- ")],
    "panels": PANELS,
    "steps": STEPS,
}

if __name__ == "__main__":
    out = HERE / "w11d4.json"
    out.write_text(json.dumps(STORY, ensure_ascii=False, indent=1) + "\n")
    print("wrote", out, len(STEPS), "steps,", sum(len(s["beats"]) for s in STEPS), "beats")
