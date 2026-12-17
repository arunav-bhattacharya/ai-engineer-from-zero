#!/usr/bin/env python3
"""The concept video of w02d2, "Next-token prediction and temperature": writes redo/content/concept/w02d2.json
(plan: redo/CONCEPT-VIDEOS.md).

The plan:
- The place: the support tool of a bill-pay app, on a Monday morning. The same floor as the lesson stage: the customer,
  your app, the LLM and the odds chart of the next token; for logprobs, an 80% check in front of a support agent.
- The people: Omar, a customer, and Lily, the support agent who reads the tickets that the model is unsure about. You
  own the test suite.
- The stake: a test that compares a reply with the text of Friday passes on Friday and fails on Monday. No code changed.
- The steps of the idea: the loop and its three stops; the two speeds; logits, softmax and the pick (greedy or sample);
  logprobs and the confidence check; temperature and the three filters; temperature 0 on a busy server and on your Mac;
  the hosted models that reject a temperature (the six parts of the lesson, in order).
- The first fix that fails: set the temperature to 0. On a hosted server, 1,000 runs gave 80 completions, and on the
  test Mac, one run of five still gave two replies.
- The turn: store each answer that you need two times, and test the meaning or the schema, never the exact string.
- The cost or the limit: a logprob is the confidence of the model, never its accuracy; a dial in an SDK does not prove
  that the model accepts it.
- The return: Monday again, and the test checks the meaning. In your code, search for temperature, most of all in a
  shared client or a request DTO.

Real panels: each line is copied from the lesson text (content/w02d2.json) or from a lab run on the 32 GB test Mac
(labs/w02/toy_sampler.py, logprobs_confidence.py, temperature_test.py and repeat_check.py, with qwen3.5:4b). A line can
be shortened, never typed new.
"""
import json
from pathlib import Path

HERE = Path(__file__).resolve().parent

HUB = ["cust", "app", "llm"]
T10 = [[" due", .709, "70.9%"], [" late", .158, "15.8%"], [" scheduled", .096, "9.6%"], [" declined", .035, ""], [" banana", .002, ""]]
T02 = [[" due", .999, "99.9%"], [" late", .001, ""], [" scheduled", 0, ""], [" declined", 0, ""], [" banana", 0, ""]]
T15 = [[" due", .56, "56.0%"], [" late", .206, ""], [" scheduled", .148, ""], [" declined", .076, ""], [" banana", .01, "1%"]]
AUS = [["Sy", .47, "47%"], ["Can", .25, "25%"]]


def odds(bars, pick=None, kept=None):
    o = {"bars": bars}
    if pick is not None: o["pick"] = pick
    if kept is not None: o["kept"] = kept
    return o


def B(say, voice=None, **kw):
    b = {"say": say}
    if voice: b["voice"] = voice
    b.update(kw)
    return b


PANELS = {
    "sampler": {"title": "w02/toy_sampler.py", "kind": "output",
                "src": "labs/w02/toy_sampler.py, run on the test Mac (the runs at 0.2 and 1.5 left out); lesson part 2 try box",
                "lines": ["$ uv run python w02/toy_sampler.py",
                          "temperature 1.0  (top-p 0.9 keeps 3 of 5 tokens)",
                          "  ' due'        prob  70.9%   picked  732 / 1000",
                          "  ' late'       prob  15.8%   picked  164 / 1000",
                          "  ' scheduled'  prob   9.6%   picked  104 / 1000",
                          "  ' declined'   prob   3.5%   picked    0 / 1000",
                          "  ' banana'     prob   0.2%   picked    0 / 1000"]},
    "confidence": {"title": "w02/logprobs_confidence.py", "kind": "output",
                   "src": "labs/w02/logprobs_confidence.py, run on the test Mac with qwen3.5:4b (THRESHOLD 0.80)",
                   "lines": ["$ uv run python w02/logprobs_confidence.py",
                             "billing  | billing 99%  fraud 1%  other 0%  | auto",
                             "         I was charged twice for my October statement.",
                             "fraud    | fraud 98%  billing 2%  other 0%  | auto",
                             "         There is a purchase on my card that I never made.",
                             "billing  | billing 54%  other 30%  fraud 16% | send to a person",
                             "         My payment went through, but the balance looks wrong and I don't recognize one charge."]},
    "temps": {"title": "w02/temperature_test.py", "kind": "output",
              "src": "labs/w02/temperature_test.py, run on the test Mac with qwen3.5:4b (the replies at 0.0 and 0.8 left out); lesson part 4 try box",
              "lines": ["=== temperature 0.0 ===",
                        "distinct replies: 1 of 3",
                        "=== temperature 0.8 ===",
                        "distinct replies: 2 of 3",
                        "=== temperature 1.5 ===",
                        "1. Don't forget your credit card bill is due this Friday!",
                        "2. Don't forget to pay your credit card bill this Friday!",
                        "distinct replies: 3 of 3"]},
    "repeat": {"title": "w02/repeat_check.py", "kind": "output",
               "src": "labs/w02/repeat_check.py, run on the test Mac with qwen3.5:4b at temperature 0 (runs 4 to 10 left out); lesson part 5 try box",
               "lines": ["$ uv run python w02/repeat_check.py",
                         "ollama / qwen3.5:4b: 2 distinct replies out of 10",
                         "run 2 splits from run 1 at character 13: ...\"A credit card's grace period is the interva\"",
                         "run 3 splits from run 1 at character 13: ...\"A credit card's grace period is the interva\""]},
    "worked": {"title": "Work out temperature and top-p by hand", "kind": "output",
               "src": "lesson worked example, steps 1 to 4",
               "lines": ["' received'  3.0", "' declined'  2.0", "' lost'      0.0", "",
                         "T=1.0: received 70.5%   declined 25.9%   lost 3.5%",
                         "T=0.5: received 87.9%   declined 11.9%   lost 0.2%",
                         "T=2.0: received 54.7%   declined 33.1%   lost 12.2%"]},
}

STEPS = [
    # ---------------- part 1: one job, in a loop
    {"part": 0, "beat": "QUESTION", "title": "A test passes on Friday and fails on Monday",
     "base": {"show": HUB, "win": odds([])},
     "beats": [
         B("Your support tool writes replies with a model. A test compares one reply with the text of Friday.",
           mark=["app"], notes=[["l1", "test: reply == the text of Friday", "sand"]]),
         B("The test passes on Friday. On Monday it fails, and no code changed.",
           mark=["app"], notes=[["l2", "Monday: it fails, no code changed", "danger"]]),
         B("The cause sits inside the loop that writes each reply. Let us follow one token.",
           mark=["llm"], move=[["al", "req", 0], ["al", "back", 1100, "back"]]),
     ]},
    {"part": 0, "beat": "NAME", "title": "One job, in a loop, with three stops",
     "base": {"show": HUB + ["odds"], "win": odds(T10)},
     "beats": [
         B("A model does one job. It reads all the tokens so far and gives a score to each token in the vocabulary.",
           mark=["llm"], move=[["al", "req", 0]], notes=[["l1", "1. score every token", "mint"]]),
         B("Then it changes the scores into probabilities, and one token is picked.",
           mark=["odds"], win=odds(T10, 0), notes=[["l2", "2. odds, then one pick", "mint"]]),
         B("The token goes on the end, and the loop runs again.",
           mark=["llm"], win=odds(T10, 0), notes=[["l3", "3. add it, run again", "mint"]], move=[["al", "msg", 0]]),
         B("The loop stops at a special end token, at a stop sequence that you set, or at max_tokens.",
           "The loop stops at a special end token, at a stop sequence that you set, or at max tokens.",
           mark=["app"], win=odds(T10, 0), notes=[["r1", "stop: end token · stop · max_tokens", "ink"]]),
         B("A stop sequence ends the reply when the model writes it. On the test Mac, a stop at the first line break cut a label to one word: fraud.",
           mark=["app"], win=odds(T10, 0), notes=[["r2", "stop at a line break: \"fraud\"", "sand"]]),
     ]},
    {"part": 0, "beat": "PAIN", "title": "The prompt reads fast, the reply grows slowly",
     "base": {"show": HUB, "win": odds([])},
     "beats": [
         B("The model reads your prompt in one pass, because all its tokens are known.",
           mark=["llm"], move=[["al", "req", 0]], notes=[["l1", "prompt: one pass", "mint"]]),
         B("The tokens of the reply do not exist until the model picks them. So the reply grows one step at a time.",
           mark=["llm"], move=[["al", "back", 0, "back"], ["al", "back", 600, "back"], ["al", "back", 1200, "back"]], notes=[["l2", "reply: one token per step", "mint"]]),
         B("On the test Mac, the model read about 800 tokens a second and wrote about 75.",
           "On the test Mac, the model read about eight hundred tokens a second, and wrote about seventy-five.",
           mark=["llm"], notes=[["r1", "read ≈ 800/s · write ≈ 75/s", "violet"]]),
         B("The loop looks nothing up. A wrong token that sounds right can get a high score, and many hallucinations start that way.",
           mark=["llm"], notes=[["r2", "no lookup: likely, not true", "danger"]]),
     ]},
    # ---------------- part 2: from scores to a pick
    {"part": 1, "beat": "NAME", "title": "Softmax turns scores into odds",
     "base": {"show": HUB + ["odds"], "win": odds(T10)},
     "beats": [
         B("The text so far is: Your credit card payment is. The model gives each token a score, called a logit.",
           mark=["llm"], notes=[["l1", "logit: a raw score, such as 4.1", "ink"]]),
         B("A function called softmax changes the logits into probabilities that add up to 1.",
           "A function called softmax changes the logits into probabilities that add up to one.",
           mark=["odds"], notes=[["l2", "softmax: odds that add up to 1", "ink"]]),
         B("It raises e to the power of each score, and divides each value by the total.",
           mark=["odds"], notes=[["l3", "e to the power, then divide", "mint"]]),
         B("A token that scores 1 point higher gets about 2.7 times the share.",
           "A token that scores one point higher gets about two point seven times the share.",
           mark=["odds"], notes=[["r1", "1 point higher: about 2.7 times", "violet"]]),
     ]},
    {"part": 1, "beat": "BREAK", "title": "Chat apps roll a weighted die",
     "base": {"show": HUB + ["odds"], "win": odds(T10)},
     "beats": [
         B("Greedy decoding takes the top token each time, so it picks due in every run.",
           mark=["odds"], win=odds(T10, 0), notes=[["l1", "greedy: always the top token", "mint"]]),
         B("Sampling rolls a weighted die. Due comes up about 71 times in 100, and late about 16 times.",
           "Sampling rolls a weighted die. Due comes up about seventy-one times in a hundred, and late about sixteen times.",
           mark=["odds"], win=odds(T10, 1), notes=[["l2", "sampling: a weighted die", "mint"]]),
         B("Chat apps sample. Greedy text can sound flat, and it can repeat a phrase again and again.",
           mark=["app"], win=odds(T10, 1), notes=[["r1", "chat apps sample", "ink"]]),
         B("That is the first cause of the Monday test. The same prompt can give different answers.",
           mark=["app"], win=odds(T10, 1), notes=[["r2", "cause 1: a random pick", "danger"]]),
     ]},
    {"part": 1, "beat": "SHOW", "title": "One thousand rolls of the loaded die",
     "base": {"show": HUB + ["odds"], "win": odds(T10)},
     "beats": [
         B("The lab rolls the toy die 1,000 times at temperature 1.",
           "The lab rolls the toy die one thousand times at temperature one.",
           mark=["odds"], panel="sampler"),
         B("The odds stay the same in each run, and Due came up in about three rolls of four. Each count changes a little between runs.",
           mark=["odds"], panel="sampler"),
     ]},
    # ---------------- part 3: logprobs
    {"part": 2, "beat": "NAME", "title": "A logprob shows how sure the model was",
     "base": {"show": HUB + ["odds"], "win": odds(AUS)},
     "beats": [
         B("Each pick also holds a useful number: how sure the model was. Some APIs give it as a logprob, the log of the probability.",
           "Each pick also holds a useful number: how sure the model was. Some A P Is give it as a log prob, the log of the probability.",
           mark=["odds"], notes=[["l1", "logprob: the log of the odds", "ink"]]),
         B("A logprob of 0 is 100 percent. Minus 0.1 is about 90 percent, and minus 2.3 is about 10.",
           "A log prob of zero is one hundred percent. Minus zero point one is about ninety percent, and minus two point three is about ten.",
           mark=["odds"], notes=[["l2", "0 = 100% · -0.1 ≈ 90% · -2.3 ≈ 10%", "violet"]]),
         B("On the test Mac, the local model completed: The capital of Australia is. It wrote Sydney, and that is wrong.",
           mark=["llm"], bubble=["bot", "Local model", "Sydney, not Canberra.", "bad"]),
         B("The first token was a real choice. Sy had 47 percent, and Can, the start of the right city, had 25.",
           "The first token was a real choice. S Y had forty-seven percent, and C A N, the start of the right city, had twenty-five.",
           mark=["odds"], win=odds(AUS, 0), notes=[["r1", "a strong second choice: a guess", "danger"]]),
     ]},
    {"part": 2, "beat": "MAP + SHOW", "title": "Unsure labels go to a person",
     "base": {"show": ["cust", "app", "llm", "gate", "agent"], "win": odds([])},
     "beats": [
         B("Engineers use logprobs to label tickets. Ask for a label of one word, and read the probability of that token.",
           mark=["llm"], move=[["ca", "req", 0], ["al", "req", 1000]], notes=[["r1", "a one-word label, with its odds", "mint"]]),
         B("Send the unsure cases to a person. Here, a check at 80 percent sends them to Lily, a support agent.",
           "Send the unsure cases to a person. Here, a check at eighty percent sends them to Lily, a support agent.",
           mark=["gate"], move=[["ag", "req", 0], ["gp", "req", 1000]], notes=[["r2", "under 80%: Lily reads it", "mint"]]),
         B("The lab labels three tickets, and two are sure. The third, a mixed ticket, gets billing at about half, so it goes to a person.",
           mark=["gate"], panel="confidence"),
         B("The number is the confidence of the model. It does not measure accuracy, so test a threshold on labeled examples.",
           mark=["agent"], notes=[["r3", "confidence is not accuracy", "danger"]]),
         B("Ollama gives logprobs. Claude gives none, and the model pages of GPT-6 do not list them.",
           "Ollama gives log probs. Claude gives none, and the model pages of G P T six do not list them.",
           mark=["llm"], notes=[["r4", "logprobs: a local model first", "ink"]]),
     ]},
    # ---------------- part 4: four dials
    {"part": 3, "beat": "NAME", "title": "Temperature reshapes the odds before the roll",
     "base": {"show": HUB + ["odds"], "win": odds(T10)},
     "beats": [
         B("Temperature changes the odds before the roll. The model divides each logit by the temperature, then applies softmax.",
           mark=["odds"], notes=[["l1", "logit ÷ temperature, then softmax", "ink"]]),
         B("At 0.2, due gets 99.9 percent. You get almost the same reply each time.",
           "At zero point two, due gets ninety-nine point nine percent. You get almost the same reply each time.",
           mark=["odds"], win=odds(T02), notes=[["l2", "0.2: due 99.9%", "mint"]]),
         B("At 1.0, you get the usual odds of the model, with due at 70.9 percent.",
           "At one, you get the usual odds of the model, with due at seventy point nine percent.",
           mark=["odds"], win=odds(T10), notes=[["l3", "1.0: due 70.9%", "mint"]]),
         B("At 1.5, due goes down to 56.0 percent, and banana gets 1 percent.",
           "At one point five, due goes down to fifty-six percent, and banana gets one percent.",
           mark=["odds"], win=odds(T15), notes=[["r1", "1.5: due 56.0% · banana 1%", "danger"]]),
         B("The worked example shows the same math on three tokens.",
           mark=["odds"], panel="worked"),
     ]},
    {"part": 3, "beat": "MAP + PREDICT", "title": "Three filters remove unlikely tokens",
     "base": {"show": HUB + ["odds"], "win": odds(T10)},
     "beats": [
         B("Top-p keeps the smallest set of top tokens that add up to p. With p at 0.9, three tokens stay at temperature 1.0.",
           "Top P keeps the smallest set of top tokens that add up to the value of P. With P at zero point nine, three tokens stay at temperature one.",
           mark=["odds"], win=odds(T10, kept=3), notes=[["l1", "top-p 0.9: 3 tokens stay", "mint"]]),
         B("Top-k keeps a fixed number of top tokens, such as 40. Min-p keeps each token above a part of the top token.",
           "Top K keeps a fixed number of top tokens, such as forty. The Min P rule keeps each token above a part of the top token.",
           mark=["odds"], win=odds(T10, kept=3), notes=[["l2", "top-k 40 · min-p", "mint"]]),
         B("On Ollama, the defaults are temperature 0.8, top_k 40 and top_p 0.9. Change one dial at a time.",
           "On Ollama, the defaults are temperature zero point eight, top K forty, and top P zero point nine. Change one dial at a time.",
           mark=["llm"], notes=[["r1", "Ollama: 0.8 · 40 · 0.9", "ink"]]),
         B("The lab sends one prompt three times at three temperatures. At 0.0, the replies are usually the same.",
           "The lab sends one prompt three times at three temperatures. At zero, the replies are usually the same.",
           mark=["llm"], panel="temps"),
         B("Make a guess. Does temperature 0 fix the Monday test for good?",
           "Make a guess. Does temperature zero fix the Monday test for good?",
           mark=["app"]),
     ]},
    # ---------------- part 5: temperature 0 is no promise
    {"part": 4, "beat": "BREAK", "title": "Temperature 0 still gave 80 completions",
     "base": {"show": HUB + ["srv"], "win": odds([])},
     "beats": [
         B("It does not. Thinking Machines ran one prompt 1,000 times at temperature 0, and got 80 different completions.",
           "It does not. Thinking Machines ran one prompt one thousand times at temperature zero, and got eighty different completions.",
           mark=["srv"], notes=[["l1", "1,000 runs at 0 → 80 completions", "danger"]]),
         B("All of them were the same for the first 102 tokens. At token 103, 992 runs said Queens, and 8 said New York City.",
           "All of them were the same for the first one hundred two tokens. At token one hundred three, nine hundred ninety-two runs said Queens, and eight said New York City.",
           mark=["llm"], notes=[["l2", "token 103: 992 Queens · 8 New York City", "violet"]]),
         B("The main cause is the batch. A hosted server groups your request with the requests of other people.",
           mark=["srv"], move=[["ls", "req", 0], ["ls", "msg", 350], ["ls", "write", 700]], notes=[["r1", "a batch: many users", "sand"]]),
         B("The batch size changes the order of small math steps, and the rounding changes the last digit. A near tie can flip.",
           mark=["srv"], notes=[["r2", "a tiny change flips a near tie", "danger"]]),
     ]},
    {"part": 4, "beat": "SHOW + MORAL", "title": "Store each answer that you need two times",
     "base": {"show": HUB, "llm": "Local model (Ollama)", "win": odds([])},
     "beats": [
         B("Ollama usually runs your request alone, so temperature 0 usually repeats. Not always.",
           "Ollama usually runs your request alone, so temperature zero usually repeats. Not always.",
           mark=["llm"], notes=[["l1", "your Mac: usually, not always", "sand"]]),
         B("In this run of the lab, the local model at temperature 0 gave two different replies.",
           "In this run of the lab, the local model at temperature zero gave two different replies.",
           mark=["llm"], panel="repeat"),
         B("A fixed seed helps on one machine. But do not rely on the seed or on temperature 0.",
           "A fixed seed helps on one machine. But do not rely on the seed or on temperature zero.",
           mark=["app"], notes=[["l2", "a seed helps, on one machine", "mint"]]),
         B("If you need the same answer two times, store it. In a test, check the meaning or the schema, never the exact string.",
           mark=["app"], notes=[["r1", "store it · test the meaning", "ink"]]),
     ]},
    # ---------------- part 6: where temperature went
    {"part": 5, "beat": "BREAK + MORAL", "title": "Some hosted models reject a temperature",
     "base": {"show": HUB, "llm": "Hosted model", "win": odds([])},
     "beats": [
         B("On the newest hosted models, the provider sets the sampling. Claude now rejects a temperature with a 400 error.",
           "On the newest hosted models, the provider sets the sampling. Claude now rejects a temperature with a four hundred error.",
           mark=["llm"], move=[["al", "req", 0], ["al", "back", 1100, "back"]], notes=[["l1", "Claude: temperature → 400", "danger"]]),
         B("OpenAI steers GPT-6 with reasoning effort. Newer Gemini models ignore your values.",
           "Open A I steers G P T six with reasoning effort. Newer Gemini models ignore your values.",
           mark=["llm"], notes=[["l2", "GPT-6: effort · Gemini: ignored", "sand"]]),
         B("A code editor sent a temperature to Claude on Bedrock, and each request failed with a 400 error.",
           "A code editor sent a temperature to Claude on Bedrock, and each request failed with a four hundred error.",
           mark=["app"], notes=[["r1", "a temperature sent: each request failed", "danger"]]),
         B("Build each request for its provider. Send a dial only to a model that accepts it.",
           mark=["app"], notes=[["r2", "send a dial only where it works", "ink"]]),
     ]},
    {"part": 5, "beat": "RECAP", "title": "The Monday test checks the meaning",
     "base": {"show": HUB + ["odds"], "llm": "LLM", "win": odds(T10)},
     "beats": [
         B("Back to Monday. The reply changed because the pick is a weighted roll, and temperature 0 is no promise.",
           "Back to Monday. The reply changed because the pick is a weighted roll, and temperature zero is no promise.",
           mark=["odds"], win=odds(T10, 1)),
         B("Now the test checks the meaning of the reply, and the tool stores each answer that it needs again.",
           mark=["app"], notes=[["l1", "test the meaning, store answers", "mint"]]),
         B("In your code, search for temperature, most of all in a shared client or a request DTO.",
           "In your code, search for temperature, most of all in a shared client or a request D T O.",
           mark=["app"], notes=[["l2", "look for: temperature in a shared client", "ink"]]),
     ]},
]

STORY = {
    "slug": "w02d2-concept", "lesson": "w02d2", "kind": "concept",
    "title": "Next-token prediction and temperature",
    "claim": "A model rolls a weighted die for each token; temperature reshapes the odds, and even 0 is no promise.",
    "plan": [l.strip("- ").replace("\n  ", " ") for l in __doc__.split("The plan:")[1].split("Real panels:")[0].strip().split("\n- ")],
    "panels": PANELS,
    "steps": STEPS,
}

if __name__ == "__main__":
    out = HERE / "w02d2.json"
    out.write_text(json.dumps(STORY, ensure_ascii=False, indent=1) + "\n")
    print("wrote", out, len(STEPS), "steps,", sum(len(s["beats"]) for s in STEPS), "beats")
