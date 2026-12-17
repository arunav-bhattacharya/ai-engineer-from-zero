#!/usr/bin/env python3
"""The concept video of w02d5, "Attention (intuition only)": writes redo/content/concept/w02d5.json
(plan: redo/CONCEPT-VIDEOS.md).

The plan:
- The place: a support bot that reads one message from a customer. The same floor as the lesson stage: the tokens of
  "The card was declined because it had expired" as a row of bricks, weight bars on the bricks, a tray for the blend of
  values, a grid of token pairs for the mask and the cost, and a cylinder for the KV cache.
- The people: Anna, a customer whose card was declined. You build the bot and its long prompts.
- The stake: to answer Anna, the model must know that "it" means the card. Every token starts as a fixed vector, so
  "it" alone knows nothing.
- The steps of the idea: a word that depends on its neighbors; query, key and value as a soft lookup; score, scale,
  softmax, mix; order, the causal mask, heads and layers; the square cost, the KV cache and the thin weight in a long
  prompt (the five parts of the lesson, in order).
- The first fix that fails: a plain lookup, such as HashMap.get, which returns one value for one exact key. Attention
  softens it into a blend of all values. Later: the attention weights read as "what the model focused on".
- The turn: each token scores every earlier key with its query, scales the scores, turns them into weights, and mixes
  the values. "it" gives most of its weight to "card".
- The cost or the limit: double the prompt, and the work roughly quadruples; the KV cache grows with each token; a rule
  in the middle of a long, noisy prompt gets little weight.
- The return: "it" finds "card", and the bot answers Anna about her card. In your code, open the longest prompt, and
  check where its most important rule sits.

Real panels: each line is copied from the lesson text (content/w02d5.json) or from a lab run on the 32 GB test Mac
(labs/w02/toy_attention.py and labs/w02/attention_numpy.py). A line can be shortened, never typed new.
"""
import json
from pathlib import Path

HERE = Path(__file__).resolve().parent


def W(**kw):
    """The state of the row of bricks and the objects on the right (the scene reads it from win)."""
    return kw


def B(say, voice=None, **kw):
    b = {"say": say}
    if voice: b["voice"] = voice
    b.update(kw)
    return b


PANELS = {
    "shapes": {"title": "w02/attention_numpy.py", "kind": "output",
               "src": "labs/w02/attention_numpy.py, run on the test Mac (the first line); lesson part 2 try box",
               "lines": ["$ uv run python w02/attention_numpy.py",
                         "X (6, 8) -> Q, K, V (6, 4) -> weights (6, 6) -> output (6, 4)"]},
    "toy": {"title": "w02/toy_attention.py", "kind": "output",
            "src": "labs/w02/toy_attention.py, run on the test Mac; lesson part 1 and part 3",
            "lines": ["$ uv run python w02/toy_attention.py",
                      "token      score   weight",
                      "card        1.73   47.6%  ###################",
                      "was         0.02    8.6%  ###",
                      "declined    0.58   15.0%  ######",
                      "because     0.05    8.8%  ####",
                      "it          0.87   20.0%  ########",
                      "update for 'it': [0.57, 0.18]"]},
    "creature": {"title": "Watch a noun absorb its adjectives", "kind": "output",
                 "src": "lesson worked example, steps 2 to 4",
                 "lines": ["a 0.0   fluffy 3.0   blue 3.0   creature 0.0",
                           "",
                           "scaled:  a 0.00   fluffy 2.12   blue 2.12   creature 0.00",
                           "weights: a 5.4%   fluffy 44.6%  blue 44.6%  creature 5.4%",
                           "",
                           "blend = 0.446*[1,0] + 0.446*[0,1] + 0.054*[0.1,0.1] = [0.45, 0.45]"]},
    "mask": {"title": "w02/attention_numpy.py", "kind": "output",
             "src": "labs/w02/attention_numpy.py, run on the test Mac (the weights table, random weights); lesson part 4 try box",
             "lines": ["row = token that looks, column = token it looks at",
                       "               The     card      was declined  because       it",
                       "      The     1.00     0.00     0.00     0.00     0.00     0.00",
                       "     card     0.86     0.14     0.00     0.00     0.00     0.00",
                       "      was     0.50     0.28     0.22     0.00     0.00     0.00",
                       " declined     0.33     0.15     0.31     0.22     0.00     0.00",
                       "  because     0.21     0.17     0.22     0.14     0.26     0.00",
                       "       it     0.10     0.06     0.08     0.03     0.17     0.55"]},
}

ROW = ["toks"]
STEPS = [
    # ---------------- part 1: a word that depends on its neighbors
    {"part": 0, "beat": "QUESTION", "title": "One word needs its neighbors",
     "base": {"show": ROW, "win": W()},
     "beats": [
         B("Anna writes to your support bot about her card. It was declined, because it expired.",
           mark=["toks"], bubble=["cust", "Anna", "The card was declined because it had expired."], notes=[["r1", "one token for each word", "plain"]]),
         B("Any person knows at once that it means the card. The model reads tokens.",
           mark=["toks"], win=W(it=True, itq=True), notes=[["r2", "a person sees: it = the card", "mint"]]),
         B("Every token starts as a fixed vector, a list of numbers, the same wherever it appears. So how does it find card?",
           "Every token starts as a fixed vector, a list of numbers, the same wherever it appears. So how does the token it find card?",
           mark=["toks"], win=W(it=True, itq=True), notes=[["r3", "each token: one fixed start vector", "violet"]]),
     ]},
    {"part": 0, "beat": "FAMILIAR + NAME", "title": "Attention lets each token look back",
     "base": {"show": ROW, "win": W(it=True)},
     "beats": [
         B("The same word can mean different things. Bank in river bank is not bank in bank account.",
           mark=["toks"], notes=[["r1", "river bank · bank account", "sand"]]),
         B("And a word often depends on a word far away, many tokens back.",
           mark=["toks"], notes=[["r2", "the payment that ... failed", "sand"]]),
         B("Older models read left to right through one running memory. They lost track over long spans, and they were slow to train.",
           mark=["toks"], notes=[["r3", "one running memory: lost track", "danger"]]),
         B("Attention lets every token look straight at every earlier token, and decide which ones matter to it.",
           mark=["toks"], win=W(it=True, hi=[0, 1, 2, 3], dim=True), notes=[["r4", "it looks at every earlier token", "ink"]]),
         B("A 2017 paper built a whole model around this idea, called the Transformer.",
           "A paper from twenty seventeen built a whole model around this idea, called the Transformer.",
           mark=["toks"], win=W(it=True, hi=[0, 1, 2, 3], dim=True)),
     ]},
    # ---------------- part 2: query, key and value
    {"part": 1, "beat": "FAMILIAR", "title": "A plain lookup returns one value",
     "base": {"show": ROW, "win": W(it=True, dim=True)},
     "beats": [
         B("You write one kind of lookup every day: HashMap get. You pass a key, and you get back one value.",
           "You write one kind of lookup every day: hash map get. You pass a key, and you get back one value.",
           mark=["toks"], notes=[["r1", "HashMap.get: one key, one value", "plain"]]),
         B("Attention starts from the same picture, with three vectors for each token.",
           mark=["toks"], notes=[["r2", "each token: query, key, value", "ink"]]),
         B("The query says what this token looks for. For it, roughly: a thing that I can refer to.",
           mark=["toks"], win=W(it=True, dim=True, q=1), notes=[["r3", "query: what it looks for", "mint"]]),
         B("The key says what a token offers, and for card: I am a thing. The value is what a token passes on.",
           mark=["toks"], win=W(it=True, dim=True, q=2), notes=[["r4", "key: what it offers · value: what it gives", "mint"]]),
     ]},
    {"part": 1, "beat": "NAME + SHOW", "title": "Attention is a soft lookup",
     "base": {"show": ROW, "win": W(it=True, dim=True, q=2)},
     "beats": [
         B("The model makes all three by multiplying the vector of the token by three grids of learned numbers.",
           mark=["toks"], notes=[["r1", "three learned grids", "violet"]]),
         B("Nobody writes these rules by hand. The labels are only a mental model, and real queries and keys have no readable meaning.",
           mark=["toks"], notes=[["r2", "labels: a mental model only", "sand"]]),
         B("A plain lookup gives one key a weight of 1 and every other key 0. Attention softens that.",
           "A plain lookup gives one key a weight of one, and every other key zero. Attention softens that.",
           mark=["toks"], notes=[["r3", "a plain lookup: 1 or 0", "plain"]]),
         B("Every key gets a weight between 0 and 1, and the weights add up to 1. You get back a blend of all the values.",
           "Every key gets a weight between zero and one, and the weights add up to one. You get back a blend of all the values.",
           mark=["toks"], notes=[["r4", "attention: a blend of all values", "mint"]]),
         B("The lab prints the shapes: six tokens, each with its own query, key and value.",
           mark=["toks"], panel="shapes"),
     ]},
    # ---------------- part 3: the lookup, one step at a time
    {"part": 2, "beat": "MAP + PREDICT", "title": "Score each earlier key with the query",
     "base": {"show": ROW, "win": W(it=True, dim=True, bars="score")},
     "beats": [
         B("Now run the lookup for the token it. Take its query, and take the dot product with every earlier key and its own.",
           "Now run the lookup for the token it. Take its query, and take the dot product with every earlier key, and its own.",
           mark=["toks"], notes=[["r1", "score = query · key", "plain"]]),
         B("A bigger number means a better match. Card scores 1.73, the best match.",
           "A bigger number means a better match. Card scores one point seven three, the best match.",
           mark=["toks"], notes=[["r2", "card: 1.73, the best match", "violet"]]),
         B("Make a guess. After softmax, how much of the weight goes to card?",
           mark=["toks"]),
     ]},
    {"part": 2, "beat": "SHOW", "title": "Card gets 47.6% of the weight",
     "base": {"show": ROW, "win": W(it=True, dim=True, bars="weight")},
     "beats": [
         B("First, divide each score by the square root of the vector size. Then softmax turns the scores into weights that add up to 1.",
           "First, divide each score by the square root of the vector size. Then softmax turns the scores into weights that add up to one.",
           mark=["toks"], notes=[["r1", "divide by √3, then softmax", "violet"]]),
         B("Card gets 47.6 percent, the most of any token. It comes second, at 20 percent.",
           "Card gets forty-seven point six percent, the most of any token. The token it comes second, at twenty percent.",
           mark=["toks"], win=W(it=True, dim=True, bars="weight", hi=[0]), notes=[["r2", "card 47.6%, it 20%", "mint"]]),
         B("The lab prints the scores and the weights of the toy example.",
           mark=["toks"], panel="toy"),
     ]},
    {"part": 2, "beat": "TURN", "title": "Mix the values, and it borrows from card",
     "base": {"show": ROW + ["tray"], "win": W(it=True, dim=True, bars="weight", hi=[0], tray=True)},
     "beats": [
         B("Last, mix the value vectors by those weights. Card brings the most.",
           mark=["tray"], move=[["mx", "mine", 300]], notes=[["r1", "mix the values by weight", "mint"]]),
         B("The blend updates the vector for it. The update is 0.57 and 0.18, mostly the thing-ness that it borrowed from card.",
           "The blend updates the vector for the token it. The update is zero point five seven and zero point one eight, mostly what it borrowed from card.",
           mark=["tray"], notes=[["r2", "update for it: [0.57, 0.18]", "sand"]]),
         B("Score, normalize, mix: a small loop of about ten lines. Every token in every layer runs it, all at once.",
           mark=["toks"], notes=[["r3", "score · scale · softmax · mix", "ink"]]),
         B("The worked example does the same for a fluffy blue creature. The noun takes in its two adjectives.",
           mark=["tray"], panel="creature"),
     ]},
    {"part": 2, "beat": "PAIN + MORAL", "title": "Scale the scores before softmax",
     "base": {"show": ROW, "win": W(it=True, dim=True, bars="weight", hi=[0])},
     "beats": [
         B("The scale step matters more than it looks. A dot product adds one product for each number.",
           mark=["toks"], notes=[["r1", "a dot product grows with size", "sand"]]),
         B("Without the scale, long vectors give huge scores, and softmax puts nearly all the weight on one token. Then training struggles.",
           mark=["toks"], win=W(it=True, dim=True, bars="one", hi=[0]), notes=[["r2", "no scale: one token takes all", "danger"]]),
         B("The original Transformer used queries and keys of 64 numbers, so it divided by 8.",
           "The original Transformer used queries and keys of sixty-four numbers, so it divided by eight.",
           mark=["toks"], notes=[["r3", "64 numbers: divide by 8", "violet"]]),
         B("Scale the scores before softmax. Without it, one token takes all the weight.",
           mark=["toks"], win=W(it=True, dim=True, bars="weight", hi=[0]), notes=[["r4", "scale before softmax", "ink"]]),
     ]},
    # ---------------- part 4: order, heads and layers
    {"part": 3, "beat": "NAME + SHOW", "title": "The mask hides each later token",
     "base": {"show": ROW + ["grid"], "win": W(it=True, dim=True, grid={"n": 7, "c": 10, "row": 4})},
     "beats": [
         B("Attention alone sees a bag of tokens with no order. So models add position information to the vector of each token.",
           mark=["toks"], notes=[["r1", "position: where a token sits", "sand"]]),
         B("A causal mask stops each token from seeing later ones. While the model writes token 50, token 51 does not exist yet.",
           "A causal mask stops each token from seeing later ones. While the model writes token fifty, token fifty-one does not exist yet.",
           mark=["grid"], notes=[["r2", "causal mask: later tokens hidden", "danger"]]),
         B("In the grid, each row is a token that looks, and each column a token that it looks at. Only the cells on or below the diagonal count.",
           mark=["grid"], notes=[["r3", "on or below the diagonal only", "violet"]]),
         B("The lab prints the weights with the mask on. Each number above the diagonal is zero, and each row adds up to 1.",
           "The lab prints the weights with the mask on. Each number above the diagonal is zero, and each row adds up to one.",
           mark=["grid"], panel="mask"),
         B("Embedding models often let tokens look both ways, because they read a whole text and write nothing.",
           mark=["grid"], notes=[["r4", "embedding models: both ways", "mint"]]),
     ]},
    {"part": 3, "beat": "MAP", "title": "Many heads, many layers, one Transformer",
     "base": {"show": ROW + ["grid"], "win": W(it=True, dim=True, grid={"n": 7, "c": 10, "row": 4})},
     "beats": [
         B("One lookup is called a head. Models run many heads side by side, and GPT-3 has 96 in each layer.",
           "One lookup is called a head. Models run many heads side by side, and G P T three has ninety-six in each layer.",
           mark=["grid"], notes=[["r1", "one lookup = one head; GPT-3: 96", "sand"]]),
         B("A layer is attention, then a feed-forward network that reworks the vector of each token on its own.",
           mark=["toks"], notes=[["r2", "a layer = attention + a network", "plain"]]),
         B("Models stack dozens of layers. After the last one, the vector at the final position gives the scores of the next token.",
           mark=["toks"], notes=[["r3", "the last position: next-token scores", "mint"]]),
         B("In GPT-3, about 58 billion parameters sit in attention, roughly a third of the model.",
           "In G P T three, about fifty-eight billion parameters sit in attention, roughly a third of the model.",
           mark=["grid"], notes=[["r4", "GPT-3: 58 billion in attention", "violet"]]),
     ]},
    # ---------------- part 5: what attention costs you
    {"part": 4, "beat": "PAIN + PREDICT", "title": "Every token compares itself with every earlier one",
     "base": {"show": ["grid"], "win": W(grid={"n": 4, "c": 16})},
     "beats": [
         B("Now think of your own long prompts. Every token compares itself with every earlier token.",
           mark=["grid"], notes=[["r1", "every token × every earlier token", "plain"]]),
         B("Four tokens make 10 pairs in the grid.",
           "Four tokens make ten pairs in the grid.",
           mark=["grid"], notes=[["r2", "4 tokens: 10 pairs", "plain"]]),
         B("Make a guess. If you double the prompt, how much more attention work does the model do?",
           mark=["grid"]),
     ]},
    {"part": 4, "beat": "SHOW + MORAL", "title": "Double the prompt, about four times the work",
     "base": {"show": ["grid"], "win": W(grid={"n": 8, "c": 10})},
     "beats": [
         B("About four times as much. Eight tokens make 36 pairs.",
           "About four times as much. Eight tokens make thirty-six pairs.",
           mark=["grid"], notes=[["r1", "8 tokens: 36 pairs", "danger"]]),
         B("A prompt of 1,000 tokens needs about 500,000 comparisons, and 2,000 tokens need about 2 million.",
           "A prompt of one thousand tokens needs about five hundred thousand comparisons, and two thousand tokens need about two million.",
           mark=["grid"], notes=[["r2", "1,000 → 500,000 · 2,000 → 2 million", "violet"]]),
         B("In the lab, the score table grows 4 times with each doubling: 4, 16, 64 and 256 MB.",
           "In the lab, the score table grows four times with each doubling: four, sixteen, sixty-four, and two hundred fifty-six megabytes.",
           mark=["grid"], notes=[["r3", "4 → 16 → 64 → 256 MB", "danger"]]),
         B("That square growth is a big reason why each model has a context limit. Double the prompt, and the work roughly quadruples.",
           mark=["grid"], notes=[["r4", "2x the tokens: about 4x the work", "ink"]]),
     ]},
    {"part": 4, "beat": "NAME + LIMIT", "title": "The KV cache saves work and grows",
     "base": {"show": ["grid", "kv"], "win": W(grid={"n": 8, "c": 10}, kv=26)},
     "beats": [
         B("While it writes, a model keeps the earlier keys and values in a KV cache. Each new token computes only its own.",
           "While it writes, a model keeps the earlier keys and values in a K V cache. Each new token computes only its own.",
           mark=["kv"], notes=[["r1", "KV cache: saved keys and values", "mint"]]),
         B("The causal mask makes this safe. A new token never changes the keys and values of earlier ones.",
           mark=["grid"], notes=[["r2", "the mask keeps the cache valid", "plain"]]),
         B("The cache makes each step cheaper, but its memory grows with every token.",
           mark=["kv"], win=W(grid={"n": 8, "c": 10}, kv=40), notes=[["r3", "its memory grows per token", "danger"]]),
     ]},
    {"part": 4, "beat": "BREAK + MORAL", "title": "In a long prompt, the weight spreads thin",
     "base": {"show": ROW, "win": W(it=True, bars="weight", hi=[0])},
     "beats": [
         B("In a long, noisy prompt, the weight spreads thin. So a key rule in the middle can get little weight.",
           mark=["toks"], win=W(it=True, bars="thin"), notes=[["r1", "long, noisy prompt: thin weight", "danger"]]),
         B("Position matters too. A new order of the same words can change the answer.",
           mark=["toks"], win=W(it=True, bars="thin"), notes=[["r2", "a new order: a new answer", "sand"]]),
         B("Many people read the weights as what the model focused on. Most heads are hard to interpret, so the weights do not explain an answer.",
           mark=["toks"], notes=[["r3", "weights do not explain answers", "danger"]]),
         B("Keep prompts focused. Examples and clear labels give the right tokens strong keys to match.",
           mark=["toks"], notes=[["r4", "keep prompts focused", "ink"]]),
     ]},
    {"part": 4, "beat": "RECAP", "title": "It finds card, and Anna gets her answer",
     "base": {"show": ROW + ["tray"], "win": W(it=True, dim=True, bars="weight", hi=[0], tray=True)},
     "beats": [
         B("Back to Anna. The token it scored every earlier token, gave 47.6 percent of its weight to card, and took on its meaning.",
           "Back to Anna. The token it scored every earlier token, gave forty-seven point six percent of its weight to card, and took on its meaning.",
           mark=["toks"], move=[["mx", "mine", 300]], notes=[["r1", "it → card: 47.6%", "mint"]]),
         B("So the bot knows that the card expired, and it tells Anna to add her new card.",
           mark=["tray"], bubble=["bot", "Bot", "Your card expired. Add your new card to pay.", "good"]),
         B("In your code, open the longest prompt. Check where its most important rule sits.",
           mark=["toks"], notes=[["r2", "look for: a key rule in the middle", "ink"]]),
     ]},
]

STORY = {
    "slug": "w02d5-concept", "lesson": "w02d5", "kind": "concept",
    "title": "Attention (intuition only)",
    "claim": "Attention lets each token score every earlier token and blend in their meaning, and that work grows with the square of the prompt.",
    "plan": [l.strip("- ").replace("\n  ", " ") for l in __doc__.split("The plan:")[1].split("Real panels:")[0].strip().split("\n- ")],
    "panels": PANELS,
    "steps": STEPS,
}

if __name__ == "__main__":
    out = HERE / "w02d5.json"
    out.write_text(json.dumps(STORY, ensure_ascii=False, indent=1) + "\n")
    print("wrote", out, len(STEPS), "steps,", sum(len(s["beats"]) for s in STEPS), "beats")
