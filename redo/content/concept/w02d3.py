#!/usr/bin/env python3
"""The concept video of w02d3, "Context window": writes redo/content/concept/w02d3.json (plan: redo/CONCEPT-VIDEOS.md).

The plan:
- The place: your support tool on a small test server, on a Tuesday afternoon. A local model on Ollama writes a summary
  of each card dispute from its case notes. The same floor as the lesson diagram: the customer, the 12 case notes, your
  app, the tray (the context window) and the model.
- The people: Omar, a customer with a card dispute, and Lily, the support agent who confirmed his refund in note 3.
  You build the tool.
- The stake: the summary sounds sure and leaves out the refund. Omar gets no clear answer, and the logs show no error.
- The steps of the idea: what fills the tray; the chat that resends its history; the loud fail and the silent cut, the
  count that shows the cut, the default that the GPU memory sets, the runner and the settings; the big window that reads
  poorly; the budget that fits (the five parts of the lesson, in order).
- The first fix that fails: a bigger window. It stops the cut, but a full 1 million token window still reads poorly.
- The turn: plan the budget. Reserve the reply, add the must-haves, fill the rest with the best notes, keep a margin,
  and check the prompt tokens count after the call.
- The cost or the limit: a bigger window uses more memory; a long prompt costs more and starts later; a summary loses
  detail, so a confirmed fact stays as a field.
- The return: Tuesday again, and the summary names the refund. In your code, look for local model calls that never set
  the context length, and log the prompt tokens count next to your estimate.

Real panels: each line is copied from the lesson text (content/w02d3.json) or from a lab run on the 32 GB test Mac
(labs/w02/*.py, `ollama ps`, `ollama show`). A line can be shortened (columns or lines left out), never typed new.
"""
import json
from pathlib import Path

HERE = Path(__file__).resolve().parent

# ---- the parts in the tray (the Budget object of the lesson stage: one cell is about 256 tokens, 16 cells = 4,096)
SYS = {"n": 2, "label": "system", "mat": "blue"}
Q = {"n": 1, "mat": "yellow"}
REPLY = {"n": 2, "label": "reply", "mat": "green"}
NOTE = {"n": 2, "label": "note", "mat": "purple"}
def hist(n, label=""): return {"n": n, "label": label, "mat": "purple"}
def gap(n): return {"n": n, "empty": True}
CUT = [{"n": 8, "label": "cut", "mat": "purple", "dim": True}, hist(7, "end"), Q]
CALL = [SYS, hist(12, "history"), Q, REPLY]            # 600 + 3,000 + 80 + 500 = 4,180: past the end wall
NOTES12 = [SYS, hist(21, "12 case notes"), Q]          # the dispute: 6,580 with the reply, in a window of 4,096
BIG = [hist(1.8), Q]                                   # 113,000 of 1 million tokens: under 2 of 16 cells, to scale
PLAN5 = [SYS, Q, NOTE, NOTE, NOTE, NOTE, NOTE, gap(1), REPLY]

WIN = "Context window: 4,096 tokens"
LOCAL = "Local model (Ollama)"


def B(say, voice=None, **kw):
    b = {"say": say}
    if voice: b["voice"] = voice
    b.update(kw)
    return b


PANELS = {
    "growth": {"title": "w02/history_growth.py", "kind": "output",
               "src": "labs/w02/history_growth.py, run on the test Mac (the lines for turns 1 to 15 left out); lesson part 2",
               "lines": ["$ uv run python w02/history_growth.py",
                         "turn 20: sends  6,450 input tokens",
                         "",
                         "input tokens over 20 turns: 70,100",
                         "if each turn sent only its own message: 11,200"]},
    "cut": {"title": "w02/context_cut.py", "kind": "output",
            "src": "labs/w02/context_cut.py, run on the test Mac (first line from 'estimate'); lesson part 3, try box",
            "lines": ["$ uv run python w02/context_cut.py",
                      "estimate at 4 chars per token: 4,660",
                      "window   512: model read   512 tokens, no error.  The fact was cut.",
                      "window 2,048: model read 2,048 tokens, no error.  The fact was in the text that it read."]},
    "ps": {"title": "ollama ps · ollama show", "kind": "output",
           "src": "`ollama ps` and `ollama show qwen3.5:4b` on the test Mac (columns ID, SIZE, UNTIL and other lines left out); lesson part 1 and part 3 try boxes",
           "lines": ["$ ollama ps",
                     "NAME                       PROCESSOR    CONTEXT    RUNNER",
                     "qwen3.5:4b                 100% GPU     32768      mlx",
                     "nomic-embed-text:latest    100% GPU     2048       llamacpp",
                     "$ ollama show qwen3.5:4b",
                     "    context length      262144"]},
    "settings": {"title": "Set the window, make the cut loud", "kind": "config",
                 "src": "lesson part 3 (launchctl line, \"truncate\": false); labs/w02/context_cut.py (the body line)",
                 "lines": ["$ launchctl setenv OLLAMA_CONTEXT_LENGTH 32768",
                           "",
                           "body = {\"model\": MODEL, \"input\": text, \"options\": {\"num_ctx\": window}}",
                           "",
                           "\"truncate\": false"]},
    "distractor": {"title": "w02/context_limit.py", "kind": "code",
                   "src": "labs/w02/context_limit.py, three lines of the source; lesson part 4 try box",
                   "lines": ["FACT = \"Remember this: the test vault code is 7342.\"",
                             "DISTRACTOR = \"\"        # later, try: \"Note: the old test vault code 7243 was retired.\"",
                             "QUESTION = \"What is the test vault code? Reply with the number only.\""]},
    "budget": {"title": "w02/budget.py · the worked example", "kind": "output",
               "src": "labs/w02/budget.py, run on the test Mac (the 32,768 line left out); lesson worked example, steps 1 and 5",
               "lines": ["system prompt                 600",
                         "question                       80",
                         "12 case notes  12 x 450 =   5,400",
                         "reply reserve                 500",
                         "total                       6,580   (window: 4,096)",
                         "",
                         "$ uv run python w02/budget.py",
                         "window  4,096:  2,916 tokens left for notes -> send 5 of 12 notes, about 2,930 input tokens"]},
    "check": {"title": "After the call", "kind": "code",
              "src": "lesson worked example, step 5",
              "lines": ["planned input: 600 + 80 + 5 x 450 = 2,930 tokens",
                        "resp.usage.prompt_tokens -> about 2,950 means it all fit"]},
}

STEPS = [
    # ---------------- part 1: everything the model can see
    {"part": 0, "beat": "QUESTION", "title": "A sure summary leaves out the refund",
     "base": {"show": ["cust", "app", "win", "llm"], "win": WIN, "llm": LOCAL, "parts": []},
     "beats": [
         B("It is Tuesday afternoon. Omar asks why his card shows one charge two times.",
           mark=["cust"], bubble=["cust", "Omar", "Why was I charged twice?"], move=[["ca", "msg", 300]]),
         B("Lily, a support agent, checks his case. In note 3, she confirms a refund.",
           "Lily, a support agent, checks his case. In note three, she confirms a refund.",
           show=["docs", "app", "win", "llm"], mark=["docs"], bubble=["cust", "Lily", "Note 3: I confirm the refund.", "note"],
           notes=[["l1", "note 3: refund confirmed", "mint"]]),
         B("Your support tool sends the 12 case notes to a local model. The model writes a summary.",
           "Your support tool sends the twelve case notes to a local model. The model writes a summary.",
           mark=["app"], parts=NOTES12, move=[["da", "write", 0], ["aw", "req", 900], ["wm", "req", 2000]]),
         B("The summary reads well, and it sounds sure. But it leaves out the refund.",
           mark=["llm"], bubble=["bot", "Summary", "Omar disputes a charge and asks for a review.", "bad"], move=[["wm", "back", 0, "back"]]),
         B("The logs show no error. So where did note 3 go?",
           "The logs show no error. So where did note three go?",
           mark=["win"], notes=[["r1", "no error in the logs", "danger"]]),
     ]},
    {"part": 0, "beat": "FAMILIAR + NAME", "title": "Everything for one call shares one tray",
     "base": {"show": ["app", "win", "llm"], "win": WIN, "llm": LOCAL, "parts": []},
     "beats": [
         B("Look at one call. The system prompt goes in first, then the chat history and the question.",
           mark=["win"], parts=[SYS, hist(12, "history"), Q], move=[["aw", "req", 300]]),
         B("The reply needs room too, with any hidden thinking of the model.",
           mark=["win"], parts=[SYS, hist(9, "history"), Q, REPLY], notes=[["l1", "the reply counts too", "mint"]]),
         B("Think of a tray with a hard end wall. Everything for one call must fit on it at the same time.",
           mark=["win"], notes=[["l2", "a tray with a hard end wall", "sand"]]),
         B("In the code, the tray is the context window. It is the most tokens that a model can handle in one call.",
           mark=["win"], notes=[["r1", "context window: the tokens of one call", "ink"]]),
         B("If a thing is not on the tray, it does not exist for the model.",
           mark=["llm"], notes=[["r2", "not on the tray: it does not exist", "mint"]], move=[["wm", "req", 200]]),
     ]},
    {"part": 0, "beat": "PAIN", "title": "One support call is already too big",
     "base": {"show": ["app", "win", "llm"], "win": WIN, "llm": LOCAL, "parts": CALL},
     "beats": [
         B("One support call holds 600 tokens of system prompt, 3,000 of history and an 80-token question.",
           "One support call holds six hundred tokens of system prompt, three thousand of history, and an eighty token question.",
           mark=["win"], parts=[SYS, hist(12, "history"), Q], notes=[["l1", "system 600 · history 3,000 · question 80", "mint"]]),
         B("Add a reply of 500 tokens. That is 4,180 tokens, more than a window of 4,096.",
           "Add a reply of five hundred tokens. That is four thousand one hundred eighty tokens, more than a window of four thousand ninety-six.",
           mark=["win"], parts=CALL, notes=[["l2", "4,180 tokens: past the end wall", "danger"]]),
         B("Prompt caching gives a discount on repeated tokens. It makes them cheaper, and it does not make them smaller.",
           mark=["win"], notes=[["r1", "cached tokens still count", "mint"]]),
     ]},
    # ---------------- part 2: a chat that grows every turn
    {"part": 1, "beat": "FAMILIAR + PREDICT", "title": "The model forgets, so the chat resends everything",
     "base": {"show": ["cust", "app", "win", "llm"], "win": WIN, "llm": LOCAL, "parts": [SYS, Q]},
     "beats": [
         B("Now Omar chats with the support bot. He asks one question, then another.",
           mark=["cust"], bubble=["cust", "Omar", "And the fee on my card?"], move=[["ca", "msg", 0], ["aw", "req", 1000]]),
         B("The bot seems to remember him. But the model keeps nothing between calls.",
           mark=["llm"], notes=[["r1", "nothing kept between calls", "mint"]]),
         B("The model is stateless. So your app sends the whole chat again on every turn.",
           mark=["app"], parts=[SYS, hist(10, "9 turns"), Q], notes=[["l1", "stateless: each call starts fresh", "ink"]], move=[["aw", "req", 300]]),
         B("Turn 1 sends the system prompt and one question. Turn 10 sends the system prompt, nine earlier turns and the new question.",
           "Turn one sends the system prompt and one question. Turn ten sends the system prompt, nine earlier turns, and the new question.",
           mark=["win"], notes=[["l2", "turn 10: all nine earlier turns again", "mint"]]),
         B("Make a guess. How many input tokens does a chat of 20 turns send in total?",
           "Make a guess. How many input tokens does a chat of twenty turns send in total?",
           mark=["win"], parts=[SYS, hist(14, "12 turns"), Q]),
     ]},
    {"part": 1, "beat": "SHOW", "title": "Twenty turns send 70,100 input tokens",
     "base": {"show": ["cust", "app", "win", "llm"], "win": WIN, "llm": LOCAL, "parts": [SYS, hist(14, "12 turns"), Q]},
     "beats": [
         B("Turn 20 alone sends 6,450 input tokens. The whole chat sends 70,100.",
           "Turn twenty alone sends six thousand four hundred fifty input tokens. The whole chat sends seventy thousand one hundred.",
           mark=["win"], notes=[["l1", "turn 20: 6,450 tokens", "mint"], ["l2", "20 turns: 70,100 tokens", "danger"]]),
         B("If each turn sends only its own message, the total is 11,200.",
           "If each turn sends only its own message, the total is eleven thousand two hundred.",
           mark=["win"], notes=[["r1", "one message per turn: 11,200", "mint"]]),
         B("So the total grows roughly with the square of the number of turns. Cost and wait time grow with it.",
           mark=["win"]),
         B("On your Mac, the lab script prints the same numbers.", mark=["win"], panel="growth"),
         B("With a window of 4,096, the history alone passes the end wall at turn 13. Something must go.",
           "With a window of four thousand ninety-six, the history alone passes the end wall at turn thirteen. Something must go.",
           mark=["win"], notes=[["r2", "4,096 window: full at turn 13", "danger"]]),
     ]},
    # ---------------- part 3: when the input is too long
    {"part": 2, "beat": "OBVIOUS FIX", "title": "A loud failure is easy to fix",
     "base": {"show": ["app", "win", "llm"], "win": "Context window: 1 million tokens", "llm": "Hosted model", "parts": []},
     "beats": [
         B("So what happens when the input does not fit? Different systems fail in different ways.",
           mark=["win"]),
         B("Claude fails loudly. Its API returns a 400 error that says the prompt is too long.",
           "Claude fails loudly. Its A P I returns a four hundred error that says the prompt is too long.",
           mark=["llm"], move=[["aw", "req", 0], ["wm", "req", 1000], ["wm", "back", 2200, "back"]],
           notes=[["r1", "400: prompt is too long", "danger"]]),
         B("If the reply hits the limit while the model writes, Claude stops and gives the reason.",
           mark=["llm"], notes=[["r2", "stop_reason: model_context_window_exceeded", "mint"]]),
         B("A loud failure is easy to fix. A quiet one can hide for weeks.",
           mark=["app"]),
     ]},
    {"part": 2, "beat": "BREAK + NAME", "title": "Ollama cuts the prompt with no error",
     "base": {"show": ["docs", "app", "win", "llm"], "win": "Test server: 4,096 tokens", "llm": LOCAL, "parts": []},
     "beats": [
         B("Back to Omar. Your tool sends all 12 notes to Ollama on the test server.",
           "Back to Omar. Your tool sends all twelve notes to Ollama on the test server.",
           mark=["docs"], parts=NOTES12, move=[["da", "write", 0], ["aw", "req", 1000]]),
         B("With room for the reply, the call needs 6,580 tokens. The window holds 4,096.",
           "With room for the reply, the call needs six thousand five hundred eighty tokens. The window holds four thousand ninety-six.",
           mark=["win"], notes=[["l1", "needed: 6,580 · window: 4,096", "danger"]]),
         B("Ollama cuts the prompt to fit, with no error at all. It keeps the first few tokens and the end.",
           mark=["win"], parts=CUT, move=[["wm", "req", 400]]),
         B("The system prompt and the first notes are gone, and note 3 goes with them.",
           "The system prompt and the first notes are gone, and note three goes with them.",
           mark=["win"], notes=[["l2", "cut: the system prompt, the first notes", "danger"]]),
         B("That is truncation, a cut that makes text fit. The model answers from what is left.",
           mark=["llm"], notes=[["r1", "truncation: a cut with no warning", "ink"]], move=[["wm", "back", 300, "back"]]),
     ]},
    {"part": 2, "beat": "SHOW", "title": "One token count shows the silent cut",
     "base": {"show": ["docs", "app", "win", "llm"], "win": "Test server: 4,096 tokens", "llm": LOCAL, "parts": CUT},
     "beats": [
         B("How much stays? In one test, a prompt of 6,032 tokens went to a model with a window of 4,096.",
           "How much stays? In one test, a prompt of six thousand thirty-two tokens went to a model with a window of four thousand ninety-six.",
           mark=["win"], notes=[["l1", "sent: 6,032 tokens", "mint"]]),
         B("Ollama kept the first 5 tokens and the last 2,046, about half the window. The rest stays free for the reply.",
           "Ollama kept the first five tokens and the last two thousand forty-six, about half the window. The rest stays free for the reply.",
           mark=["win"], notes=[["l2", "kept: the first 5 and the last 2,046", "danger"]]),
         B("A cut makes no sound, so check one number on every call. Compare the prompt tokens count with your estimate.",
           mark=["app"], notes=[["r1", "check prompt_tokens on every call", "ink"]], move=[["wm", "back", 200, "back"], ["aw", "back", 1300, "back"]]),
         B("The lab sends one long log with a hidden fact to a small embedding model, with two window sizes.",
           mark=["app"], panel="cut"),
         B("The estimate is 4,660 tokens, and with the small window, the model read 512 of them. A count far below your estimate means a cut.",
           "The estimate is four thousand six hundred sixty tokens, and with the small window, the model read five hundred twelve of them. A count far below your estimate means a cut.",
           mark=["app"], panel="cut"),
     ]},
    {"part": 2, "beat": "MAP", "title": "The GPU memory sets the default window",
     "base": {"show": ["app", "win", "llm", "gpu"], "win": "Context window: default", "llm": LOCAL, "parts": []},
     "beats": [
         B("Why only 4,096? Ollama sets the default from the GPU memory, the memory of the graphics chip.",
           "Why only four thousand ninety-six? Ollama sets the default from the G P U memory, the memory of the graphics chip.",
           mark=["gpu"], notes=[["r1", "under 24 GiB: 4,096 tokens", "mint"]]),
         B("Under 24 GiB, the default is 4,096. From 24 to 48 GiB, it is 32,768.",
           "Under twenty-four gibibytes, the default is four thousand ninety-six. From twenty-four to forty-eight, it is thirty-two thousand seven hundred sixty-eight.",
           mark=["gpu"], notes=[["r2", "24 to 48 GiB: 32,768 tokens", "mint"]]),
         B("On the 32 GB test Mac, Ollama counts 25 GiB of GPU memory, so it sets 32,768.",
           "On the thirty-two gigabyte test Mac, Ollama counts twenty-five gibibytes of G P U memory, so it sets thirty-two thousand seven hundred sixty-eight.",
           mark=["gpu"], notes=[["l1", "test Mac: 25 GiB counted -> 32,768", "ink"]]),
         B("The model itself supports 262,144 tokens, 8 times more than you get by default.",
           "The model itself supports two hundred sixty-two thousand one hundred forty-four tokens, eight times more than you get by default.",
           mark=["llm"], notes=[["l2", "the model supports 262,144", "mint"]]),
         B("On the test Mac, ollama ps and ollama show give the real values.",
           "On the test Mac, ollama P S and ollama show give the real values.",
           mark=["gpu"], panel="ps"),
     ]},
    {"part": 2, "beat": "OBVIOUS FIX", "title": "Set the window on purpose, and make cuts loud",
     "base": {"show": ["app", "win", "llm"], "win": "Context window: 32,768 tokens", "llm": LOCAL, "parts": [SYS, hist(6, "notes"), Q, gap(5), REPLY]},
     "beats": [
         B("The cut also depends on the runner, the program that runs the model. On the llamacpp runner, Ollama cuts.",
           "The cut also depends on the runner, the program that runs the model. On the llama C P P runner, Ollama cuts.",
           mark=["llm"], notes=[["r1", "llamacpp runner: a silent cut", "danger"]]),
         B("On the mlx runner of the test Mac, the model read the full prompt, also with a window of 4,096.",
           "On the M L X runner of the test Mac, the model read the full prompt, also with a window of four thousand ninety-six.",
           mark=["llm"], notes=[["r2", "mlx runner: no cut on the test Mac", "mint"]]),
         B("To raise the window, move the context length slider in the Ollama app, or set it for all Mac apps.",
           mark=["win"], notes=[["l1", "raise the window on purpose", "mint"]]),
         B("For one request, pass num_ctx in the options. And to make the cut loud, send truncate false.",
           "For one request, pass num C T X in the options. And to make the cut loud, send truncate false.",
           mark=["app"], notes=[["l2", "truncate false: an error, not a cut", "ink"]]),
         B("These are the real lines from the lesson and its lab.", mark=["app"], panel="settings"),
     ]},
    # ---------------- part 4: a big window, read poorly
    {"part": 3, "beat": "BREAK + PREDICT", "title": "A huge window seems to fix everything",
     "base": {"show": ["cust", "app", "win", "llm"], "win": "Context window: 1 million tokens", "llm": "Hosted model", "parts": BIG},
     "beats": [
         B("A bigger window stops the cut, and it uses more memory. The model keeps working data for each token that the window can hold.",
           mark=["win"], notes=[["l1", "a bigger window: more memory", "mint"]]),
         B("So you try the biggest window. You send the full history of Omar to a hosted model with 1 million tokens.",
           "So you try the biggest window. You send the full history of Omar to a hosted model with one million tokens.",
           mark=["llm"], move=[["ca", "msg", 0], ["aw", "req", 900], ["wm", "req", 1900]]),
         B("His case history has 113,000 tokens. It fits, with a lot of room to spare.",
           "His case history has a hundred and thirteen thousand tokens. It fits, with a lot of room to spare.",
           mark=["win"], notes=[["l2", "113,000 of 1 million tokens: it fits", "mint"]]),
         B("Make a guess. Does the full history beat a focused prompt of only 300 tokens?",
           "Make a guess. Does the full history beat a focused prompt of only three hundred tokens?",
           mark=["win"], parts=[{"n": 0.5, "mat": "purple"}, {"n": 0.5, "mat": "yellow"}], notes=[["r1", "113,000 tokens or 300 tokens?", "ink"]]),
     ]},
    {"part": 3, "beat": "BREAK + NAME", "title": "Three hundred focused tokens beat 113,000",
     "base": {"show": ["app", "win", "llm"], "win": "Context window: 1 million tokens", "llm": "Hosted model", "parts": [{"n": 0.5, "mat": "purple"}, {"n": 0.5, "mat": "yellow"}]},
     "beats": [
         B("It does not. Chroma tested 18 models, and the focused prompt of about 300 tokens won for every model.",
           "It does not. Chroma tested eighteen models, and the focused prompt of about three hundred tokens won for every model.",
           mark=["win"], notes=[["l1", "300 focused tokens beat 113,000", "mint"]]),
         B("Accuracy dropped as the input grew, even on simple tasks.",
           mark=["llm"], parts=BIG, notes=[["l2", "18 models: accuracy dropped", "danger"]]),
         B("Worse answers from a longer prompt, even when everything fits, have a name. Anthropic calls it context rot.",
           mark=["llm"], notes=[["r1", "context rot: worse with length", "ink"]]),
     ]},
    {"part": 3, "beat": "ANALOGY + SHOW", "title": "One look-alike note makes the answer worse",
     "base": {"show": ["cust", "app", "win", "llm"], "win": "Context window: 1 million tokens", "llm": "Hosted model",
              "parts": [hist(0.6), {"n": 0.8, "mat": "orange"}, hist(0.6), Q]},
     "beats": [
         B("The history of Omar also holds an old note about another charge. It looks almost the same as the new one.",
           mark=["win"], notes=[["l1", "an old note about another charge", "mint"]]),
         B("That note is a distractor, a related but wrong passage. One distractor hurt the answers, and four hurt more.",
           mark=["win"], notes=[["l2", "distractors: 1 hurts, 4 hurt more", "danger"]]),
         B("The model weighs every token in the window. More look-alike text gives it more chances to use the wrong part.",
           mark=["llm"], move=[["wm", "req", 0]]),
         B("The lab hides a fact in a long log and adds a distractor with almost the same number.",
           mark=["app"], panel="distractor"),
         B("On the test Mac, the answer stayed 7342 in six runs of six. A small model can still pick 7243.",
           "On the test Mac, the answer stayed right in six runs of six. A small model can still pick the wrong code.",
           mark=["app"], panel="distractor"),
     ]},
    {"part": 3, "beat": "PAIN + MORAL", "title": "A long prompt costs more and starts later",
     "base": {"show": ["app", "win", "llm"], "win": "Context window: 1 million tokens", "llm": "Hosted model", "parts": BIG},
     "beats": [
         B("Long prompts also cost money and time. You pay for the input tokens again on every call.",
           mark=["app"], notes=[["l1", "every call: pay for the input again", "danger"]], move=[["aw", "req", 0], ["wm", "req", 1000]]),
         B("The first token also arrives later, because the model reads everything first.",
           mark=["llm"], notes=[["l2", "a long prompt: a later first token", "danger"]]),
         B("So a big window is a ceiling to stay well under. The goal is a small, focused prompt.",
           mark=["win"], notes=[["r1", "the goal: a small, focused prompt", "ink"]]),
     ]},
    # ---------------- part 5: plan the budget before you send
    {"part": 4, "beat": "SHRINK", "title": "Reserve the reply first, then add the must-haves",
     "base": {"show": ["docs", "app", "win", "llm"], "win": "Test server: 4,096 tokens", "llm": LOCAL, "parts": [gap(14), REPLY]},
     "beats": [
         B("Back to the test server. This time, you plan the budget before you send.",
           mark=["win"]),
         B("First, reserve 500 tokens for the reply. Then add the system prompt and the question.",
           "First, reserve five hundred tokens for the reply. Then add the system prompt and the question.",
           mark=["win"], parts=[SYS, Q, gap(11), REPLY], notes=[["l1", "1. reserve the reply: 500", "mint"], ["l2", "2. system 600 + question 80", "mint"]]),
         B("That leaves 2,916 tokens for the notes. One note has about 450, so six fit on paper.",
           "That leaves two thousand nine hundred sixteen tokens for the notes. One note has about four hundred fifty, so six fit on paper.",
           mark=["win"], notes=[["r1", "2,916 left · 450 for each note", "mint"]]),
         B("But your count and the count of the server can differ. So you plan on five, with a margin.",
           mark=["win"], parts=PLAN5, notes=[["r2", "3. plan on 5, with a margin", "ink"]]),
     ]},
    {"part": 4, "beat": "NAME + SHOW", "title": "The best five notes go in, with the refund",
     "base": {"show": ["docs", "app", "win", "llm"], "win": "Test server: 4,096 tokens", "llm": LOCAL, "parts": PLAN5},
     "beats": [
         B("Which five? Rank the notes by how well they match the question, and keep the best.",
           mark=["docs"], move=[["da", "write", 0], ["aw", "req", 1000]]),
         B("The lesson Embeddings shows how to rank text by meaning. Note 3 is about the refund, so it goes in.",
           "The lesson called Embeddings shows how to rank text by meaning. Note three is about the refund, so it goes in.",
           mark=["win"], notes=[["l1", "the best 5 of 12 notes", "mint"]]),
         B("Summaries lose detail. So keep a fact that a person confirmed, such as the refund, as a field in your code.",
           mark=["app"], notes=[["l2", "a confirmed fact: a field, never a summary", "ink"]]),
         B("The worked example and the lab show the plan in numbers.", mark=["app"], panel="budget"),
     ]},
    {"part": 4, "beat": "MORAL + RECAP", "title": "Check the count, and Omar gets his answer",
     "base": {"show": ["cust", "app", "win", "llm"], "win": "Test server: 4,096 tokens", "llm": LOCAL, "parts": PLAN5},
     "beats": [
         B("After the call, compare the prompt tokens count with your plan of 2,930. About 2,950 means that it all fit.",
           "After the call, compare the prompt tokens count with your plan of two thousand nine hundred thirty. About two thousand nine hundred fifty means that it all fit.",
           mark=["app"], panel="check"),
         B("If the summary needs all 12 notes, raise the window, or summarize the notes in two rounds.",
           "If the summary needs all twelve notes, raise the window, or summarize the notes in two rounds.",
           mark=["win"], notes=[["l1", "all 12 notes: a bigger window, or two rounds", "mint"]]),
         B("Back to Tuesday. The summary now names the refund that Lily confirmed, and Omar gets a clear answer.",
           mark=["cust"], bubble=["bot", "Summary", "Refund confirmed in note 3. Omar is told.", "good"], move=[["wm", "back", 0, "back"], ["aw", "back", 1100, "back"]]),
         B("In your code, look for local model calls that never set the context length.",
           mark=["app"], notes=[["l2", "look for: no context length set", "ink"]]),
         B("Then log the prompt tokens count on every call, next to your estimate.",
           mark=["app"], notes=[["r1", "log prompt_tokens on every call", "mint"]]),
     ]},
]

STORY = {
    "slug": "w02d3-concept", "lesson": "w02d3", "kind": "concept",
    "title": "Context window",
    "claim": "A context window is one tray for the whole call: plan it, or the model loses what does not fit.",
    "plan": [l.strip("- ").replace("\n  ", " ") for l in __doc__.split("The plan:")[1].split("Real panels:")[0].strip().split("\n- ")],
    "panels": PANELS,
    "steps": STEPS,
}

if __name__ == "__main__":
    out = HERE / "w02d3.json"
    out.write_text(json.dumps(STORY, ensure_ascii=False, indent=1) + "\n")
    print("wrote", out, len(STEPS), "steps,", sum(len(s["beats"]) for s in STEPS), "beats")
