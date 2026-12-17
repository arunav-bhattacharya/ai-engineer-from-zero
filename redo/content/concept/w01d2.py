#!/usr/bin/env python3
"""The concept video of w01d2, "How an LLM writes text": writes redo/content/concept/w01d2.json (plan: redo/CONCEPT-VIDEOS.md).

The plan:
- The place: the support bot of PayRiver, a made-up bill-pay app, on a Monday morning. The same floor as the lesson
  stage: the customer, your app, the LLM; an odds chart next to the LLM for the scores of the next token; a hosted
  server for the batches; training text and an hourglass for the weights; the fee policy for the fix.
- The people: Mia, a customer who asks about her bill and the late fee. You build the bot.
- The stake: three surprises by lunch. The reply arrives word by word, one question gets two answers, and the bot quotes
  a late fee that PayRiver never charges.
- The steps of the idea: tokens and token IDs; the loop that scores every token, picks one and runs again; the stop;
  the random pick and the temperature; temperature 0 on a busy server; the frozen weights, the base model and the
  assistant; the context window and hallucination (the four parts of the lesson, in order).
- The first fix that fails: set the temperature to 0 for one steady answer. On a hosted model, 1,000 runs still gave 80
  different replies.
- The turn: the model rebuilds likely text from blurry weights. Put the fact in the prompt, and test for meaning, never
  for an exact string.
- The cost or the limit: each token is one more pass, so a long reply takes longer and costs more; the weights stop at a
  cutoff date and do not learn from a chat.
- The return: Monday again, and each surprise has its cause. In your code, find one prompt that asks for a fact, and
  check that the prompt holds that fact.

Real panels: each line is copied from the lesson text (content/w01d2.json) or from a lab run on the 32 GB test Mac
(labs/w01/toy_writer.py, labs/w02/first_logprobs.py with the local model qwen3.5:4b). A line can be shortened, never
typed new.
"""
import json
from pathlib import Path

HERE = Path(__file__).resolve().parent

LLM = "LLM"
TOKS = ['"Your"', '" late"', '" fee"', '" is"', '" $"', '"25"']
IDS = ["7120", "3389", "11307", "374", "400", "914"]
DUE = ['"Your"', '" bill"', '" is"', '" due"']
# the odds chart: [label, p, printed]
ODDS = [[" on", .5, "50%"], [" tomorrow", .3, "30%"], [" soon", .2, ""], [" banana", .02, "0.01%"]]
BASE60 = [[" on", .6, "60%"], [" tomorrow", .3, "30%"]]
LOW = [[" on", .95, "95%"], [" tomorrow", .05, "5%"]]
HIGH = [[" on", .45, "45%"], [" tomorrow", .35, "35%"]]
PAY = [[" received", .55, "0.55"], [" declined", .25, "0.25"], [" late", .15, "0.15"], [" banana", .02, "0.0001"]]


def odds(bars, pick=None):
    o = {"bars": bars}
    if pick is not None: o["pick"] = pick
    return o


def B(say, voice=None, **kw):
    b = {"say": say}
    if voice: b["voice"] = voice
    b.update(kw)
    return b


PANELS = {
    "tokens": {"title": "A made-up split", "kind": "output",
               "src": "lesson part 1 (the two lines of the list under 'Your late fee is $25')",
               "lines": ['Tokens: "Your", " late", " fee", " is", " $", "25".',
                         "Token IDs: 7120, 3389, 11307, 374, 400, 914."]},
    "worked": {"title": "Write a short reply by hand", "kind": "output",
               "src": "lesson worked example, steps 1 and 3 (made-up chances)",
               "lines": ['" received"   0.55', '" declined"   0.25', '" late"       0.15', '" banana"     0.0001',
                         "", "Your payment was received"]},
    "toy": {"title": "w01/toy_writer.py", "kind": "output",
            "src": "labs/w01/toy_writer.py, run on the test Mac (TEMPERATURE 1.0, MAX_TOKENS 8, RUNS 5); lesson code and task",
            "lines": ["$ uv run python w01/toy_writer.py",
                      "run 1: 'Your bill is paid.'               stopped by end token",
                      "run 2: 'Your bill was paid.'              stopped by end token",
                      "run 3: 'Your bill is paid.'               stopped by end token",
                      "run 4: 'Your bill is due tomorrow.'       stopped by end token",
                      "run 5: 'Your bill was paid.'              stopped by end token"]},
    "logprobs": {"title": "w02/first_logprobs.py · qwen3.5:4b", "kind": "output",
                 "src": "labs/w02/first_logprobs.py, run on the test Mac with the local model (temperature 0; the last line left out)",
                 "lines": ["$ uv run python w02/first_logprobs.py",
                           "'Due'           17.0%   runners-up: 'Due' 17%, 'due' 7%, 'Now' 5%",
                           "' by'           46.9%   runners-up: ' by' 47%, ' on' 10%, ' and' 6%",
                           "' the'          33.0%   runners-up: ' the' 33%, ' next' 26%, ' end' 11%",
                           "'1'             65.0%   runners-up: '1' 65%, '2' 24%, '5' 7%",
                           "'5'             46.6%   runners-up: '5' 47%, 'st' 41%, '0' 9%",
                           "'th'            99.8%   runners-up: 'th' 100%, '<|im_end|>' 0%, ' th' 0%"]},
    "pick": {"title": "w01/toy_writer.py", "kind": "code",
             "src": "labs/w01/toy_writer.py, the function pick() (lesson code box)",
             "lines": ["def pick(chances):",
                       "    if TEMPERATURE == 0:",
                       "        return max(chances, key=chances.get)  # always the top token",
                       "    # Raise each chance to the power 1/T. T below 1 widens the gaps, above 1 shrinks them.",
                       "    weights = [p ** (1 / TEMPERATURE) for p in chances.values()]",
                       "    return random.choices(list(chances), weights=weights)[0]"]},
}

HUB = ["cust", "app", "llm"]

STEPS = [
    # ---------------- part 1: the model never sees a word
    {"part": 0, "beat": "QUESTION", "title": "Three surprises before lunch",
     "base": {"show": HUB, "llm": LLM, "parts": []},
     "beats": [
         B("It is Monday morning. You connect a model to the support bot of PayRiver, a bill-pay app.",
           mark=["app"], move=[["al", "req", 300]]),
         B("Mia asks when her bill is due. The reply arrives word by word, as if somebody types it.",
           mark=["cust"], bubble=["cust", "Mia", "When is my bill due?"], move=[["ca", "msg", 0], ["al", "req", 1000]]),
         B("She asks again, and she gets a different answer.",
           mark=["cust"], bubble=["bot", "Bot", "Your bill is due on the 15th."], move=[["al", "back", 0, "back"], ["ca", "back", 1000, "back"]]),
         B("Then the bot quotes a late fee. PayRiver never charges that fee.",
           mark=["llm"], bubble=["bot", "Bot", "The late fee is $15.", "bad"]),
         B("Three surprises, and one simple machine behind all of them. Let us open the model.",
           mark=["llm"], notes=[["r1", "word by word · two answers · a made-up fee", "ink"]]),
     ]},
    {"part": 0, "beat": "FAMILIAR + NAME", "title": "The model reads numbers, never words",
     "base": {"show": HUB, "llm": LLM, "parts": []},
     "beats": [
         B("Your app sends one line of text to the model: Your late fee is $25.",
           "Your app sends one line of text to the model: your late fee is twenty-five dollars.",
           mark=["app"], notes=[["a", "Your late fee is $25", "plain"]], move=[["al", "req", 300]]),
         B("An LLM, a large language model, is a big math function. Math works on numbers, never on letters.",
           mark=["llm"], notes=[["r1", "LLM: a big math function", "ink"]]),
         B("So a tokenizer first cuts the text into tokens. A token is a short word or a part of a long word.",
           mark=["app"], parts=[TOKS], notes=[["t0", "tokenizer: text → tokens", "ink"]]),
         B("Then each token becomes a number, its token ID. The model sees only these numbers.",
           "Then each token becomes a number, its token I D. The model sees only these numbers.",
           mark=["llm"], parts=[TOKS, IDS], move=[["al", "msg", 200]]),
         B("Look at the second token. The space belongs to the token of the next word.",
           mark=["app"], parts=[TOKS, IDS], notes=[["r2", 'the space goes with " late"', "mint"]]),
     ]},
    {"part": 0, "beat": "SHOW", "title": "Providers count your bill in tokens",
     "base": {"show": HUB, "llm": LLM, "parts": [TOKS, IDS]},
     "beats": [
         B("This split is made up for the lesson. Here are the tokens and the token IDs, as text.",
           "This split is made up for the lesson. Here are the tokens and the token I Ds, as text.",
           mark=["app"], panel="tokens"),
         B("A common word, such as payment, is often one token. A rare word can split into several tokens.",
           mark=["app"], notes=[["l1", "common word: one token", "mint"], ["l2", "rare word: several tokens", "sand"]]),
         B("In English, one token is about 4 characters. So 100 tokens is about 75 words.",
           "In English, one token is about four characters. So one hundred tokens is about seventy-five words.",
           mark=["llm"], notes=[["r1", "100 tokens ≈ 75 words", "mint"]]),
         B("Other languages often need more tokens for the same meaning. Providers count your bill and your limits in tokens.",
           mark=["app"], notes=[["r2", "bill and limits: counted in tokens", "ink"]]),
         B("Tokens also explain an odd failure. The model sees chunks, so it can lose count of the letters in strawberry.",
           mark=["llm"], notes=[["l1", "exact counts: ask for code", "sand"]]),
     ]},
    # ---------------- part 2: one token at a time, in a loop
    {"part": 1, "beat": "FAMILIAR", "title": "The model scores every possible next token",
     "base": {"show": HUB + ["odds"], "llm": LLM, "parts": [DUE], "win": odds([])},
     "beats": [
         B("Back to Monday, and to the reply for Mia. Say the text so far is: Your bill is due.",
           mark=["llm"], notes=[["t0", "the text so far", "ink"]], move=[["al", "req", 300]]),
         B("The model reads all of it. Then it gives a chance to every token in its vocabulary.",
           mark=["llm"]),
         B("The vocabulary is the fixed list of all tokens of the tokenizer. GPT-4 has about 100,000 of them.",
           "The vocabulary is the fixed list of all tokens of the tokenizer. G P T four has about one hundred thousand of them.",
           mark=["llm"], notes=[["r1", "scores for all 100,000 tokens", "violet"]]),
         B("The token on gets a high chance, and a few others get good chances too. The token banana gets a tiny one.",
           mark=["odds"], win=odds(ODDS), notes=[["r2", "made-up chances", "sand"]]),
         B("In the training text, due often came before on, and almost never before banana.",
           mark=["odds"], win=odds(ODDS)),
     ]},
    {"part": 1, "beat": "NAME", "title": "One pick, one new token, one more pass",
     "base": {"show": HUB + ["odds"], "llm": LLM, "parts": [DUE], "win": odds(ODDS)},
     "beats": [
         B("Now one token is picked, for example on. It goes on the end of the text.",
           mark=["odds"], win=odds(ODDS, 0), parts=[DUE + ['+" on"']]),
         B("Then the model runs again, and it reads all five tokens from the start.",
           mark=["llm"], win=odds(ODDS, 0), parts=[DUE + ['" on"']], move=[["al", "req", 200]]),
         B("That is next-token prediction. The model gives a chance to every possible next token, based on the text so far.",
           mark=["llm"], win=odds(ODDS, 0), parts=[DUE + ['" on"']], notes=[["r1", "next-token prediction", "ink"]]),
         B("Your phone keyboard suggests the next word in the same way. An LLM does it hundreds of times in a row.",
           mark=["app"], win=odds(ODDS, 0), parts=[DUE + ['" on"']], notes=[["r2", "a phone keyboard, many times", "sand"]]),
     ]},
    {"part": 1, "beat": "PAIN", "title": "The word-by-word reply is the loop itself",
     "base": {"show": HUB, "llm": LLM, "parts": [DUE + ['" on"', '" Friday"', '"."']]},
     "beats": [
         B("So the word-by-word display is no trick of the screen. Each pass adds one token, and the app shows it.",
           mark=["cust"], move=[["al", "back", 0, "back"], ["ca", "back", 900, "back"]], notes=[["t0", "the reply, one token per pass", "ink"]]),
         B("Six tokens out means six passes through the model.",
           mark=["llm"], notes=[["l1", "6 tokens out = 6 passes", "violet"]]),
         B("So a long reply takes longer, and it costs more. Each new token is one more pass.",
           mark=["llm"], notes=[["r1", "a long reply: more time, more cost", "danger"]]),
         B("The loop stops when the model picks a special end token.",
           mark=["llm"], bubble=["bot", "Bot", "Your bill is due on Friday."], notes=[["l2", "stop: end token", "mint"]]),
         B("It also stops at max_tokens, a cap that you set on the number of tokens in the reply.",
           "It also stops at max tokens, a cap that you set on the number of tokens in the reply.",
           mark=["app"], notes=[["r2", "or stop: the max_tokens cap", "sand"]]),
     ]},
    {"part": 1, "beat": "SHOW", "title": "A toy writer shows the loop in code",
     "base": {"show": HUB, "llm": LLM, "parts": [DUE + ['" on"', '" Friday"', '"."']]},
     "beats": [
         B("In the worked example, the text is: Your payment was. Here are the top scores, as made-up chances.",
           mark=["llm"], panel="worked"),
         B("The app picks received, adds it, and scores again. Each pick was a full pass.",
           mark=["llm"], panel="worked"),
         B("If you set max_tokens to 1, the loop stops after received. The API reports a finish reason of length.",
           "If you set max tokens to one, the loop stops after received. The A P I reports a finish reason of length.",
           mark=["app"], notes=[["l1", 'finish_reason: "length"', "danger"]]),
         B("The lab has a toy model with a tiny table of chances. It writes five replies, one token at a time.",
           mark=["app"], panel="toy"),
         B("Each run stopped at the end token. With a small cap, some runs stop in the middle.",
           mark=["app"], panel="toy"),
     ]},
    {"part": 1, "beat": "SHOW", "title": "The local model shows its real chances",
     "base": {"show": HUB, "llm": "Local model (Ollama)", "parts": []},
     "beats": [
         B("A real model shows its chances too. You ask the local model to complete: Your credit card payment is.",
           mark=["llm"], move=[["al", "req", 300]], notes=[["l1", "logprobs: the chance of each token", "ink"]]),
         B("For each token, the lab prints how sure the model was, and the runners-up.",
           mark=["llm"], panel="logprobs"),
         B("The first token, Due, got less than one chance in five. The model had a real choice there.",
           mark=["llm"], panel="logprobs"),
         B("Near the end, only th was close to 100 percent. Your tokens and numbers can be different.",
           "Near the end, only the token t h was close to one hundred percent. Your tokens and numbers can be different.",
           mark=["llm"], panel="logprobs"),
     ]},
    # ---------------- part 3: same prompt, different answers
    {"part": 2, "beat": "BREAK", "title": "Same scores, but a random pick",
     "base": {"show": HUB + ["odds"], "llm": LLM, "parts": [DUE], "win": odds(BASE60)},
     "beats": [
         B("Now the second surprise. Mia asks the same question two times, and she gets two answers.",
           mark=["cust"], bubble=["cust", "Mia", "When is my bill due?"], move=[["ca", "req", 0], ["al", "req", 1000]]),
         B("The model itself is fixed math. The same tokens give the same scores, every time.",
           mark=["llm"], notes=[["r1", "same tokens, same scores", "violet"]]),
         B("The randomness comes in the pick. Apps pick at random, weighted by the chances, because it sounds more natural.",
           mark=["odds"], win=odds(BASE60, 0), notes=[["r2", "a weighted random pick", "mint"]]),
         B("The first run picks on, and says Friday. The second run picks the other token.",
           mark=["odds"], win=odds(BASE60, 1), bubble=["bot", "run 2", "Your bill is due soon."], move=[["al", "back", 0, "back"]]),
     ]},
    {"part": 2, "beat": "NAME + SHOW", "title": "Temperature sets how random the pick is",
     "base": {"show": HUB + ["odds"], "llm": LLM, "parts": [DUE], "win": odds(BASE60)},
     "beats": [
         B("Temperature is the setting that controls how random the pick is. Say the top token has 60 percent, and the next has 30.",
           "Temperature is the setting that controls how random the pick is. Say the top token has sixty percent, and the next has thirty.",
           mark=["odds"], notes=[["l1", "temperature: how random", "ink"]]),
         B("At a low temperature, they become about 95 and 5 percent. The wording stays steady.",
           "At a low temperature, they become about ninety-five and five percent. The wording stays steady.",
           mark=["odds"], win=odds(LOW), notes=[["r1", "low temperature: 95% · 5%", "mint"]]),
         B("At a high temperature, they become about 45 and 35 percent. The wording varies more.",
           "At a high temperature, they become about forty-five and thirty-five percent. The wording varies more.",
           mark=["odds"], win=odds(HIGH), notes=[["r2", "high temperature: 45% · 35%", "sand"]]),
         B("Use a low temperature for labels and extraction, and a higher one for ideas.",
           mark=["app"], win=odds(HIGH), notes=[["l2", "labels: low · ideas: higher", "mint"]]),
         B("In the toy writer, the pick raises each chance to the power one over the temperature.",
           mark=["app"], panel="pick"),
     ]},
    {"part": 2, "beat": "OBVIOUS FIX", "title": "One early pick steers the whole reply",
     "base": {"show": HUB + ["odds"], "llm": LLM, "parts": [['"Your"', '" payment"', '" was"']], "win": odds(PAY)},
     "beats": [
         B("One early pick steers the rest. Look at the text: Your payment was.",
           mark=["odds"]),
         B("Run it again, and the first pick can be declined. Every later token now follows that word.",
           mark=["odds"], win=odds(PAY, 1), parts=[['"Your"', '" payment"', '" was"', '+" declined"']]),
         B("So you try the obvious fix. You set the temperature to 0, so the pick always takes the top token.",
           "So you try the obvious fix. You set the temperature to zero, so the pick always takes the top token.",
           mark=["app"], win=odds(PAY, 0), notes=[["r1", "temperature 0: always the top token", "violet"]]),
         B("Make a guess. How many different replies come back from 1,000 runs at temperature 0?",
           "Make a guess. How many different replies come back from one thousand runs at temperature zero?",
           mark=["llm"], win=odds(PAY, 0)),
     ]},
    {"part": 2, "beat": "BREAK + MORAL", "title": "Temperature 0 still varies on a busy server",
     "base": {"show": HUB + ["srv"], "llm": LLM, "parts": []},
     "beats": [
         B("In a test by Thinking Machines, a large open model ran 1,000 times at temperature 0. It gave 80 different replies.",
           "In a test by Thinking Machines, a large open model ran one thousand times at temperature zero. It gave eighty different replies.",
           mark=["srv"], notes=[["l1", "1,000 runs at temperature 0 → 80 replies", "danger"]]),
         B("Why? A hosted server groups the requests of many users into one batch.",
           mark=["srv"], notes=[["r1", "one batch: many users", "sand"]],
           move=[["ls", "req", 0], ["ls", "msg", 350], ["ls", "write", 700]]),
         B("The batch size shifts the math very slightly. When two tokens are almost tied, that shift can flip the pick.",
           mark=["srv", "llm"], notes=[["r2", "a near tie can flip", "danger"]], move=[["ls", "back", 0, "back"]]),
         B("So temperature 0 is no promise. Never test a model for an exact string.",
           "So temperature zero is no promise. Never test a model for an exact string.",
           mark=["app"], notes=[["l2", "never test for an exact string", "ink"]]),
     ]},
    # ---------------- part 4: the knowledge is frozen in the weights
    {"part": 3, "beat": "BREAK", "title": "A confident fee with nothing behind it",
     "base": {"show": HUB, "llm": "LLM (weights)", "parts": []},
     "beats": [
         B("Now the third surprise. Mia asks: What is the late fee at PayRiver?",
           mark=["cust"], bubble=["cust", "Mia", "What is the late fee at PayRiver?"], move=[["ca", "req", 0], ["al", "req", 1000]]),
         B("The bot answers at once, with a number. PayRiver never published that number.",
           mark=["llm"], bubble=["bot", "Bot", "The late fee is $15.", "bad"], move=[["al", "back", 0, "back"]]),
         B("At answer time, the model looks nothing up. The one exception is the prompt, the text that you send.",
           mark=["llm"], notes=[["r1", "no lookup: only the prompt", "mint"]]),
         B("So where did the number come from? It came from the weights.",
           mark=["llm"], notes=[["r2", "the weights: billions of numbers", "ink"]]),
     ]},
    {"part": 3, "beat": "NAME", "title": "Training sets the weights, then they freeze",
     "base": {"show": ["app", "llm", "globe", "hour"], "llm": "LLM (weights)", "parts": []},
     "beats": [
         B("The weights are billions of numbers inside the model. Training sets them.",
           mark=["hour"], move=[["gh", "write", 0], ["hl", "write", 1100]]),
         B("In pre-training, the model guesses the next token, checks the real one, and moves its weights a tiny bit.",
           mark=["globe"], notes=[["l1", "guess, check, nudge", "mint"]]),
         B("It does this over trillions of tokens. To guess what follows: The capital of France is, it helps to store Paris.",
           mark=["hour"], notes=[["l2", "facts: a side effect of good guesses", "sand"]]),
         B("Andrej Karpathy calls the result a lossy zip file of the internet. The model keeps a blurry impression.",
           mark=["llm"], notes=[["r1", "a lossy zip file", "ink"]]),
         B("The training data stops at the knowledge cutoff. And the weights do not change while you chat.",
           mark=["llm"], notes=[["r2", "frozen: no learning from a chat", "danger"]]),
     ]},
    {"part": 3, "beat": "MAP", "title": "A base model predicts, post-training makes an assistant",
     "base": {"show": ["app", "llm", "globe", "hour"], "llm": "Base model", "parts": []},
     "beats": [
         B("The result of pre-training is a base model, a text predictor.",
           mark=["llm"], notes=[["l1", "pre-training → base model", "ink"]]),
         B("Ask a base model: What is a late fee? It can continue with more questions, as a web page does.",
           mark=["llm"], bubble=["bot", "Base model", "What is a grace period? What is a minimum payment?"]),
         B("Post-training is shorter. People write good answers, and they pick the better of two answers.",
           mark=["hour"], llm="Assistant", notes=[["l2", "post-training → assistant", "mint"]]),
         B("The model trains on both, and the text predictor becomes an assistant.",
           mark=["llm"], llm="Assistant"),
     ]},
    {"part": 3, "beat": "TURN", "title": "Put the fact in the prompt",
     "base": {"show": HUB + ["docs"], "llm": LLM, "parts": []},
     "beats": [
         B("Each call sees only its context window: the text sent in that one call, plus the reply so far.",
           mark=["app"], notes=[["l1", "context window: the text of one call", "ink"]]),
         B("When the facts are not there, the loop still writes likely tokens. That is hallucination, a confident answer that is false.",
           mark=["llm"], bubble=["bot", "Bot", "The late fee is $15.", "bad"], notes=[["r1", "hallucination: confident and false", "danger"]]),
         B("Text in the context window is sharp. Knowledge in the weights is blurry.",
           mark=["llm"], notes=[["r2", "prompt: sharp · weights: blurry", "mint"]]),
         B("So your app puts the fee policy of PayRiver in the prompt. Now the model reads the fact.",
           mark=["docs"], move=[["da", "write", 0], ["al", "write", 1100]]),
         B("If a fact is not in the prompt, the model guesses. Put the fact in the prompt.",
           mark=["app"], bubble=["bot", "Bot", "From the fee policy: the real late fee.", "good"]),
     ]},
    {"part": 3, "beat": "RECAP", "title": "Three surprises, one loop",
     "base": {"show": HUB, "llm": LLM, "parts": [DUE + ['" on"', '" Friday"', '"."']]},
     "beats": [
         B("Back to Monday. The reply streams, because each pass adds one token.",
           mark=["llm"], notes=[["l1", "streams: one token per pass", "mint"]], move=[["al", "back", 0, "back"], ["ca", "back", 900, "back"]]),
         B("The two answers differ, because the pick is random, also at temperature 0 on a busy server.",
           "The two answers differ, because the pick is random, also at temperature zero on a busy server.",
           mark=["app"], notes=[["l2", "two answers: a random pick", "mint"]]),
         B("The late fee was a guess, because the fee was not in the prompt.",
           mark=["llm"], notes=[["r1", "a made-up fee: no fact in the prompt", "mint"]]),
         B("In your code, find one prompt that asks for a fact. Check that the prompt holds that fact.",
           mark=["app"], notes=[["r2", "look for: a fact the prompt lacks", "ink"]]),
     ]},
]

STORY = {
    "slug": "w01d2-concept", "lesson": "w01d2", "kind": "concept",
    "title": "How an LLM writes text",
    "claim": "An LLM picks one token at a time from its chances, so a reply streams, varies, and guesses when a fact is missing.",
    "plan": [l.strip("- ").replace("\n  ", " ") for l in __doc__.split("The plan:")[1].split("Real panels:")[0].strip().split("\n- ")],
    "panels": PANELS,
    "steps": STEPS,
}

if __name__ == "__main__":
    out = HERE / "w01d2.json"
    out.write_text(json.dumps(STORY, ensure_ascii=False, indent=1) + "\n")
    print("wrote", out, len(STEPS), "steps,", sum(len(s["beats"]) for s in STEPS), "beats")
