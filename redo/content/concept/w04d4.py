#!/usr/bin/env python3
"""The concept video of w04d4, "Context engineering": writes redo/content/concept/w04d4.json (plan: redo/CONCEPT-VIDEOS.md).

The plan:
- The place: your bill-pay chat bot. The same floor as the lesson diagram: the customer, your code, the model, the policy
  docs (or the full manual) and a notes file. A trip on the same places for the story picture: Nina, her full shelf and
  one small suitcase.
- The people: Nina, who packs for a short trip (the story picture), and a customer who asks about a late fee. You build
  the bot.
- The stake: the bot got late-fee answers wrong after someone began to send the whole manual and the full chat history
  on every call.
- The steps of the idea: the model knows only what you send; more context can hurt; order matters; trim and summarize;
  patterns for long tasks; measure what you send (the six parts of the lesson, in order).
- The first fix that fails: a bigger context, because the window is huge. The right fact gets buried among near misses,
  two fee rules clash, and each call costs more.
- The turn: select the parts that bear on the answer, put the stable parts first and the question last, trim in code,
  compact the old turns with the exact facts, and give each part a budget.
- The return: the input is about 50 times smaller, and the answer uses the right section. In your code, give each part a
  budget and log what you send. How to do it: run w04/context_builder.py on the local model.

Real panels: each line is copied from the lesson text (content/w04d4.json: the worked example, the lab code, the try
boxes, its figures in redo/site/figs/w04d4.js) or from a lab run on the 32 GB test Mac with qwen3.5:4b
(w04/context_builder.py, w04/distractors.py, w04/cache_breaker.py, w04/ctx_cut.py). A line can be shortened (columns or
lines left out), never typed new. Lab run on the test Mac, not in the lesson text: the summary count 83 and the total of
context_builder.py, and the padded answers of distractors.py. The voice does not say them.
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
    "parts": {"title": "The parts of one context", "kind": "figure", "kindof": "anatomy", "fig": "parts", "label": "Anatomy", "alone": True,
              "src": "lesson part 1, the list of the parts of a full context"},
    "callsize": {"title": "One call, in tokens", "kind": "figure", "kindof": "chart", "fig": "callsize", "label": "Chart", "alone": True,
                 "src": "lesson part 1, the count of one call of the bill-pay bot"},
    "build": {"title": "w04/context_builder.py", "kind": "output",
              "src": "lab run on the test Mac (the total and the answer line left out); lesson part 1 try box",
              "lines": ["$ uv run python w04/context_builder.py",
                        "tokens per part: {'rules': 31, 'docs': 76, 'summary': 83, 'recent': 51, 'question': 14}",
                        "3/3 docs kept, 4 old turns summarized"]},
    "distract": {"title": "w04/distractors.py", "kind": "output",
                 "src": "lab run on the test Mac; lesson part 2 try box",
                 "lines": ["$ uv run python w04/distractors.py",
                           "focused  about   24 tokens of docs   answers: ['$30', '$30', '30']",
                           "padded   about  865 tokens of docs   answers: ['30', '$30', '30']"]},
    "fail4": {"title": "Four ways a context goes wrong", "kind": "table", "label": "Side by side", "alone": True,
              "src": "lesson part 2, the four ways of Drew Breunig",
              "head": ["Way", "What happens"],
              "rows": [["Poisoning", "A made-up fact enters; later turns build on it"],
                       ["Distraction", "A very long context pulls toward past actions"],
                       ["Confusion", "Too many tools or documents"],
                       ["Clash", "Two parts disagree, such as two fee rules"]]},
    "order": {"title": "One request, from the top", "kind": "figure", "kindof": "anatomy", "fig": "order", "from": "lesson", "label": "Anatomy", "alone": True,
              "src": "lesson figure order (redo/site/figs/w04d4.js), part 3"},
    "breaker": {"title": "w04/cache_breaker.py", "kind": "output",
                "src": "lab run on the test Mac, no model call; lesson part 3 try box",
                "lines": ["$ uv run python w04/cache_breaker.py",
                          "timestamp first:  21 of 148 characters identical",
                          "timestamp last : 147 of 148 characters identical"]},
    "trim": {"title": "Trim rules in code", "kind": "table", "label": "Checklist", "alone": True,
             "src": "lesson part 4, the trim rules",
             "head": ["Trim rule", "Example"],
             "rows": [["Keep the last few turns", "Or as many as fit a budget"],
                      ["Replace a used tool output", "status: SETTLED"],
                      ["Send the top few chunks", "Never the top fifty"],
                      ["Cut fields the model never needs", "Internal IDs and raw HTML"],
                      ["Never trim these", "The system rules and the question"]]},
    "compact": {"title": "Before and after compaction", "kind": "figure", "kindof": "compare", "fig": "compact", "from": "lesson", "label": "Compare", "alone": True,
                "src": "lesson figure compact (redo/site/figs/w04d4.js), part 4"},
    "patterns": {"title": "Patterns for long tasks", "kind": "table", "label": "A choice", "alone": True,
                 "src": "lesson part 5, the three ways of Anthropic and just-in-time retrieval",
                 "head": ["Pattern", "How it works", "It suits"],
                 "rows": [["Compaction", "Summarize the chat near the limit", "Long chats"],
                          ["Structured notes", "Notes outside the window, read back later", "Work with clear milestones"],
                          ["Sub-agents", "Helper calls with clean windows", "Research that can run in parallel"],
                          ["Just-in-time retrieval", "Pointers stay, a tool loads the data", "Data that a task needs later"]]},
    "measure": {"title": "Measure what you send", "kind": "table", "label": "Checklist", "alone": True,
                "src": "lesson part 6, the list of measures",
                "head": ["Do this", "Why"],
                "rows": [["Count tokens per part, and log them", "You cannot manage what you do not measure"],
                         ["Give each part its own budget", "A long chat cannot push out the docs"],
                         ["Read the full context first", "Many bad answers trace back to it"],
                         ["Alert near the limit of the model", "As you alert on disk usage"]]},
    "ctxcut": {"title": "w04/ctx_cut.py", "kind": "output",
               "src": "lab run on the test Mac (the estimate line left out); lesson part 6 try box",
               "lines": ["$ uv run python w04/ctx_cut.py",
                         "chat model: read 12526 tokens, answer 'ZEBRA-42'",
                         "embedding model: read 2048 tokens, no error",
                         "two pages with different codes give the same vector: True",
                         "with truncate=False: the input length exceeds the context length"]},
    "buildcode": {"title": "w04/context_builder.py", "kind": "code",
                  "src": "lesson code section, w04/context_builder.py, build_context (lines left out where the ... line is)",
                  "lines": ["def build_context(rules, docs, history, question):",
                            "    recent, older = history[-KEEP_TURNS:], history[:-KEEP_TURNS]",
                            "    summary = summarize(older) if older else \"\"",
                            "    ...",
                            "    for doc_id, text in docs:  # add docs in order until the budget is full",
                            "        if sum(counts.values()) + tokens(text) > BUDGET:",
                            "            break",
                            "        kept.append(f'<doc id=\"{doc_id}\">{text}</doc>')"]},
    "before": {"title": "The context of the bad answers", "kind": "code",
               "src": "lesson worked example, step 1",
               "lines": ["rules        180 tokens",
                         "docs      41,000 tokens   (whole manual)",
                         "history    6,200 tokens   (31 turns)",
                         "question      25 tokens"]},
    "after": {"title": "The context after the fix", "kind": "code",
              "src": "lesson worked example, step 5",
              "lines": ["rules        180 tokens",
                        "docs         420 tokens   (3 sections)",
                        "summary       90 tokens",
                        "recent       160 tokens   (4 turns)",
                        "question      25 tokens",
                        "total        875 tokens"]},
}

FLOOR = {"show": ["cust", "app", "llm", "docs"]}

STEPS = [
    # ---------------- part 1: the model only knows what you send
    {"part": 0, "beat": "QUESTION", "title": "The model knows only what you send",
     "base": FLOOR,
     "beats": [
         B("A customer types into your bill-pay chat bot: Why was I charged a late fee?",
           mark=["cust"], bubble=["cust", "Customer", "Why was I charged a late fee?"], move=[["ca", "req", 0]]),
         B("For this call, the model has two sources of facts. It has what it learned in training, and what you send now.",
           mark=["llm"], move=[["al", "req", 0]], notes=[["r1", "training, and what you send", "sand"]]),
         B("If a fact is in neither, the model guesses.",
           mark=["llm"], notes=[["r2", "in neither: the model guesses", "danger"]]),
         B("So the real work happens before the call. What goes into the request, and what stays out?",
           mark=["app"], move=[["da", "write", 0]]),
     ]},
    {"part": 0, "beat": "FAMILIAR", "title": "Pack one small suitcase for a trip",
     "base": {"show": ["nina", "bag", "shelf"], "names": {"shelf": "Her full shelf"}, "pack": by("closed", "open", "full", "full")},
     "beats": [
         B("Think of Nina, who packs for a short trip. Her shelf at home holds far more than one small suitcase.",
           mark=["shelf"]),
         B("Nina does not take everything. She picks only the things that this trip needs.",
           mark=["bag"], move=[["da", "write", 0]]),
         B("Each extra shirt makes the one thing that she needs harder to find.",
           mark=["bag"], notes=[["l3", "more things: harder to find", "sand"]]),
         B("The picture breaks at one point. Nina can go back for a missing thing, and a model fetches one only with a tool.",
           mark=["nina"], notes=[["r3", "a model fetches only with a tool", "ink"]]),
     ]},
    {"part": 0, "beat": "NAME", "title": "In the code, this is context engineering",
     "base": FLOOR,
     "beats": [
         B("In the code, the suitcase is the context of one call. Context engineering is the choice of what goes in, and in what order.",
           mark=["app"], move=[["da", "write", 0], ["al", "req", 1100]], notes=[["r1", "context: what the model sees", "ink"]]),
         B("It also decides what stays out. Anthropic calls it the next step after prompt engineering.",
           mark=["docs"]),
         B("Its main rule is short. Find the smallest set of high-signal tokens, the tokens that bear on the answer.",
           mark=["app"], notes=[["r2", "the smallest set of high-signal tokens", "mint"]]),
     ]},
    {"part": 0, "beat": "SHOW", "title": "The prompt is only one part",
     "base": FLOOR,
     "beats": [
         B("A full context holds more than the prompt. The system prompt and its rules are the same on every call.",
           panel="parts"),
         B("Then come few-shot examples, and tool definitions with their results.",
           panel="parts"),
         B("Then the retrieved documents: the parts of your documents that match the question.",
           panel="parts"),
         B("Then the chat history, or a summary of the older turns.",
           panel="parts"),
         B("Last comes the current question of the user, often the smallest part.",
           panel="parts"),
     ]},
    {"part": 0, "beat": "SHOW", "title": "The question is under 1 percent",
     "base": FLOOR,
     "beats": [
         B("Count one call of the bill-pay bot. The rules take 600 tokens, three policy sections 1,500, the summary 200 and the last four turns 400.",
           "Count one call of the bill-pay bot. The rules take six hundred tokens, three policy sections fifteen hundred, the summary two hundred and the last four turns four hundred.",
           panel="callsize"),
         B("The question takes about 10. It is under 1 percent of the call, and everything else is your choice.",
           "The question takes about ten. It is under one percent of the call, and everything else is your choice.",
           panel="callsize"),
         B("The lab builds the same kind of context and prints the tokens of each part. Again, the question is the smallest part.",
           panel="build"),
     ]},
    # ---------------- part 2: why more context can hurt
    {"part": 1, "beat": "PAIN", "title": "More context can hurt",
     "base": {"show": ["cust", "app", "llm", "shelf"]},
     "beats": [
         B("Context windows are huge now. So why not send everything?",
           mark=["shelf"], move=[["da", "write", 0], ["al", "req", 1100]]),
         B("Each token weighs the other tokens to decide which ones matter. With more tokens, each one gets a thinner slice.",
           mark=["llm"], notes=[["r1", "more tokens: a thinner slice each", "sand"]]),
         B("The one sentence with the fee rule competes with everything else. Recall gets worse as the context grows, with no cliff.",
           mark=["llm"], notes=[["r2", "context rot: a slow drop", "danger"]]),
         B("Anthropic calls this an attention budget. Every new token spends a little of it.",
           mark=["llm"], notes=[["l3", "attention budget", "ink"]]),
     ]},
    {"part": 1, "beat": "SHOW", "title": "Bury the right fact among near misses",
     "base": FLOOR,
     "beats": [
         B("The lab asks for one fee two times. The first call gets only the right doc.",
           panel="distract"),
         B("The second call gets the right doc among 40 similar ones. That is about 35 times more tokens.",
           "The second call gets the right doc among forty similar ones. That is about thirty-five times more tokens.",
           panel="distract"),
         B("A small model can answer with a near miss. A strong model can still get it right, but every call costs more.",
           panel="distract"),
     ]},
    {"part": 1, "beat": "NAME", "title": "Four ways a context goes wrong",
     "base": FLOOR,
     "beats": [
         B("Drew Breunig names four ways that a context goes wrong. In poisoning, a made-up fact enters, and later turns build on it.",
           panel="fail4", row=0),
         B("In distraction, a very long context pulls the model toward a repeat of past actions.",
           panel="fail4", row=1),
         B("In confusion, the context has too many tools or documents.",
           panel="fail4", row=2),
         B("In a clash, two parts disagree, such as an old and a new fee rule.",
           panel="fail4", row=3),
         B("Less is not always better. A team cut a ticket classifier down to the subject and the description, and accuracy fell.",
           panel="fail4"),
     ]},
    # ---------------- part 3: order matters
    {"part": 2, "beat": "MORAL", "title": "Stable parts first, the question last",
     "base": FLOOR,
     "beats": [
         B("The order matters too. Put the stable parts first and the question last.",
           panel="order"),
         B("This order helps the model, and it helps your bill. The lesson Cost, latency, caching shows that a cache reuses only an identical start.",
           panel="order"),
         B("Anthropic adds that a question after long documents can improve answers by up to 30 percent.",
           "Anthropic adds that a question after long documents can improve answers by up to thirty percent.",
           panel="order"),
         B("A timestamp at the top of the system prompt kills every cache hit. The lab shows it with no model call.",
           panel="breaker"),
         B("With the timestamp first, 21 of 148 characters stay identical. With it last, 147 of 148 stay identical.",
           "With the timestamp first, twenty-one of one hundred forty-eight characters stay identical. With it last, one hundred forty-seven stay identical.",
           panel="breaker"),
     ]},
    # ---------------- part 4: trim and summarize
    {"part": 3, "beat": "TURN", "title": "Trim in code, with rules you can test",
     "base": FLOOR,
     "beats": [
         B("Most of a long chat is small talk. Trim it in code, before the call, with rules that you can unit test.",
           panel="trim"),
         B("Keep the last few turns. Replace a big tool output with a one-line result once it is used.",
           panel="trim", row=[0, 1]),
         B("Send the top few retrieved chunks, and cut the fields that the model never needs.",
           panel="trim", row=[2, 3]),
         B("Never trim the system rules or the current question.",
           panel="trim", row=4),
     ]},
    {"part": 3, "beat": "SHOW", "title": "Old turns become four short lines",
     "base": FLOOR,
     "beats": [
         B("When the older history still matters, replace it with a short summary. This step is called compaction.",
           panel="compact"),
         B("Here, 27 turns about a late fee become four short lines. The small talk is gone.",
           "Here, twenty-seven turns about a late fee become four short lines. The small talk is gone.",
           panel="compact"),
         B("The amount, the date and the reference number stay exact. So tell the summarizer to keep exact facts word for word.",
           panel="compact"),
         B("For precise recall of early details, keep the full history in your database. Fetch the exact turn when you need it.",
           panel="compact"),
     ]},
    # ---------------- part 5: patterns for long tasks
    {"part": 4, "beat": "NAME", "title": "Patterns for long tasks",
     "base": FLOOR,
     "beats": [
         B("Agents and long chats outgrow any window. Compaction summarizes the chat near the limit, and it suits long chats.",
           panel="patterns", row=0),
         B("With structured notes, the model writes notes outside the window and reads them back later.",
           panel="patterns", row=1),
         B("Sub-agents are helper calls with clean windows. Each one does one job and returns a short summary.",
           panel="patterns", row=2),
         B("With just-in-time retrieval, the context keeps light pointers. A tool loads the data when the task needs it.",
           panel="patterns", row=3),
     ]},
    # ---------------- part 6: measure what you send
    {"part": 5, "beat": "MORAL", "title": "Measure what you send",
     "base": FLOOR,
     "beats": [
         B("You cannot manage a budget that you do not measure. Count the tokens of each part, and log them.",
           panel="measure", row=0),
         B("Give each part its own budget, so that a long chat cannot push out the documents.",
           panel="measure", row=1),
         B("When an answer is wrong, read the full context first. Then alert when a call gets close to the limit of the model.",
           panel="measure", row=[2, 3]),
     ]},
    {"part": 5, "beat": "SHOW", "title": "Find the silent cut",
     "base": FLOOR,
     "beats": [
         B("Local models add a trap. The lab puts an account code in the last line of a long help page.",
           panel="ctxcut"),
         B("The chat model read 12,526 tokens and found the code. The embedding model read 2,048 tokens, its full window, with no error.",
           "The chat model read twelve thousand five hundred twenty-six tokens and found the code. The embedding model read two thousand forty-eight tokens, its full window, with no error.",
           panel="ctxcut"),
         B("Two pages with different codes gave the same vector, so the code was cut. With truncate set to false, Ollama returns an error.",
           panel="ctxcut"),
     ]},
    # ---------------- how to do it on your Mac
    {"part": 5, "beat": "HOW", "title": "How to do it on your Mac",
     "base": FLOOR,
     "beats": [
         B("Build a context that fits a budget, on your Mac, with the local model. These lines of the lab do the work.",
           panel="buildcode"),
         B("The last turns stay word for word, and the older turns become a summary. Docs go in, in order, until the budget is full.",
           panel="buildcode"),
         B("Run the script, and read the tokens of each part. The summary count depends on your model.",
           panel="build"),
         B("Then set KEEP_TURNS to 2, and run it again. Now six old turns go into the summary.",
           "Then set keep turns to two, and run it again. Now six old turns go into the summary.",
           panel="build"),
     ]},
    {"part": 5, "beat": "RETURN", "title": "The late fee gets the right answer",
     "base": FLOOR,
     "beats": [
         B("Back to the late fee. In the worked example, the bot sent the whole manual and 31 turns on every call.",
           "Back to the late fee. In the worked example, the bot sent the whole manual and thirty-one turns on every call.",
           panel="before"),
         B("After the fix, it sends three sections, a summary, four turns and the question. The input is about 50 times smaller.",
           "After the fix, it sends three sections, a summary, four turns and the question. The input is about fifty times smaller.",
           panel="after"),
         B("Now the answer comes from the right section of the policy.",
           mark=["llm"], bubble=["bot", "Bill-pay bot", "One late fee per year can be waived on request.", "good"], move=[["al", "back", 0, "back"], ["ca", "back", 1000, "back"]]),
         B("In your own code, give each part a budget. Then log what you send, and read it when an answer goes wrong.",
           mark=["app"], notes=[["l3", "a budget for each part", "ink"], ["l4", "log what you send", "mint"]]),
     ]},
]

STORY = {
    "slug": "w04d4-concept", "lesson": "w04d4", "kind": "concept",
    "title": "Context engineering",
    "claim": "The model knows only what you send. Pick the parts that matter, put the stable ones first and the question last, and measure each part.",
    "plan": [l.strip("- ").replace("\n  ", " ") for l in __doc__.split("The plan:")[1].split("Real panels:")[0].strip().split("\n- ")],
    "panels": PANELS,
    "steps": STEPS,
}

if __name__ == "__main__":
    out = HERE / "w04d4.json"
    out.write_text(json.dumps(STORY, ensure_ascii=False, indent=1) + "\n")
    print("wrote", out, len(STEPS), "steps,", sum(len(s["beats"]) for s in STEPS), "beats")
