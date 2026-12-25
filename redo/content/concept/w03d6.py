#!/usr/bin/env python3
"""The concept video of w03d6, "Cost, latency, caching": writes redo/content/concept/w03d6.json (plan: redo/CONCEPT-VIDEOS.md).

The plan:
- The place: your support bot, live for a month. The same floor as the lesson diagram: the customer, your code, the
  model, the prompt cache, the policy, and the invoice. A kitchen on the same places for the story picture: a guest,
  Sam the cook, the base recipe and the prep bowls.
- The people: Sam, a cook (the story picture), and a customer of the support bot. You build the bot.
- The stake: the first invoice is four times the estimate. The model and the traffic are the same; the chats are longer.
- The steps of the idea: two meters, in and out; the price of a call; where the time goes; the prompt cache; the order of
  the prompt; the batch (the six parts of the lesson, in order).
- The first fix that fails: a max_tokens limit as a length control. The API cuts the reply in the middle, and the
  history still goes out again on each turn.
- The turn: a cache keeps the processed start of the prompt, so the stable parts go first and the question goes last;
  work that can wait goes to a batch at half the price.
- The return: the invoice has an answer. In your code, look at the first line of the system prompt: a value there that
  changes on each call stops every cache hit. How to do it: run w03/cache_demo.py on the local model, two times, then
  with the word time.

Real panels: each line is copied from the lesson text (content/w03d6.json, its figures in redo/site/figs/w03d6.js) or
from a lab run on the 32 GB test Mac with qwen3.5:4b (w03/count_tokens.py, w03/cost.py, w03/cache_demo.py,
w03/batch_demo.py). A line can be shortened (columns or lines left out: the seconds column of cache_demo.py, because the
test Mac was busy with other work), never typed new. Lab run on the test Mac, not in the lesson text: thinking on 217
output tokens; cache_demo.py input and not_cached counts (3932, 3928, 3935, 3931, 3933, 3929, 3953 to 3956) and
cache_read 4; the batch_demo.py order of return and its labels. The voice does not say them.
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
    "count": {"title": "w03/count_tokens.py", "kind": "output",
              "src": "lab run on the test Mac (the Hindi line left out); lesson part 1 try box",
              "lines": ["$ uv run python w03/count_tokens.py",
                        "    15 tokens     11 characters  Pay my bill",
                        "    32 tokens     47 characters  Please pay my card bill of $120.50 by the 20th.",
                        "   312 tokens   1200 characters  Pay my bill Pay my bill Pay my bill Pay my bill",
                        "  thinking off     2 output tokens  answer: 40",
                        "  thinking on    217 output tokens  answer: 40"]},
    "think": {"title": "Output tokens for the answer 40", "kind": "figure", "kindof": "chart", "fig": "think", "from": "lesson", "label": "Chart", "alone": True,
              "src": "lesson figure think (redo/site/figs/w03d6.js), part 1"},
    "prices": {"title": "Example prices, dollars for 1M tokens", "kind": "table", "label": "Side by side", "alone": True,
               "src": "lesson part 2, the list of example prices",
               "head": ["Model", "Input", "Output"],
               "rows": [["Claude Haiku 5.5", "$0.10", "$0.50"], ["Claude Sonnet 5.5", "$2", "$10"], ["Claude Opus 5.5", "$4", "$20"]]},
    "models": {"title": "One answer on three models", "kind": "figure", "kindof": "chart", "fig": "models", "from": "lesson", "label": "Chart", "alone": True,
               "src": "lesson figure models (redo/site/figs/w03d6.js), part 2"},
    "cost": {"title": "w03/cost.py", "kind": "output",
             "src": "lab run on the test Mac (math only); lesson part 2 try box",
             "lines": ["$ uv run python w03/cost.py",
                       "claude-haiku-5-5: $0.00045 per turn, about $450 per million turns",
                       "claude-sonnet-5-5: $0.00900 per turn, about $9,000 per million turns",
                       "claude-opus-5-5: $0.01800 per turn, about $18,000 per million turns",
                       "20-turn chat on Sonnet 5.5, cached=False: $0.340",
                       "20-turn chat on Sonnet 5.5, cached=True: $0.104"]},
    "tokentime": {"title": "Two calls to the local model", "kind": "figure", "kindof": "chart", "fig": "tokentime", "from": "lesson", "label": "Chart", "alone": True,
                  "src": "lesson figure tokentime (redo/site/figs/w03d6.js), part 3"},
    "controls": {"title": "Five controls for the wait", "kind": "table", "label": "Checklist", "alone": True,
                 "src": "lesson part 3, the list of controls of the Claude and OpenAI guides",
                 "head": ["Control", "Example"],
                 "rows": [["Ask for a shorter output", "A number of sentences, not words"],
                          ["Use a faster model for easy work", "Haiku 5.5 with low effort"],
                          ["Stream", "The user reads while the model writes"],
                          ["Make fewer requests", "Run independent calls in parallel"],
                          ["Ask if the step needs a model", "A regex or an SQL query"]]},
    "calls": {"title": "Five calls with the same start", "kind": "figure", "kindof": "chart", "fig": "calls", "from": "lesson", "label": "Chart", "alone": True,
              "src": "lesson figure calls (redo/site/figs/w03d6.js), part 4"},
    "cacherun": {"title": "w03/cache_demo.py", "kind": "output",
                 "src": "lab run on the test Mac, the first run (the seconds column left out); lesson part 4 try box",
                 "lines": ["$ uv run python w03/cache_demo.py",
                           "call 1:  input=3932  not_cached=3928  cache_write=0  cache_read=4",
                           "call 2:  input=3935  not_cached=3931  cache_write=0  cache_read=4",
                           "call 3:  input=3933  not_cached=21  cache_write=0  cache_read=3912",
                           "call 4:  input=3929  not_cached=17  cache_write=0  cache_read=3912",
                           "call 5:  input=3932  not_cached=20  cache_write=0  cache_read=3912"]},
    "cachetime": {"title": "w03/cache_demo.py time", "kind": "output",
                  "src": "lab run on the test Mac with the word time (the seconds column and calls 2 to 4 left out); lesson part 5 try box",
                  "lines": ["$ uv run python w03/cache_demo.py time",
                            "call 1:  input=3953  not_cached=3953  cache_write=0  cache_read=0",
                            "call 5:  input=3954  not_cached=3954  cache_write=0  cache_read=0"]},
    "cachecost": {"title": "A cache write, then reads", "kind": "figure", "kindof": "chart", "fig": "cachecost", "label": "Chart", "alone": True,
                  "src": "lesson part 4, the example: a policy of 5,000 tokens on Sonnet 5.5"},
    "prefix": {"title": "One prompt, from the top", "kind": "figure", "kindof": "anatomy", "fig": "prefix", "label": "Anatomy", "alone": True,
               "src": "lesson part 5, the design rules (tools, system, long documents first; history, then the question last)"},
    "first": {"title": "The same prompt, two first lines", "kind": "figure", "kindof": "compare", "fig": "first", "from": "lesson", "label": "Compare", "alone": True,
              "src": "lesson figure first (redo/site/figs/w03d6.js), part 5"},
    "batch": {"title": "A batch", "kind": "figure", "kindof": "flow", "fig": "batch", "label": "Flow", "alone": True,
              "src": "lesson part 6, the three steps of a batch"},
    "batchrun": {"title": "w03/batch_demo.py", "kind": "output",
                 "src": "lab run on the test Mac (four label lines left out); lesson part 6 try box",
                 "lines": ["$ uv run python w03/batch_demo.py",
                           "sent:     note-1 note-2 note-3 note-4 note-5 note-6",
                           "returned: note-5 note-2 note-6 note-4 note-3 note-1",
                           "note-1: Billing Error          Charged twice for my November bill.",
                           "note-5: Refund Issue           My refund did not arrive."]},
    "cachecode": {"title": "w03/cache_demo.py", "kind": "code",
                  "src": "labs/w03/cache_demo.py, the call in ask() (one indent level less; lines left out where the ... line is)",
                  "lines": ["resp = client.messages.create(",
                            "    ...",
                            "    system=[",
                            "        {\"type\": \"text\", \"text\": top},",
                            "        {\"type\": \"text\", \"text\": POLICY, \"cache_control\": {\"type\": \"ephemeral\"}},",
                            "    ],",
                            "    messages=[{\"role\": \"user\", \"content\": question}],  # the part that changes goes last",
                            "u = resp.usage"]},
    "chat20": {"title": "One chat of 20 turns", "kind": "figure", "kindof": "chart", "fig": "chat20", "label": "Chart", "alone": True,
               "src": "lesson worked example and part 2 try box (w03/cost.py: $0.340 and $0.104)"},
}

FLOOR = {"show": ["user", "app", "model"]}

STEPS = [
    # ---------------- part 1: you pay per token, in and out
    {"part": 0, "beat": "QUESTION", "title": "The first invoice is four times the estimate",
     "base": {"show": ["user", "app", "model", "bill"], "names": {"model": "The model"}, "lines": 6, "total": "4 x"},
     "beats": [
         B("Your support bot goes live. The first invoice is four times the estimate.",
           mark=["bill"], notes=[["r3", "the invoice: 4 x the estimate", "danger"]]),
         B("The model is the same, and the traffic is the same. The chats are longer.",
           mark=["user"], move=[["ua", "req", 0], ["am", "req", 1000]]),
         B("A chat looks small on the screen. But the bill counts tokens.",
           mark=["model"], notes=[["l1", "the bill counts tokens", "ink"]]),
         B("Your code sends the full history on each turn. So the count grows faster than the chat.",
           mark=["app"], move=[["am", "req", 0]], notes=[["l2", "each turn sends the history again", "sand"]]),
     ]},
    {"part": 0, "beat": "NAME", "title": "Two meters: tokens in and tokens out",
     "base": FLOOR,
     "beats": [
         B("A paid API has two prices, each for one million tokens.",
           mark=["model"], notes=[["top", "two meters: tokens in, tokens out", "ink"]]),
         B("Input tokens are all the tokens that you send: the system prompt, the history, the documents and the question.",
           mark=["app"], move=[["am", "req", 0]], notes=[["l1", "input: everything you send", "mint"]]),
         B("Output tokens are all the tokens that the model writes.",
           mark=["model"], move=[["am", "back", 0, "back"]], notes=[["r1", "output: everything it writes", "mint"]]),
         B("On the Claude 5.5 models, one output token costs 5 times an input token. The model reads the input together, and it writes the output one token at a time.",
           "On the Claude five point five models, one output token costs five times an input token. The model reads the input together, and it writes the output one token at a time.",
           mark=["model"], notes=[["r2", "output: 5 x the input price", "sand"]]),
     ]},
    {"part": 0, "beat": "SHOW", "title": "Read the counts after each call",
     "base": FLOOR,
     "beats": [
         B("Each response reports its counts. On Ollama and on Chat Completions, they are prompt_tokens and completion_tokens.",
           "Each response reports its counts. On Ollama and on Chat Completions, they are prompt tokens and completion tokens.",
           panel="count"),
         B("On the test Mac, Pay my bill was 15 input tokens. Three were the text, and 12 were the wrapper around a message.",
           "On the test Mac, Pay my bill was fifteen input tokens. Three were the text, and twelve were the wrapper around a message.",
           panel="count"),
         B("The local model costs no money for a token. It costs time on your Mac, and the counts are the same kind of counts.",
           panel="count"),
     ]},
    {"part": 0, "beat": "PAIN", "title": "Thinking is output that you do not see",
     "base": FLOOR,
     "beats": [
         B("Two costs hide on the output side. Thinking counts as output, and you do not see it.",
           panel="think"),
         B("The answer 40 was 2 output tokens with thinking off. With thinking on, one run used 234, and 232 of them were hidden.",
           "The answer forty was two output tokens with thinking off. With thinking on, one run used two hundred thirty-four, and two hundred thirty-two of them were hidden.",
           panel="think"),
         B("Your count differs in each run. In this run of the lab, thinking used some hundreds of output tokens for the same answer.",
           panel="count"),
         B("Tokenizers differ too. The tokenizer of Claude 4.7 and later makes about 30% more tokens for the same text.",
           "Tokenizers differ too. The tokenizer of Claude four point seven and later makes about thirty percent more tokens for the same text.",
           panel="think"),
     ]},
    # ---------------- part 2: cost math
    {"part": 1, "beat": "NAME + SHOW", "title": "Price a call by hand",
     "base": FLOOR,
     "beats": [
         B("Multiply the two counts by the two prices. That is the full formula.",
           panel="prices"),
         B("These are example prices from the pricing pages, in dollars for one million tokens. Prices change.",
           panel="prices", row=[0, 1, 2]),
         B("Take one answer with 2,000 input tokens and 500 output tokens. On Sonnet 5.5, that is $0.004 plus $0.005, or $0.009 in all.",
           "Take one answer with two thousand input tokens and five hundred output tokens. On Sonnet five point five, that is zero point four cents plus zero point five cents, or zero point nine cents in all.",
           panel="prices", row=1),
         B("On Haiku 5.5, the same answer costs $0.00045. For one million answers in a month, that is $9,000 or $450.",
           "On Haiku five point five, the same answer costs zero point zero four five cents. For one million answers in a month, that is nine thousand dollars or four hundred fifty dollars.",
           panel="prices", row=0),
     ]},
    {"part": 1, "beat": "SHOW + MORAL", "title": "The model changes the bill 20 times",
     "base": FLOOR,
     "beats": [
         B("The chart shows the three Claude models. The model changes this bill 20 times from Haiku 5.5 to Sonnet 5.5.",
           "The chart shows the three Claude models. The model changes this bill twenty times from Haiku five point five to Sonnet five point five.",
           panel="models"),
         B("So the first question for each request is this: can a small model do it?",
           panel="models"),
         B("The lab prints the same numbers. It is math only, with no model call.",
           panel="cost"),
         B("It also prices a chat of 20 turns: $0.340 with no cache, and $0.104 with the cache.",
           "It also prices a chat of twenty turns: thirty-four cents with no cache, and ten point four cents with the cache.",
           panel="cost"),
     ]},
    # ---------------- part 3: where the time goes
    {"part": 2, "beat": "PAIN", "title": "The output sets the wait",
     "base": {"show": ["user", "app", "model", "watch"], "watch": by(.2, .45, .85, .85, .85)},
     "beats": [
         B("The price is one cost. The second cost is the time that a person waits.",
           mark=["watch"], move=[["ua", "req", 0]]),
         B("The model reads your input first. That sets the time to first token, the wait before the reply starts.",
           mark=["model"], move=[["am", "req", 0]], notes=[["l1", "read the input: time to first token", "sand"]]),
         B("Then it writes the output tokens, one after the other.",
           mark=["model"], move=[["am", "back", 0, "back"], ["am", "back", 400, "back"], ["am", "back", 800, "back"]], notes=[["r1", "write the output: one token at a time", "sand"]]),
         B("On the test Mac, 249 output tokens took 3.5 seconds. Then 3,996 input tokens took 4.6 seconds.",
           "On the test Mac, two hundred forty-nine output tokens took three point five seconds. Then three thousand nine hundred ninety-six input tokens took four point six seconds.",
           panel="tokentime"),
         B("So one output token took the time of about 12 input tokens. Cut the output first.",
           "So one output token took the time of about twelve input tokens. Cut the output first.",
           panel="tokentime"),
     ]},
    {"part": 2, "beat": "MORAL", "title": "Five controls for the wait",
     "base": FLOOR,
     "beats": [
         B("The guides of Claude and OpenAI give the same list. First, ask for a shorter output, as a number of sentences.",
           panel="controls", row=0),
         B("Use a faster model for easy work. Then stream the reply, so that the user reads while the model writes.",
           panel="controls", row=[1, 2]),
         B("Make fewer requests, and run independent calls in parallel. Also ask if the step needs a model at all.",
           panel="controls", row=[3, 4]),
         B("max_tokens is not a length control. The API cuts the reply at the limit, so set the length in the prompt.",
           "Max tokens is not a length control. The API cuts the reply at the limit, so set the length in the prompt.",
           panel="controls"),
     ]},
    # ---------------- part 4: prompt caching
    {"part": 3, "beat": "FAMILIAR", "title": "A cook keeps the prep ready",
     "base": {"show": ["guest", "cook", "recipe", "bowls"], "bowls": by("empty", "full", "full", "spoiled", "full"), "cookwork": by(True, True, False, True, False)},
     "beats": [
         B("Now picture a kitchen in the evening. The first dish of the evening is slow.",
           mark=["cook"], move=[["ua", "req", 0]]),
         B("Sam, the cook, cuts the onions and makes the stock. That work goes into prep bowls.",
           mark=["bowls"], move=[["cb", "write", 0]]),
         B("Each dish after that takes from the prepared bowls, so it comes out fast.",
           mark=["bowls"], move=[["cb", "back", 0, "back"], ["ua", "back", 1000, "back"]], notes=[["r3", "the next dishes: fast", "mint"]]),
         B("But a change to the base recipe makes the prepared bowls useless.",
           mark=["recipe"], move=[["pa", "write", 0]], notes=[["l3", "a new recipe: the bowls are useless", "danger"]]),
         B("The picture breaks on time. A cache entry expires after minutes, unless a call reads it.",
           mark=["bowls"], notes=[["r4", "a cache entry: some minutes", "sand"]]),
     ]},
    {"part": 3, "beat": "NAME", "title": "In the code, the prep is a prompt cache",
     "base": {"show": ["user", "app", "model", "cache", "policy"], "names": {"policy": "Policy, about 3,900 tokens", "model": "Local model"}},
     "beats": [
         B("A model does real work on each input token before it writes. It computes the numbers that later tokens look back at.",
           mark=["model"], move=[["am", "req", 0]]),
         B("Many calls start with the same long text, such as a policy. A prompt cache keeps the processed start for some minutes.",
           mark=["cache"], move=[["mc", "write", 0]], notes=[["r3", "the cache: the processed start", "mint"]]),
         B("Only the prompt is in the cache. The model writes a new answer each time, at the full output price.",
           mark=["model"], notes=[["r4", "the answer: the full output price", "sand"]]),
         B("Ollama does this on your Mac, with no setting. The lab sends five calls with the same policy.",
           mark=["policy"], move=[["pa", "write", 0], ["am", "req", 1000]], notes=[["l1", "5 calls, the same policy first", "ink"]]),
     ]},
    {"part": 3, "beat": "SHOW", "title": "From call 3, the server read the cache",
     "base": FLOOR,
     "beats": [
         B("Calls 1 and 2 computed the full prompt. Each took 4.5 to 4.9 seconds.",
           "Calls one and two computed the full prompt. Each took four point five to four point nine seconds.",
           panel="calls"),
         B("Calls 3, 4 and 5 computed about 20 tokens. Each took less than 1 second.",
           "Calls three, four and five computed about twenty tokens. Each took less than one second.",
           panel="calls"),
         B("This is a run of the same lab. Read not_cached and cache_read on each line.",
           "This is a run of the same lab. Read not cached and cache read on each line.",
           panel="cacherun"),
         B("From call 3, cache_read is 3,912. Ollama reports the cached part as cache_read_input_tokens.",
           "From call three, cache read is three thousand nine hundred twelve. Ollama reports the cached part as cache read input tokens.",
           panel="cacherun"),
     ]},
    {"part": 3, "beat": "SHOW", "title": "On a paid API, a read costs less",
     "base": FLOOR,
     "beats": [
         B("A paid API gives the same effect, and a lower price. On Sonnet 5.5, a policy of 5,000 tokens costs $0.01 to send.",
           "A paid API gives the same effect, and a lower price. On Sonnet five point five, a policy of five thousand tokens costs one cent to send.",
           panel="cachecost"),
         B("On Claude, a cache write costs 1.25 times the input price, one time. Here, that is $0.0125.",
           "On Claude, a cache write costs one point two five times the input price, one time. Here, that is one point two five cents.",
           panel="cachecost"),
         B("Each read costs a small part of the input price. Here, that is $0.0005.",
           "Each read costs a small part of the input price. Here, that is zero point zero five cents.",
           panel="cachecost"),
         B("The cache lives 5 minutes, and each read starts them again. On the 5.5 models, a prompt below 512 tokens gets no cache.",
           "The cache lives five minutes, and each read starts them again. On the five point five models, a prompt below five hundred twelve tokens gets no cache.",
           panel="cachecost"),
     ]},
    # ---------------- part 5: order your prompt for the cache
    {"part": 4, "beat": "MORAL", "title": "Stable parts first, the question last",
     "base": FLOOR,
     "beats": [
         B("A cache matches only an exact start of the prompt. So put the parts that do not change first.",
           panel="prefix"),
         B("Put the parts that change last: the history, then the new question.",
           panel="prefix"),
         B("One changed character near the top makes all the text after it a miss. A time in the first line does that.",
           panel="first"),
         B("With the same first line, a call took about 0.5 seconds. With a time in the first line, each call took about 5 seconds.",
           "With the same first line, a call took about half a second. With a time in the first line, each call took about five seconds.",
           panel="first"),
         B("Watch cache_read_input_tokens in the usage. If it stays at zero, your prefix changes, or it is too short.",
           "Watch cache read input tokens in the usage. If it stays at zero, your prefix changes, or it is too short.",
           panel="prefix"),
     ]},
    # ---------------- part 6: batch for work that can wait
    {"part": 5, "beat": "TURN", "title": "Batch the night work at half the price",
     "base": FLOOR,
     "beats": [
         B("Some work has no person who waits, such as labels for the dispute notes of the day. Submit it as one job, with a custom_id on each request.",
           "Some work has no person who waits, such as labels for the dispute notes of the day. Submit it as one job, with a custom I D on each request.",
           panel="batch"),
         B("The provider runs the job in 24 hours or less, at 50% of the normal price.",
           "The provider runs the job in twenty-four hours or less, at fifty percent of the normal price.",
           panel="batch"),
         B("Then match each result to its request by custom_id, because the results can come back in any order.",
           "Then match each result to its request by custom I D, because the results can come back in any order.",
           panel="batch"),
         B("Ollama has no batch API. So the lab sends six requests with six workers, and the results come back in a different order.",
           panel="batchrun"),
         B("Each label still finds its note, because the script matches by custom_id.",
           "Each label still finds its note, because the script matches by custom I D.",
           panel="batchrun"),
     ]},
    # ---------------- how to do it on your Mac
    {"part": 5, "beat": "HOW", "title": "How to do it on your Mac",
     "base": FLOOR,
     "beats": [
         B("Run the cache lab on your Mac, with the local model. These lines of the lab build the prompt.",
           panel="cachecode"),
         B("The policy goes in a system block with a cache mark. The question goes last, because it changes.",
           panel="cachecode"),
         B("Run the script, and read cache_read on each of the five lines. Then run it again at once.",
           "Run the script, and read cache read on each of the five lines. Then run it again at once.",
           panel="cacherun"),
         B("Last, run it with the word time at the end. The time goes into the first line, and no call reads the cache.",
           panel="cachetime"),
     ]},
    {"part": 5, "beat": "RETURN", "title": "The invoice has an answer",
     "base": {"show": ["user", "app", "model", "cache", "bill"], "names": {"model": "The model"}, "lines": 3, "total": "$0.104"},
     "beats": [
         B("Back to the invoice. Now you can price a call from its counts.",
           mark=["bill"]),
         B("A shorter output cuts the wait. A cache cuts the repeated input, and a batch cuts the night work to half.",
           mark=["cache"], move=[["am", "req", 0], ["mc", "back", 1000, "back"]]),
         B("With the cache, the chat of 20 turns costs $0.104, not $0.340.",
           "With the cache, the chat of twenty turns costs ten point four cents, not thirty-four cents.",
           panel="chat20"),
         B("In your own code, look at the first line of the system prompt. If a value there changes on each call, your cache does not hit.",
           mark=["app"], notes=[["l1", "look at the first line of the prompt", "ink"]]),
     ]},
]

STORY = {
    "slug": "w03d6-concept", "lesson": "w03d6", "kind": "concept",
    "title": "Cost, latency, caching",
    "claim": "You pay for every token in and out. Cut the output for speed, keep the prompt start stable for the cache, and batch what can wait.",
    "plan": [l.strip("- ").replace("\n  ", " ") for l in __doc__.split("The plan:")[1].split("Real panels:")[0].strip().split("\n- ")],
    "panels": PANELS,
    "steps": STEPS,
}

if __name__ == "__main__":
    out = HERE / "w03d6.json"
    out.write_text(json.dumps(STORY, ensure_ascii=False, indent=1) + "\n")
    print("wrote", out, len(STEPS), "steps,", sum(len(s["beats"]) for s in STEPS), "beats")
