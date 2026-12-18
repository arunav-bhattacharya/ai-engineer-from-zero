#!/usr/bin/env python3
"""The concept video of w11d11, "Long context without quadratic cost": writes redo/content/concept/w11d11.json (plan:
redo/CONCEPT-VIDEOS.md, second group).

The plan:
- The place: the floor of the lesson stage. A long contract goes into the model, and beside the model lies the
  attention mask as a floor tile: each row is a token, each filled cell an earlier token that it reads. The model is a
  reader who reads the new pages closely and skims the old ones.
- The people: Ravi, who runs the contract helper of your team; you; the model.
- The stake: the card of the model says 32k context, Ravi sends a contract of 30,000 tokens, and the model misses a
  clause on page 2. A wrong answer about a contract costs money, and the number on the card reads like a promise.
- The steps of the idea: count the pairs (full attention is quadratic); two costs (prefill, decode); a sliding window
  and how much work it saves; reach through the layers; the rolling buffer; other sparse shapes; window layers and
  global layers; the KV cache of real configs and the worked example; attention sinks; how to do it on your Mac.
- The first fix that fails: trust the card, or drop the oldest tokens from a window cache. The first misses page 2; the
  second makes the output fall apart.
- The turn: count the global layers in the config, keep a few sink tokens in a window cache, and test recall at the
  start, the middle and the end of the real prompt length.
- The cost or the limit: a window trades reach for cost; reach through the layers is theoretical; a sink keeps the model
  stable but keeps no old facts.
- The return: Ravi reads the config, counts the global layers and tests a fact at three depths before he trusts 32k.

Real panels: the masks, the counts, the tables and the worked example come from the lesson text (content/w11d11.json).
The output of w11/window_attention.py (also with --tokens 16 --window 6) and w11/long_context_kv.py is a lab run on the
test Mac (no model needed), copied with lines and columns left out. The gpt-oss-20b line of long_context_kv.py (12
global, 3,075 MiB at 128k) is from that lab run, not from the lesson; the voice does not say it. The code lines are
copied from the two lab files. The figures are in redo/videos/concept/w11d11.figs.js.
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
    "masks": {"title": "w11/window_attention.py: two masks, 12 tokens", "kind": "figure", "kindof": "compare", "fig": "masks",
              "from": "lesson", "alone": True, "src": "the figure of the lesson page (lab output of w11/window_attention.py)"},
    "costs": {"title": "Two costs of a long prompt", "kind": "table", "label": "Side by side", "alone": True,
              "src": "lesson part 1",
              "head": ["Phase", "What it reads", "The work grows"],
              "rows": [["Prefill", "the whole prompt at once", "with the square of the length"],
                       ["Each decode step", "the whole KV cache", "in a straight line"],
                       ["FlashAttention", "every pair, fewer memory trips", "still with the square"]]},
    "less": {"title": "w11/window_attention.py: pairs at real sizes", "kind": "figure", "kindof": "chart", "fig": "less", "alone": True,
             "src": "lesson part 2 and the lab output it prints"},
    "real": {"title": "w11/window_attention.py", "kind": "output",
             "src": "lab run on the test Mac: the pairs at real sizes",
             "lines": ["$ uv run python w11/window_attention.py",
                       "Pairs at real sizes, window 4,096:",
                       "    8,192 tokens: full     33,558,528  window    25,167,872  ( 1.3x less work)",
                       "   32,768 tokens: full    536,887,296  window   125,831,168  ( 4.3x less work)",
                       "  131,072 tokens: full  8,590,000,128  window   528,484,352  (16.3x less work)"]},
    "reach": {"title": "Reach through the layers: Mistral 7B", "kind": "figure", "kindof": "flow", "fig": "reach", "alone": True,
              "src": "lesson part 2"},
    "buffer": {"title": "A rolling buffer cache", "kind": "figure", "kindof": "compare", "fig": "buffer", "alone": True,
               "src": "lesson part 2"},
    "shapes": {"title": "Shapes that reach further at the same cost", "kind": "table", "label": "Side by side", "alone": True,
               "src": "lesson part 3",
               "head": ["Shape", "What each token reads", "Example"],
               "rows": [["Dilated window", "a window with gaps between keys", "Longformer"],
                        ["Global tokens", "a window plus a few chosen tokens", "Longformer"],
                        ["Random keys", "a window, global tokens, random keys", "BigBird"],
                        ["Strided patterns", "split patterns, cost O(n √n)", "Sparse Transformers"],
                        ["Learned picks", "keys that the model picks", "DeepSeek-V3.2-Exp"]]},
    "dilated": {"title": "w11/window_attention.py", "kind": "output",
                "src": "lab run on the test Mac: the last rows of two masks of 12 tokens (rows left out)",
                "lines": ["window 4: 42 query-key pairs",
                          "   . . . . . . . . x x x x",
                          "dilated window 4, gap 2: 36 query-key pairs",
                          "   . . . . . x . x . x . x"]},
    "hybrid": {"title": "Window layers and global layers", "kind": "table", "label": "Four real designs", "alone": True,
               "src": "lesson part 4",
               "head": ["Model", "Layers", "Window"],
               "rows": [["Gemma 3", "5 local layers for each global layer", "1,024 tokens"],
                        ["gpt-oss", "window and full layers in turn", "128 tokens"],
                        ["Qwen3.5-4B", "8 full layers, 24 linear layers", "no KV cache in linear layers"],
                        ["Mistral 7B v0.1", "a window in all 32 layers", "4,096 tokens"]]},
    "kv": {"title": "w11/long_context_kv.py", "kind": "figure", "kindof": "chart", "fig": "kv", "alone": True,
           "src": "lesson part 4 and its try box"},
    "kvout": {"title": "w11/long_context_kv.py", "kind": "output",
              "src": "lab run on the test Mac (the 8k and 32k columns left out)",
              "lines": ["$ uv run python w11/long_context_kv.py",
                        "Llama 3.1 8B           32 global  0 window  0 linear  128k:  16,384 MiB",
                        "Mistral 7B v0.1         0 global 32 window  0 linear  128k:     512 MiB",
                        "Gemma 3 4B              5 global 29 window  0 linear  128k:   2,676 MiB",
                        "gpt-oss-20b            12 global 12 window  0 linear  128k:   3,075 MiB",
                        "Gemma 3 4B, all global 34 global  0 window  0 linear  128k:  17,408 MiB"]},
    "gemma": {"title": "The worked example: 4 KiB per token and layer", "kind": "figure", "kindof": "chart", "fig": "gemma", "alone": True,
              "src": "lesson worked example"},
    "sinks": {"title": "w11/window_attention.py", "kind": "output",
              "src": "lab run on the test Mac: the last rows of two masks of 12 tokens (rows left out)",
              "lines": ["window 4: 42 query-key pairs",
                        "   . . . . . . . . x x x x",
                        "window 4 + 2 sinks: 57 query-key pairs",
                        "   x x . . . . . . x x x x"]},
    "recall": {"title": "Before you trust the card", "kind": "table", "label": "Checklist", "alone": True,
               "src": "lesson part 5 and the mistake",
               "head": ["Step", "What to do"],
               "rows": [["Read the config", "sliding_window, sliding_window_pattern, layer_types"],
                        ["Count the global layers", "they set how the KV cache grows"],
                        ["Test recall at depth", "a known fact at start, middle, end"],
                        ["Use the real length", "your longest real prompt, not the card"]]},
    "cmd": {"title": "Terminal, in the labs folder", "kind": "output", "label": "Run it",
            "src": "lesson try boxes: the commands that the learner runs",
            "lines": ["$ uv run python w11/window_attention.py",
                      "$ uv run python w11/window_attention.py --tokens 16 --window 6",
                      "$ uv run python w11/long_context_kv.py"]},
    "code": {"title": "w11/window_attention.py", "kind": "code",
             "src": "copied from the lab file: the masks",
             "lines": ["q, k = np.indices((n, n))                     # q: query position, k: key position",
                       "causal = k <= q",
                       "window = causal & (q - k < w)",
                       "...",
                       "    f\"window {w} + {SINKS} sinks\": window | (causal & (k < SINKS)),"]},
    "kvcode": {"title": "w11/long_context_kv.py", "kind": "code",
               "src": "copied from the lab file: the KV cache of one request",
               "lines": ["def kv_bytes(c, tokens):",
                         "    per_layer_token = 2 * c[\"num_key_value_heads\"] * c[\"head_dim\"] * BYTES",
                         "    return sum(per_layer_token * (tokens if w is None else min(tokens, w)) for w in windows(c))"]},
    "out16": {"title": "w11/window_attention.py --tokens 16 --window 6", "kind": "output",
              "src": "lab run on the test Mac: the count lines (the masks left out)",
              "lines": ["$ uv run python w11/window_attention.py --tokens 16 --window 6",
                        "full causal: 136 query-key pairs",
                        "window 6: 81 query-key pairs",
                        "window 6 + 2 sinks: 100 query-key pairs"]},
}

STEPS = [
    # ---------------- part 1: a 32k card, and a clause on page 2
    {"part": 0, "beat": "QUESTION", "title": "A 32k card, and a missed clause",
     "base": {"pat": "full", "grid": "the mask: who reads whom"},
     "beats": [
         B("Ravi runs the contract helper of your team. He sends a contract of 30,000 tokens to a model whose card says 32k.",
           "Ravi runs the contract helper of your team. He sends a contract of thirty thousand tokens to a model whose card says thirty-two K.",
           mark=["doc", "model"], move=[["dm", "req", 0], ["dm", "req", 450]]),
         B("The answers about the last pages are good. Then the model misses a clause on page 2.",
           "The answers about the last pages are good. Then the model misses a clause on page two.",
           mark=["model"], bubble=["bot", "Model", "Page 2 has no late-fee clause.", "bad"], notes=[["r1", "the answer misses page 2", "danger"]]),
         B("The number on the card reads like a promise. So what does the model really read?",
           mark=["model"], notes=[["l1", "what does each token read?", "violet"]]),
     ]},
    {"part": 0, "beat": "NAME", "title": "Each token scores every earlier token",
     "base": {"pat": "full", "n": by(12, 12, 16, 16), "grid": by("12 tokens: 78 pairs", "12 tokens: 78 pairs", "16 tokens: 136 pairs", "16 tokens: 136 pairs")},
     "beats": [
         B("Start with a small count. In causal attention, each token scores itself and every earlier token.",
           mark=["grid"], move=[["mg", "mine", 0], ["mg", "mine", 450]], notes=[["l1", "each token reads itself and all before", "plain"]]),
         B("For 12 tokens, that is 78 query-key pairs, a triangle. For N tokens, it is N times N plus one, divided by two.",
           "For twelve tokens, that is seventy-eight query-key pairs, a triangle. For N tokens, it is N times N plus one, divided by two.",
           mark=["grid"], notes=[["r1", "N × (N + 1) / 2 pairs", "violet"]]),
         B("With 16 tokens, the count is 136. When the tokens double, the pairs grow about four times.",
           "With sixteen tokens, the count is one hundred thirty-six. When the tokens double, the pairs grow about four times.",
           mark=["grid"], notes=[["l2", "twice the tokens: about 4 times the pairs", "danger"]]),
         B("At 131,072 tokens, one head in one layer scores about 8.6 billion pairs.",
           "At one hundred thirty-one thousand tokens, one head in one layer scores about eight point six billion pairs.",
           mark=["grid"], notes=[["r2", "131,072 tokens: 8.6 billion pairs", "danger"]]),
     ]},
    {"part": 0, "beat": "MAP", "title": "Two costs grow in different ways",
     "base": {"pat": "full"},
     "beats": [
         B("Two costs grow in different ways. The prefill reads the whole prompt at once, so its work grows with the square of the length.",
           panel="costs", row=0),
         B("Each decode step reads the whole KV cache. Its work and its memory grow in a straight line.", panel="costs", row=1),
         B("FlashAttention keeps the big matrix out of GPU main memory. It still computes every pair, so the work stays quadratic.",
           panel="costs", row=2),
         B("To cut the work, each token must read fewer keys. A pattern with fewer keys is sparse attention.",
           mark=["grid"], notes=[["l1", "fewer keys per token: sparse attention", "violet"]]),
     ]},
    # ---------------- part 2: a window
    {"part": 1, "beat": "TURN + NAME", "title": "A reader who skims the old pages",
     "base": {"pat": by("full", "win", "win", "win"), "w": 4, "row": by(None, None, 11, 11),
              "grid": by("12 tokens: 78 pairs", "window of 4: 42 pairs", "window of 4: 42 pairs", "window of 4: 42 pairs"), "gridTone": by("plain", "mint")},
     "beats": [
         B("Think of a reader with a long contract. She reads the newest pages closely, and she lets the old pages go.",
           mark=["model"], move=[["dm", "req", 0]], notes=[["l1", "a reader: the newest pages only", "violet"]]),
         B("In a model, each token reads only the last W tokens. This pattern is a sliding window.",
           mark=["grid"], move=[["mg", "mine", 0], ["mg", "mine", 450]], notes=[["r1", "sliding window: the last W tokens", "violet"]]),
         B("With 12 tokens and a window of 4, the mask has 42 pairs instead of 78.",
           "With twelve tokens and a window of four, the mask has forty-two pairs instead of seventy-eight.",
           panel="masks"),
         B("The last token reads tokens 8 to 11. It does not read the first ones.",
           "The last token reads tokens eight to eleven. It does not read the first ones.",
           panel="masks"),
     ]},
    {"part": 1, "beat": "SHOW", "title": "At real sizes, the window saves more",
     "base": {"pat": "win", "w": 4},
     "beats": [
         B("The pairs of a window are about N times W, so the work grows in a straight line.", panel="less"),
         B("With a window of 4,096, the saving grows with the length. At 131,072 tokens, the window does 16.3 times less work.",
           "With a window of four thousand ninety-six, the saving grows with the length. At one hundred thirty-one thousand tokens, the window does sixteen point three times less work.",
           panel="less"),
         B("This is the real output of the lab on the test Mac.", panel="real"),
     ]},
    {"part": 1, "beat": "LIMIT", "title": "Reach moves through the layers, in theory",
     "base": {"pat": "win", "w": 4},
     "beats": [
         B("Mistral 7B uses a window of 4,096 tokens in all 32 layers. Layer 1 reads back one window.",
           "Mistral seven B uses a window of four thousand ninety-six tokens in all thirty-two layers. Layer one reads back one window.",
           panel="reach"),
         B("Layer 2 reads the outputs of layer 1, and each output already carries one window.",
           "Layer two reads the outputs of layer one, and each output already carries one window.",
           panel="reach"),
         B("So after 32 layers, information can move about 131,000 tokens, in theory.",
           "So after thirty-two layers, information can move about one hundred thirty-one thousand tokens, in theory.",
           panel="reach"),
         B("But each layer passes on a summary, so detail fades over many hops. That is one way a clause on page 2 fades.",
           "But each layer passes on a summary, so detail fades over many hops. That is one way a clause on page two fades.",
           panel="reach"),
     ]},
    {"part": 1, "beat": "SHOW", "title": "A fixed window also fixes the cache",
     "base": {"pat": "win", "w": 4},
     "beats": [
         B("A fixed window also fixes the cache. Mistral uses a rolling buffer cache with W slots.", panel="buffer"),
         B("When the buffer is full, a new token takes the slot of the oldest one.", panel="buffer"),
         B("The paper reports that at 32k tokens, the cache needs 8 times less memory, with no loss of quality.",
           "The paper reports that at thirty-two K tokens, the cache needs eight times less memory, with no loss of quality.",
           panel="buffer"),
     ]},
    # ---------------- part 3: other shapes
    {"part": 2, "beat": "MAP", "title": "Gaps, global tokens and learned picks",
     "base": {"pat": "win", "w": 4},
     "beats": [
         B("Research models added other shapes, to reach further at the same cost.", panel="shapes"),
         B("A dilated window leaves gaps between the keys. A global token reads and is read by all.", panel="shapes", row=[0, 1]),
         B("With a window of 4, the last token reads back to token 8. With a gap of 2, it reads back to token 5, with only 36 pairs.",
           "With a window of four, the last token reads back to token eight. With a gap of two, it reads back to token five, with only thirty-six pairs.",
           panel="dilated"),
         B("BigBird adds random keys, and Sparse Transformers split attention into strided patterns.", panel="shapes", row=[2, 3]),
         B("A newer idea lets the model pick the keys for each query. DeepSeek added such a learned pattern.", panel="shapes", row=4),
     ]},
    # ---------------- part 4: window layers and global layers
    {"part": 3, "beat": "MAP", "title": "Most new models mix two kinds of layers",
     "base": {"pat": "win", "w": 4},
     "beats": [
         B("Most new open models mix two kinds of layers. Window layers read only recent tokens, and global layers use full attention.",
           panel="hybrid"),
         B("Gemma 3 uses 5 local layers for each global layer, with a window of 1,024 tokens.",
           "Gemma three uses five local layers for each global layer, with a window of one thousand twenty-four tokens.",
           panel="hybrid", row=0),
         B("gpt-oss alternates window layers and full layers. Its window is only 128 tokens.",
           "G P T O S S alternates window layers and full layers. Its window is only one hundred twenty-eight tokens.",
           panel="hybrid", row=1),
         B("Qwen3.5-4B has 8 full layers and 24 linear layers. A linear layer keeps a fixed-size state, and no KV cache.",
           "Qwen three point five four B has eight full layers and twenty-four linear layers. A linear layer keeps a fixed-size state, and no K V cache.",
           panel="hybrid", row=2),
         B("Only the global layers keep every token in the KV cache. So count the global layers in the config.",
           "Only the global layers keep every token in the K V cache. So count the global layers in the config.",
           panel="hybrid", row=[0, 1, 2]),
     ]},
    {"part": 3, "beat": "SHOW", "title": "The global layers set the size of the cache",
     "base": {"pat": "win", "w": 4},
     "beats": [
         B("The lab sizes the KV cache of one request at 128k tokens.",
           "The lab sizes the K V cache of one request at one hundred twenty-eight K tokens.",
           panel="kv"),
         B("Llama 3.1 8B has only global layers. It needs 16,384 MiB of cache.",
           "Llama three point one eight B has only global layers. It needs sixteen thousand three hundred eighty-four mebibytes of cache.",
           panel="kv"),
         B("Gemma 3 4B needs 2,676 MiB, because only 5 of its layers are global.",
           "Gemma three four B needs two thousand six hundred seventy-six mebibytes, because only five of its layers are global.",
           panel="kv"),
         B("With all its layers global, the same model needs 17,408 MiB of cache.",
           "With all its layers global, the same model needs seventeen thousand four hundred eight mebibytes of cache.",
           panel="kv"),
         B("Mistral 7B v0.1 stays at 512 MiB at any length. This is the real output of the lab.",
           "Mistral seven B stays at five hundred twelve mebibytes at any length. This is the real output of the lab.",
           panel="kvout"),
     ]},
    {"part": 3, "beat": "SHOW", "title": "Gemma 3 4B at 32k, by hand",
     "base": {"pat": "win", "w": 4},
     "beats": [
         B("Check the lab by hand. One token in one layer of Gemma 3 4B needs 4 KiB of cache.",
           "Check the lab by hand. One token in one layer of Gemma three four B needs four kibibytes of cache.",
           panel="gemma"),
         B("The 5 global layers keep all 32,768 tokens. That is 640 MiB of cache.",
           "The five global layers keep all thirty-two thousand seven hundred sixty-eight tokens. That is six hundred forty mebibytes of cache.",
           panel="gemma"),
         B("The 29 local layers keep only 1,024 tokens each. That is 116 MiB of cache.",
           "The twenty-nine local layers keep only one thousand twenty-four tokens each. That is one hundred sixteen mebibytes of cache.",
           panel="gemma"),
         B("The total is 756 MiB of cache. With all layers global, it is 4,352 MiB, almost 6 times more.",
           "The total is seven hundred fifty-six mebibytes of cache. With all layers global, it is four thousand three hundred fifty-two mebibytes, almost six times more.",
           panel="gemma"),
     ]},
    # ---------------- part 5: attention sinks
    {"part": 4, "beat": "PREDICT", "title": "Drop the oldest tokens, and then?",
     "base": {"pat": "win", "w": 4, "doc": "a long chat", "grid": "window of 4: 42 pairs"},
     "beats": [
         B("So windows look almost free. Now run a window cache on a long chat, and drop the oldest tokens as new ones arrive.",
           mark=["grid"], move=[["dm", "req", 0], ["mg", "mine", 600]], notes=[["l1", "drop the oldest tokens", "sand"]]),
         B("Make a guess. What happens when the chat grows past the cache size?", mark=["model"]),
     ]},
    {"part": 4, "beat": "SHOW", "title": "Keep a few sink tokens",
     "base": {"pat": by("win", "win", "sink", "sink", "sink"), "w": 4, "doc": "a long chat",
              "grid": by("window of 4: 42 pairs", "window of 4: 42 pairs", "2 sinks: 57 pairs", "2 sinks: 57 pairs", "2 sinks: 57 pairs"), "gridTone": by("danger", "plain", "mint")},
     "beats": [
         B("The output quality falls apart. The StreamingLLM paper shows this failure.",
           mark=["model"], bubble=["bot", "Model", "the output falls apart", "bad"], notes=[["l1", "the quality falls apart", "danger"]]),
         B("Models give large attention scores to the first few tokens, even with no meaning. The paper calls them attention sinks.",
           mark=["grid"], notes=[["r1", "attention sinks: the first tokens", "violet"]]),
         B("The fix is small. Keep the keys and values of the first 4 tokens, plus a recent window.",
           "The fix is small. Keep the keys and values of the first four tokens, plus a recent window.",
           mark=["grid"], bubble=None, notes=[["l2", "4 sinks + 1,020 recent tokens", "mint"]]),
         B("The authors report stable output up to 4 million tokens.",
           "The authors report stable output up to four million tokens.",
           mark=["grid"], notes=[["r2", "stable up to 4 million tokens", "mint"]]),
         B("In the lab, a window of 4 with 2 sinks has 57 pairs, 15 more than the plain window.",
           "In the lab, a window of four with two sinks has fifty-seven pairs, fifteen more than the plain window.",
           panel="sinks"),
     ]},
    {"part": 4, "beat": "LIMIT", "title": "A sink keeps the model stable, not facts",
     "base": {"pat": "sink", "w": 4, "grid": "2 sinks: 57 pairs"},
     "beats": [
         B("A sink keeps the model stable. It does not keep old facts.",
           mark=["grid"], notes=[["l1", "a sink keeps no old facts", "danger"]]),
         B("A token that left the window is gone. A chat server with sinks can talk for hours, and it still cannot quote the first message.",
           mark=["model"], notes=[["r1", "it cannot quote the first message", "sand"]]),
         B("The card gives the length that the model accepts. The config tells you what each layer reads.", panel="recall", row=[0, 1]),
         B("So test recall on your own task. Put a known fact at the start, the middle and the end, at your real length.",
           panel="recall", row=[2, 3]),
     ]},
    # ---------------- how to do it
    {"part": 4, "beat": "HOW", "title": "How to do it on your Mac",
     "base": {"pat": "win", "w": 4},
     "beats": [
         B("Run the two lab files. They need no model, only Python.", panel="cmd"),
         B("A few lines of NumPy draw the masks. A window keeps a pair only when the key is one of the last W tokens.", panel="code"),
         B("With 16 tokens and a window of 6, the counts are 136 and 81.",
           "With sixteen tokens and a window of six, the counts are one hundred thirty-six and eighty-one.",
           panel="out16"),
         B("The KV cache function adds up each layer. A window layer keeps at most its window, and a global layer keeps every token.",
           panel="kvcode"),
         B("Run it on any config file from Hugging Face, and compare it with your own sum.", panel="kvout"),
     ]},
    {"part": 4, "beat": "RETURN", "title": "Read the config before you trust the card",
     "base": {"pat": "win", "w": 4, "card": "config: sliding_window", "grid": "window of 4: 42 pairs"},
     "beats": [
         B("Back to Ravi. He reads the config of the model, and he finds a window in every layer.",
           mark=["model"], notes=[["l1", "read sliding_window, layer_types", "ink"]]),
         B("He counts the global layers, and he tests one fact at the start, the middle and the end of a long contract.",
           mark=["doc"], move=[["dm", "req", 0], ["dm", "req", 450], ["dm", "req", 900]], notes=[["r1", "test recall at three depths", "mint"]]),
         B("Now Ravi knows what the model reads, and he does not trust the card alone.",
           mark=["model", "grid"], notes=[["r2", "the card alone is no promise", "sand"]]),
     ]},
]

STORY = {
    "slug": "w11d11-concept", "lesson": "w11d11", "kind": "concept",
    "title": "Long context without quadratic cost",
    "claim": "Full attention grows with the square of the length; windows cut the work and the cache, but they forget, so count the global layers and test recall at depth.",
    "plan": [l.strip("- ").replace("\n  ", " ") for l in __doc__.split("The plan:")[1].split("Real panels:")[0].strip().split("\n- ")],
    "panels": PANELS,
    "steps": STEPS,
}

if __name__ == "__main__":
    out = HERE / "w11d11.json"
    out.write_text(json.dumps(STORY, ensure_ascii=False, indent=1) + "\n")
    print("wrote", out, len(STEPS), "steps,", sum(len(s["beats"]) for s in STEPS), "beats")
