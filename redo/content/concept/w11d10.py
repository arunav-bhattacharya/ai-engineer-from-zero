#!/usr/bin/env python3
"""The concept video of w11d10, "KV cache blocks and FlashAttention by hand": writes redo/content/concept/w11d10.json
(plan: redo/CONCEPT-VIDEOS.md).

The plan:
- The place: one 80 GB GPU that serves the bill-pay helper on Llama 3.1 70B in 4-bit. The same floors as the lesson
  diagram: the config, the KV formula and the GPU; GPU memory as a floor of KV blocks; the block table; the shared
  blocks of three samples; HBM, the chip and the score grid; the gate for the maximum context.
- The people: Ben, a platform engineer who planned the GPU, and the customers who wait at the door.
- The stake: the weights fit with room to spare, and still the load test takes only 12 requests at a time. Each user
  past 12 waits, and each request costs more.
- The steps of the idea: bytes per token from a config; reserve the maximum; blocks and a block table; share a prefix
  once; attention in tiles; what blocks cannot fix (the parts of the lesson, in order).
- The first fix that fails: version one of the server reserves the maximum length for each request. Most of that memory
  holds nothing, so only 12 requests fit.
- The turn: hand out blocks of 16 tokens as the reply grows, map them with a block table, share full blocks, and compute
  attention in tiles so the score grid never goes to slow memory.
- The return: the same GPU. 65 requests fit, a gate sets the maximum context, and the plan counts the weights plus the
  KV cache. In your own serving config, find the maximum context and what one such request costs.

Real panels: each line is copied from a lab run on the test Mac (labs/w11/kv_calc.py, block_table.py, flash_tiles.py).
A long line can be split or shortened, never typed new.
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


PANELS = {
    "kv": {"title": "w11/kv_calc.py", "kind": "output",
           "src": "labs/w11/kv_calc.py, run on the test Mac (the two Llama rows); lesson part 1 try box",
           "lines": ["$ uv run python w11/kv_calc.py",
                     "Llama 3.1 8B    128 KiB/token   one KV head per query head:   512 KiB (4x)",
                     "              one request at 8k:   1.0 GiB  32k:   4.0 GiB  128k:  16.0 GiB",
                     "Llama 3.1 70B   320 KiB/token   one KV head per query head:  2560 KiB (8x)",
                     "              one request at 8k:   2.5 GiB  32k:  10.0 GiB  128k:  40.0 GiB"]},
    "naive": {"title": "w11/block_table.py, step 1", "kind": "output",
              "src": "labs/w11/block_table.py, run on the test Mac (step 1); lesson parts 2 and 3 try boxes",
              "lines": ["1. Three requests",
                        "  A:   300 tokens  block table [0, 1, 2, 3, 4, 5, ... 18] (19 blocks)",
                        "  B: 1,000 tokens  block table [19, 20, 21, 22, 23, 24, ... 81] (63 blocks)",
                        "  C:    45 tokens  block table [82, 83, 84]",
                        "  Naive: reserve 6,144 slots, use 1,345 = 22% of the reserved memory.",
                        "  Paged: hold 1,360 slots, use 1,345 = 98.9%. Only each last block has empty slots."]},
    "fork": {"title": "w11/block_table.py, step 3", "kind": "output",
             "src": "labs/w11/block_table.py, run on the test Mac (step 3); lesson part 4 try box",
             "lines": ["3. One prompt, three samples",
                       "  After the fork: tables [[0, 1, 2], [0, 1, 2], [0, 1, 2]], refs {0: 3, 1: 3, 2: 3}",
                       "  After 1 token each: tables [[0, 1, 3], [0, 1, 4], [0, 1, 2]]",
                       "  refs {0: 3, 1: 3, 2: 1, 3: 1, 4: 1}, block copies 2",
                       "  Blocks in use: 5. Without sharing: 9."]},
    "flash": {"title": "w11/flash_tiles.py", "kind": "output",
              "src": "labs/w11/flash_tiles.py, run on the test Mac; lesson part 5 try box",
              "lines": ["$ uv run python w11/flash_tiles.py",
                        "1024 tokens, head size 64, tiles of 64 keys",
                        "Largest difference, naive vs tiled: 8.6e-16. Same math, other order.",
                        "Scores held at once: naive 1024 x 1024 = 4.00 MiB, tiled 1024 x 64 = 0.25 MiB"]},
}

STEPS = [
    # ---------------- part 1: bytes per token, from a config
    {"part": 0, "beat": "QUESTION", "title": "Room for the weights, and only 12 users",
     "base": {"lay": "size", "sb": 0},
     "beats": [
         B("Ben serves the bill-pay helper on a 70B model in 4-bit. The weights take 42.5 GB of an 80 GB GPU.",
           "Ben serves the bill-pay helper on a big open model in four bit. The weights take a bit more than half of the GPU memory.",
           notes=[["l1", "weights, 4-bit: 42.5 GB", "violet"]]),
         B("That looks like a lot of room, but the load test takes only 12 requests at a time. Where did the memory go?",
           "That looks like a lot of room, but the load test takes only twelve requests at a time. Where did the memory go?",
           notes=[["r1", "the load test: 12 users", "danger"]]),
     ]},
    {"part": 0, "beat": "NAME", "title": "Read the bytes per token from the config",
     "base": {"lay": "size", "sb": by(1, 1, 2, 2)},
     "beats": [
         B("It went to the KV cache. Each token stores one key and one value in every layer, for every KV head.",
           notes=[["l1", "2 × layers × KV heads × head size × bytes", "ink"]]),
         B("The config of the model gives 80 layers, 8 KV heads and a head size of 128. In bf16, that is 320 KiB per token.",
           "The config of the model gives eighty layers, eight KV heads and a head size of one hundred and twenty-eight. In sixteen bit, that is three hundred and twenty kibibytes per token.",
           move=[["ca", "req", 0], ["ca", "req", 400]], notes=[["r1", "80 × 8 × 128: 320 KiB per token", "mint"]]),
         B("After 5 GB for the runtime, the cache gets 32.5 GB. About 99,000 tokens fit, for all requests together.",
           "After five gigabytes for the runtime, the cache gets the rest. About ninety-nine thousand tokens fit, for all requests together.",
           move=[["ag", "mine", 0], ["ag", "mine", 400]], notes=[["l2", "cache: 32.5 GB, about 99,000 tokens", "sand"]]),
         B("The lab reads the same numbers from two configs. Grouped-query attention already makes the cache 8 times smaller.",
           "The lab reads the same numbers from two configs. Grouped-query attention already makes the cache eight times smaller.",
           panel="kv"),
     ]},
    # ---------------- part 2: version one, reserve the maximum
    {"part": 1, "beat": "OBVIOUS FIX FAILS", "title": "Version one reserves the maximum",
     "base": {"lay": "reserve", "sb": by(0, 1, 2)},
     "beats": [
         B("A server does not know how long a reply will be. So version one reserves 8,192 token slots for each request, in advance.",
           "A server does not know how long a reply will be. So version one reserves about eight thousand token slots for each request, in advance.",
           notes=[["l1", "reserve 8,192 slots per request", "sand"]]),
         B("99,000 tokens divided by 8,192 gives 12 requests. User 13 waits at the door.",
           "The tokens that fit, divided by the reserved slots, give twelve requests. User thirteen waits at the door.",
           notes=[["r1", "99,000 ÷ 8,192 = 12 requests", "danger"]]),
         B("A typical request uses only 1,500 of its slots. Make a guess: in such servers, what share of the cache held real token data?",
           "A typical request uses only fifteen hundred of its slots. Make a guess: in such servers, what share of the cache held real token data?",
           notes=[["l2", "1,500 used of 8,192 slots", "plain"]]),
     ]},
    {"part": 1, "beat": "SHOW", "title": "Most of the reserved memory holds nothing",
     "base": {"lay": "reserve", "sb": 2},
     "beats": [
         B("The vLLM paper measured it. Only 20.4% to 38.2% of the KV cache memory held real data.",
           "The v L L M paper measured it. Only about a fifth to two fifths of the KV cache memory held real data.",
           notes=[["l1", "real data: 20.4% to 38.2%", "danger"]]),
         B("Slots wait for tokens that do not exist yet, replies stop early, and small gaps sit between chunks.",
           notes=[["r1", "reserved · stopped early · gaps", "sand"]]),
         B("The lab holds three requests. The naive line uses only a fifth of what it reserves.", panel="naive"),
     ]},
    # ---------------- part 3: version two, blocks and a block table
    {"part": 2, "beat": "TURN + NAME", "title": "Blocks of 16, anywhere in memory",
     "base": {"lay": "blocks", "sb": by(0, 1, 1)},
     "beats": [
         B("Your laptop gives each program fixed pages of memory, and a page table maps them. PagedAttention takes the same idea.",
           notes=[["l1", "pages and a page table", "ink"]]),
         B("It stores the cache in blocks of 16 tokens. It takes a new block only when the last block is full.",
           "It stores the cache in blocks of sixteen tokens. It takes a new block only when the last block is full.",
           notes=[["l2", "a new block when the last one is full", "mint"]]),
         B("A block table maps the blocks of a request to places anywhere in GPU memory. Token 37 is in logical block 2, at slot 5.",
           "A block table maps the blocks of a request to places anywhere in GPU memory. To find a token, divide its position by sixteen: the result is the block, and the remainder is the slot.",
           notes=[["r1", "token 37: block 2, slot 5", "violet"]]),
     ]},
    {"part": 2, "beat": "SHOW", "title": "Now 65 requests fit, not 12",
     "base": {"lay": "blocks", "sb": 2},
     "beats": [
         B("Each request now wastes at most part of one block. A request of 1,500 tokens holds 94 blocks.",
           "Each request now wastes at most part of one block. A request of fifteen hundred tokens holds ninety-four blocks.",
           notes=[["l1", "1,500 tokens: 94 blocks", "plain"]]),
         B("On the same GPU, 65 requests fit instead of 12, more than five times as many.",
           "On the same GPU, sixty-five requests fit instead of twelve, more than five times as many.",
           notes=[["r1", "65 requests fit, not 12", "mint"]]),
         B("In the lab, the same three requests now use 98.9% of the slots that they hold.",
           "In the lab, the same three requests now use almost all of the slots that they hold.",
           panel="naive"),
     ]},
    # ---------------- part 4: share a prefix once
    {"part": 3, "beat": "SHOW", "title": "Three samples share one prompt",
     "base": {"lay": "share", "sb": by(0, 1, 2, 2)},
     "beats": [
         B("Every request to the helper starts with the same system prompt. Three samples of one prompt can point at the same blocks.",
           notes=[["l1", "full blocks never change: safe to share", "mint"]]),
         B("The last block is still half full. Before a sample writes into a shared block, the server copies that one block.",
           notes=[["r1", "copy-on-write: copy, then write", "sand"]]),
         B("Two samples get their own copies, and the third keeps the original. The server holds 5 blocks instead of 9.",
           "Two samples get their own copies, and the third keeps the original. The server holds five blocks instead of nine.",
           notes=[["l2", "5 blocks instead of 9", "mint"]]),
         B("The lab forks one prompt into three samples and counts the blocks.", panel="fork"),
     ]},
    # ---------------- part 5: attention in tiles
    {"part": 4, "beat": "NAME", "title": "A long prompt writes a huge score grid",
     "base": {"lay": "tiles", "sb": 0},
     "beats": [
         B("Now give the helper a long prompt of 32,768 tokens. Standard attention computes a score for every pair of tokens.",
           "Now give the helper a very long prompt. Standard attention computes a score for every pair of tokens.",
           move=[["hc", "mine", 0], ["cs", "req", 700]], notes=[["l1", "32,768 tokens: N × N scores", "plain"]]),
         B("For one head in one layer, that grid takes 2 GiB. Attention writes it to main memory, and then it reads it back twice.",
           "For one head in one layer, that grid takes two gibibytes. Attention writes it to main memory, and then it reads it back twice.",
           move=[["cs", "req", 0], ["cs", "req", 400]], notes=[["r1", "2 GiB per head: write, read, read", "danger"]]),
         B("Main memory is large but slower. The small memory on the chip is about ten times faster.",
           notes=[["l2", "HBM: 1.5 to 2 TB/s · SRAM: 19 TB/s", "ink"]]),
     ]},
    {"part": 4, "beat": "RULE", "title": "Same math, fewer trips to memory",
     "base": {"lay": "tiles", "sb": by(1, 2, 2)},
     "beats": [
         B("FlashAttention loads one tile of keys and values into the fast memory, and it never writes the full grid.",
           move=[["hc", "mine", 0], ["hc", "mine", 400], ["hc", "mine", 800]], notes=[["l1", "one tile at a time, in SRAM", "violet"]]),
         B("For each row, it keeps the largest score so far, the running sum and the running output. A rescale fixes the old sums.",
           move=[["hc", "mine", 0], ["hc", "mine", 500]], notes=[["r1", "running max, sum and output", "plain"]]),
         B("The result is exact attention, not an estimate. In the lab, tiled and naive attention differ by less than 1e-15.",
           "The result is exact attention, not an estimate. In the lab, tiled and naive attention give the same numbers.",
           panel="flash"),
     ]},
    # ---------------- what blocks cannot fix
    {"part": 4, "beat": "BREAK", "title": "A long request still costs its full size",
     "base": {"lay": "limits", "sb": by(0, 1)},
     "beats": [
         B("Blocks cut waste, and tiles cut memory trips. But one request at 32,768 tokens still holds 10 GiB, about a third of the cache.",
           "Blocks cut waste, and tiles cut memory trips. But one very long request still holds about a third of the cache.",
           notes=[["r1", "about a third of the cache", "danger"]]),
         B("A team that sizes the GPU from the weights alone allows 128k contexts. The first long request needs 40 GiB, more than the GPU has left.",
           "A team that sizes the GPU from the weights alone allows very long contexts. The first long request needs more cache than the GPU has left.",
           notes=[["l1", "128k tokens: 40 GiB of cache", "danger"]]),
     ]},
    {"part": 0, "beat": "RETURN", "title": "Plan the weights plus the cache",
     "base": {"lay": "limits", "sb": 2},
     "beats": [
         B("Back to the GPU of Ben. Blocks let 65 requests fit, and a gate sets the maximum context.",
           "Back to the GPU of Ben. With blocks, sixty-five requests fit, and a gate sets the maximum context.",
           move=[["ug", "req", 0]], notes=[["l1", "65 requests, a maximum context", "mint"]]),
         B("Plan GPU memory as the weights plus the KV cache, never the weights alone.",
           notes=[["r1", "plan: weights + the KV cache", "ink"]]),
         B("In your own serving config, find the maximum context. Then compute what one such request costs.",
           notes=[["r2", "look for: the maximum context", "ink"]]),
     ]},
]

STORY = {
    "slug": "w11d10-concept", "lesson": "w11d10", "kind": "concept",
    "title": "KV cache blocks and FlashAttention by hand",
    "claim": "The KV cache, not the weights, fills the GPU: blocks cut its waste, tiles cut its memory trips, and a long request still costs its full size.",
    "plan": [l.strip("- ").replace("\n  ", " ") for l in __doc__.split("The plan:")[1].split("Real panels:")[0].strip().split("\n- ")],
    "panels": PANELS,
    "steps": STEPS,
}

if __name__ == "__main__":
    out = HERE / "w11d10.json"
    out.write_text(json.dumps(STORY, ensure_ascii=False, indent=1) + "\n")
    print("wrote", out, len(STEPS), "steps,", sum(len(s["beats"]) for s in STEPS), "beats")
