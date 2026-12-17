#!/usr/bin/env python3
"""The concept video of w05d1, "Why RAG": writes redo/content/concept/w05d1.json (plan: redo/CONCEPT-VIDEOS.md).

The plan:
- The place: Acme BillPay, a made-up bill-payment app, on a Monday. Its new support bot answers questions about
  AutoPay and fees. The same floor as the lesson diagram: the customer, your app, the LLM, the help center, the
  retriever, the context window tray and the training run.
- The people: Nina, a customer who asks when AutoPay runs. You build the bot.
- The stake: the bot says that AutoPay runs on the due date. The help center says 2 days before. Nina pays late, and
  a late fee follows.
- The steps of the idea: a model knows only its training data; the open book of RAG and its three steps; small docs in
  the prompt; fine-tuning for behavior; the size rule; the two halves and where answers go wrong (the parts of the
  lesson, in order).
- The first fix that fails: fine-tune the model on the help center. The facts come out blurry, each change needs a new
  training run, and nobody can see the source.
- The turn: ask in order: how much text, how often it changes, are sources needed, is it style. Long context for small
  docs, RAG for big or changing docs, fine-tuning for behavior.
- The cost or the limit: a long prompt costs more and reads worse; a small window cuts text with no warning; RAG does
  not cure made-up answers, because a wrong chunk gives a wrong answer.
- The return: Nina gets "2 days before the due date [1]". In your own work, find one wrong bot answer, and ask what was
  in its prompt.

Real panels: each line is copied from the lesson text (content/w05d1.json) or from a lab run on the 32 GB test Mac
(labs/w05/why_rag.py, rag_by_hand.py, context_limit.py, size_check.py). A line can be shortened (columns or lines left
out) or wrapped, never typed new.
"""
import json
from pathlib import Path

HERE = Path(__file__).resolve().parent

HUB = ["cust", "app", "llm", "docs"]
RAG = HUB + ["vdb", "win"]
RULES = {"n": 1, "label": "rules", "mat": "blue"}
QQ = {"n": 1, "label": "question", "mat": "orange"}
def chunk(label="[1] chunk", n=2, mat="purple"): return {"n": n, "label": label, "mat": mat}
EVERY = [RULES, {"n": 9, "label": "every page", "mat": "purple"}, QQ]


def B(say, voice=None, **kw):
    b = {"say": say}
    if voice: b["voice"] = voice
    b.update(kw)
    return b


PANELS = {
    "closed": {"title": "w05/why_rag.py", "kind": "output",
               "src": "labs/w05/why_rag.py, run on the test Mac (the closed-book answer cut to a few of its lines)",
               "lines": ["$ uv run python w05/why_rag.py",
                         "WITHOUT CONTEXT:",
                         " Based on standard billing practices for services like **Acme BillPay**",
                         "*   This date is determined by the user's initial setup when enrolling in AutoPay.",
                         "The most common industry standard for billing systems (including Acme BillPay) when the",
                         "scheduled collection date falls on a holiday or weekend is **the next business day**."]},
    "open": {"title": "w05/why_rag.py", "kind": "output",
             "src": "labs/w05/why_rag.py, run on the test Mac (the CONTEXT lines of the source, then the open-book answer)",
             "lines": ["CONTEXT = \"\"\"From the Acme BillPay help center (autopay.md):",
                       "AutoPay runs 2 days before the due date. If that day is a weekend",
                       "or holiday, it runs the business day before.\"\"\"",
                       "",
                       "WITH CONTEXT:",
                       "*   **When AutoPay runs:** It runs 2 days before the due date.",
                       "*   **What if that day is a weekend or holiday:** It runs the business day before."]},
    "byhand": {"title": "w05/rag_by_hand.py", "kind": "output",
               "src": "labs/w05/rag_by_hand.py: three lines of the source, then its output on the test Mac",
               "lines": ["scores = [len(words(question) & words(p)) for p in PASSAGES]",
                         "prompt = f\"Context:\\n[1] {best}\\n\\nQuestion: {question}\"",
                         "",
                         "$ uv run python w05/rag_by_hand.py \"How much is the late fee?\"",
                         "scores: [1, 0, 4] -> retrieved: The late fee is $30. You can ask for one waiver every 12 months.",
                         "$30 [1]"]},
    "limit": {"title": "w05/context_limit.py", "kind": "output",
              "src": "labs/w05/context_limit.py, run on the test Mac",
              "lines": ["$ uv run python w05/context_limit.py",
                        "sent about    528 tokens   chat model read    581   embedding model read    569",
                        "sent about  2,065 tokens   chat model read  2,231   embedding model read  2,048",
                        "sent about  6,166 tokens   chat model read  6,632   embedding model read  2,048",
                        "sent about 12,316 tokens   chat model read 13,232   embedding model read  2,048"]},
    "size": {"title": "The size rule", "kind": "output",
             "src": "the worked example of the lesson (its printed lines), then labs/w05/size_check.py run on the test Mac",
             "lines": ["# FAQ: 48,000 tokens, fits",
                       "# Dispute rules: 8,000,000 tokens, 40x too big",
                       "",
                       "$ uv run python w05/size_check.py w05",
                       "Under the line: try long context with prompt caching first.",
                       "$ uv run python w05/size_check.py .venv",
                       "About 319 times the line: use RAG."]},
}

STEPS = [
    # ---------------- part 1: a bot that never read your help center
    {"part": 0, "beat": "QUESTION", "title": "The bot sounds sure, and it is wrong",
     "base": {"show": HUB, "llm": "guess"},
     "beats": [
         B("It is Monday at Acme BillPay, a bill-payment app. Nina asks the new support bot when AutoPay runs.",
           mark=["cust"], bubble=["cust", "Nina", "When does AutoPay run?"], move=[["ca", "req", 300], ["al", "req", 1400]]),
         B("The bot answers at once, calm and sure. AutoPay runs on the due date, it says.",
           mark=["llm"], bubble=["bot", "Support bot", "AutoPay runs on the due date.", "bad"], move=[["al", "back", 0, "back"], ["ca", "back", 1100, "back"]]),
         B("But the help center says 2 days before the due date.",
           "But the help center says two days before the due date.",
           mark=["docs"], notes=[["t1", "help center: 2 days before", "mint"]]),
         B("So Nina pays late, and a late fee follows. The bot sounded like it knew.",
           mark=["cust"], notes=[["br", "Nina pays late: a late fee", "danger"]]),
     ]},
    {"part": 0, "beat": "NAME + PREDICT", "title": "A model knows only its training data",
     "base": {"show": HUB, "llm": "guess"},
     "beats": [
         B("A model knows only its training data, the huge pile of text that it learned from.",
           mark=["llm"], notes=[["t1", "training data: frozen", "ink"]]),
         B("That pile stops at a date, the knowledge cutoff. The model never saw the help pages of your product.",
           mark=["llm"], notes=[["t2", "knowledge cutoff: no later text", "mint"]]),
         B("So it guesses from similar products, and it cannot say where the answer came from.",
           mark=["llm"], notes=[["br", "a guess, with no source", "danger"]]),
         B("Make a guess. What does your local model say about the rules of a product that does not exist?",
           mark=["app"]),
     ]},
    {"part": 0, "beat": "SHOW", "title": "Closed book, the local model makes up rules",
     "base": {"show": HUB, "llm": "guess"},
     "beats": [
         B("It gives a long, fluent answer. The lab asks the same question with no context.",
           mark=["llm"], panel="closed"),
         B("It talks about the user setup and the next business day. None of that is in the help center.",
           mark=["llm"], panel="closed"),
         B("A rule such as be accurate does not help. The model has no facts to be accurate with.",
           mark=["llm"], notes=[["br", "no facts: nothing to be accurate with", "danger"]]),
     ]},
    # ---------------- part 2: an open book at question time
    {"part": 1, "beat": "FAMILIAR + NAME", "title": "An open book, with a fast librarian",
     "base": {"show": RAG, "llm": ""},
     "beats": [
         B("Think back to school: in a closed-book exam, you answer from memory. In an open-book exam, you look things up.",
           mark=["llm"]),
         B("Now add a fast librarian. For each question, the librarian brings you five pages, and you answer from them.",
           mark=["vdb"], move=[["dv", "write", 300], ["av", "msg", 1400]]),
         B("In the code, the librarian is the retriever. It searches chunks, short pieces of your docs.",
           mark=["vdb"], notes=[["t1", "retriever: it finds the chunks", "ink"]]),
         B("This is retrieval-augmented generation, or RAG. It gives the model the right facts at question time.",
           "This is retrieval augmented generation, or rag. It gives the model the right facts at question time.",
           mark=["app"], notes=[["br", "RAG: the facts at question time", "ink"]]),
     ]},
    {"part": 1, "beat": "SHOW", "title": "Retrieve, augment, generate",
     "base": {"show": RAG, "llm": ""},
     "beats": [
         B("Nina asks a new question. How much is the late fee?",
           mark=["cust"], bubble=["cust", "Nina", "How much is the late fee?"], move=[["ca", "req", 300]]),
         B("First, retrieve. The retriever finds the closest chunks, usually the top 3 to 5.",
           "First, retrieve. The retriever finds the closest chunks, usually the top three to five.",
           mark=["vdb"], win="good", move=[["av", "req", 0, "back"], ["av", "msg", 1200]], notes=[["t1", "A · retrieve: the top 3 to 5 chunks", "mint"]]),
         B("One chunk says that a $30 late fee applies after 8 PM on the due date.",
           "One chunk says that a thirty dollar late fee applies after eight P M on the due date.",
           mark=["vdb"], win="good", notes=[["t2", "$30 late fee, after 8 p.m.", "sand"]]),
         B("Second, augment. Your code puts that chunk in the prompt as block one, then the question.",
           mark=["win"], win="good", parts=[RULES, chunk(), QQ], notes=[["bl", "B · augment: [1] chunk + question", "mint"]]),
         B("Third, generate. The model answers from that context, and it cites it.",
           mark=["llm"], win="good", parts=[RULES, chunk(), QQ], bubble=["bot", "Support bot", "The late fee is $30 [1].", "good"],
           move=[["al", "msg", 0], ["al", "back", 1200, "back"]], notes=[["br", "C · generate: an answer with [1]", "mint"]]),
     ]},
    {"part": 1, "beat": "SHOW", "title": "The three steps by hand, with shared words",
     "base": {"show": RAG, "llm": "", "win": "good", "parts": [RULES, chunk(), QQ]},
     "beats": [
         B("The lab does the three steps by hand. Its retriever only counts the words that a passage shares with the question.",
           mark=["vdb"], panel="byhand"),
         B("The late fee passage shares 4 words, so it wins. The model answers $30, and it cites block one.",
           "The late fee passage shares four words, so it wins. The model answers thirty dollars, and it cites block one.",
           mark=["vdb"], panel="byhand"),
         B("Ask when automatic payment happens, and every score is 0. It shares no words with AutoPay.",
           "Ask when automatic payment happens, and every score is zero. It shares no words with AutoPay.",
           mark=["vdb"], win="bad", notes=[["t1", "\"automatic payment\": [0, 0, 0]", "danger"]]),
         B("The embeddings of a later lesson match meaning instead of words.",
           mark=["vdb"], notes=[["t2", "embeddings: meaning, not words", "mint"]]),
     ]},
    {"part": 1, "beat": "MORAL", "title": "RAG changes the prompt, never the model",
     "base": {"show": RAG, "llm": "", "win": "good", "parts": [RULES, chunk(), QQ]},
     "beats": [
         B("RAG is no new kind of model, and the model itself never changes. Only the prompt changes from question to question.",
           "RAG is no new kind of model, and the model itself never changes. Only the prompt changes from question to question.",
           mark=["llm"], notes=[["br", "the model never changes", "ink"]]),
         B("So a doc edit reaches the answers as soon as you re-index. You run your ingest script again.",
           "So a doc edit reaches the answers as soon as you re index. You run your ingest script again.",
           mark=["docs"], move=[["dv", "write", 0]], notes=[["t1", "a doc edit: one re-index", "mint"]]),
         B("The picture breaks in one place. A real student also uses memory, and so does the model.",
           mark=["llm"]),
         B("So your prompt tells the model to answer only from the pages, and to say that it does not know otherwise.",
           mark=["win"], notes=[["bl", "answer only from the pages", "ink"]]),
     ]},
    # ---------------- part 3: small docs, everything in the prompt
    {"part": 2, "beat": "OBVIOUS FIX", "title": "Small docs fit in the prompt",
     "base": {"show": HUB + ["win"], "llm": "", "parts": EVERY, "docs": 5},
     "beats": [
         B("Now picture the help center in its first year: 40 pages. Why build a search system for 40 pages?",
           "Now picture the help center in its first year: forty pages. Why build a search system for forty pages?",
           mark=["docs"], parts=[]),
         B("Paste every page into every call. This is long context, and it is often the simplest choice.",
           mark=["win"], move=[["da", "msg", 0], ["da", "msg", 600]], notes=[["t1", "long context: every page, every call", "ink"]]),
         B("Anthropic gives a size line. Under about 200,000 tokens, roughly 500 pages, the whole knowledge base can go in the prompt.",
           "Anthropic gives a size line. Under about two hundred thousand tokens, roughly five hundred pages, the whole knowledge base can go in the prompt.",
           mark=["win"], notes=[["bl", "under 200,000 tokens: it fits", "mint"]]),
         B("In their tests, prompt caching cut latency by more than half, and cost by up to 90%.",
           "In their tests, prompt caching cut latency by more than half, and cost by up to ninety percent.",
           mark=["app"], move=[["al", "msg", 0]], notes=[["br", "caching: cost down by up to 90%", "sand"]]),
     ]},
    {"part": 2, "beat": "PAIN", "title": "Long prompts cost more and read worse",
     "base": {"show": HUB + ["win"], "llm": "", "parts": [RULES, {"n": 9, "label": "every page", "mat": "purple"}, QQ], "docs": 9},
     "beats": [
         B("The costs show up as the docs grow. You pay for every input token on every call.",
           mark=["win"], parts=[RULES, {"n": 10, "label": "every page", "mat": "purple"}, QQ], move=[["da", "msg", 0]], notes=[["t1", "every call: every input token", "danger"]]),
         B("With Claude Haiku 5.5, a prompt above 100,000 tokens costs five times as much for each token.",
           "With Claude Haiku five point five, a prompt above one hundred thousand tokens costs five times as much for each token.",
           mark=["llm"], notes=[["t2", "Haiku 5.5: over 100,000 tokens, 5×", "sand"]]),
         B("Models also use long prompts less well as the prompts grow. That is context rot.",
           mark=["llm"], notes=[["br", "context rot: worse with length", "danger"]]),
         B("And past the context window of the model, the docs do not fit at all.",
           mark=["win"], parts=[RULES, {"n": 11, "label": "every page", "mat": "purple"}, {"n": 2, "label": "cut", "mat": "purple", "dim": True}], notes=[["bl", "past the window: no fit", "danger"]]),
     ]},
    {"part": 2, "beat": "BREAK + SHOW", "title": "A small window cuts the text with no warning",
     "base": {"show": HUB + ["win"], "llm": "", "parts": [RULES, {"n": 9, "label": "every page", "mat": "purple"}, QQ]},
     "beats": [
         B("On your Mac, watch for one trap. Ollama sets the default window from the GPU memory.",
           "On your Mac, watch for one trap. Ollama sets the default window from the G P U memory.",
           mark=["win"], notes=[["t1", "under 24 GiB: 4,096 tokens", "mint"]]),
         B("Under 24 GiB, the default is 4,096 tokens. The 32 GB test Mac gets 32,768.",
           "Under twenty-four gibibytes, the default is four thousand ninety-six tokens. The thirty-two gigabyte test Mac gets thirty-two thousand seven hundred sixty-eight.",
           mark=["win"], notes=[["t2", "test Mac: 32,768 tokens", "mint"]]),
         B("The embedding model reads 2,048 tokens at most. Ollama cuts a longer text, and it gives no warning.",
           "The embedding model reads two thousand forty-eight tokens at most. Ollama cuts a longer text, and it gives no warning.",
           mark=["win"], notes=[["bl", "embedding model: 2,048 tokens", "danger"]]),
         B("The lab sends longer and longer texts to two local models, and prints what each one read.",
           mark=["app"], panel="limit"),
         B("The chat model read each text in full. The embedding model stopped at 2,048 every time, with no error.",
           "The chat model read each text in full. The embedding model stopped at two thousand forty-eight every time, with no error.",
           mark=["app"], panel="limit"),
     ]},
    # ---------------- part 4: fine-tuning teaches style and format
    {"part": 3, "beat": "OBVIOUS FIX", "title": "Train the facts into the model?",
     "base": {"show": HUB + ["train", "ex"], "llm": ""},
     "beats": [
         B("Then the docs grow again. Why not train the model on the help center, so it knows the facts for good?",
           mark=["ex"], move=[["et", "write", 300], ["tl", "write", 1400]]),
         B("That is fine-tuning. You train the model further on your own examples, and it changes the weights of the model.",
           "That is fine tuning. You train the model further on your own examples, and it changes the weights of the model.",
           mark=["train"], notes=[["bm", "fine-tuning: it changes the weights", "ink"]], move=[["tl", "write", 0]]),
         B("Fine-tuning is good at a style or an output format.",
           mark=["llm"], notes=[["br", "good for: style and format", "mint"]]),
     ]},
    {"part": 3, "beat": "BREAK + MORAL", "title": "Fine-tuning stores facts poorly",
     "base": {"show": HUB + ["train", "ex"], "llm": "guess"},
     "beats": [
         B("But it is a poor place for facts. A study from late 2023 found that RAG did better.",
           "But it is a poor place for facts. A study from late twenty twenty-three found that RAG did better.",
           mark=["llm"], notes=[["bm", "a 2023 study: RAG did better", "sand"]]),
         B("Training moves the weights a little toward each example. So one mention of a fact barely moves them.",
           mark=["train"], move=[["tl", "write", 0]]),
         B("Every doc change also means a new training run, and a new model to test and deploy.",
           mark=["ex"], move=[["et", "write", 0], ["tl", "write", 1100]], notes=[["br", "a fee changes: a new training run", "danger"]]),
         B("And you cannot point to the document that an answer came from. Auditors and support agents ask for it.",
           mark=["llm"], notes=[["t1", "no source to point to", "danger"]]),
         B("Fine-tuning changes how the model behaves. Facts that change go in the prompt.",
           mark=["llm"], notes=[["t2", "behavior: fine-tune · facts: the prompt", "ink"]]),
     ]},
    # ---------------- part 5: size first, then change, then sources
    {"part": 4, "beat": "TURN", "title": "Size first, then change, then sources",
     "base": {"show": RAG, "llm": "", "win": "good", "parts": [RULES, chunk("top chunks", 3), QQ]},
     "beats": [
         B("So which option wins? A benchmark called LaRA tested 11 models, and no single option won.",
           "So which option wins? A benchmark called LaRA tested eleven models, and no single option won.",
           mark=["app"], notes=[["t1", "LaRA: no silver bullet", "sand"]]),
         B("So ask four questions, in order. First, how much text is there?",
           mark=["docs"], notes=[["t2", "1. size  2. change  3. sources  4. style", "ink"]]),
         B("Second, how often does it change? Weekly changes favor RAG, because a change is a re-index.",
           "Second, how often does it change? Weekly changes favor RAG, because a change is a re index.",
           mark=["vdb"], move=[["dv", "write", 0]], notes=[["bl", "weekly changes: RAG", "mint"]]),
         B("Third, do users need sources? RAG controls exactly what enters each prompt.",
           mark=["win"], notes=[["br", "sources and access rules: RAG", "mint"]]),
         B("Fourth, is the real problem style or format? Try a better prompt first, then fine-tuning.",
           mark=["llm"], notes=[["bm", "style: a prompt first, then fine-tune", "ink"]]),
     ]},
    {"part": 4, "beat": "SHOW", "title": "Multiply pages by 800, and compare",
     "base": {"show": HUB + ["win"], "llm": "", "parts": [{"n": 3, "label": "FAQ", "mat": "purple"}]},
     "beats": [
         B("For the size, multiply pages by about 800 tokens. That is a safe high guess for a dense page.",
           "For the size, multiply pages by about eight hundred tokens. That is a safe high guess for a dense page.",
           mark=["docs"], notes=[["t1", "pages × 800 tokens", "ink"]]),
         B("A FAQ of 60 pages is 48,000 tokens. It fits, so put all of it in a cached system prompt.",
           "A FAQ of sixty pages is forty-eight thousand tokens. It fits, so put all of it in a cached system prompt.",
           mark=["win"], notes=[["bl", "FAQ: 48,000 tokens · it fits", "mint"]]),
         B("The dispute rules are 8 million tokens, 40 times the line, and they change weekly. They need RAG.",
           "The dispute rules are eight million tokens, forty times the line, and they change weekly. They need RAG.",
           mark=["win"], parts=[{"n": 12, "label": "dispute rules", "mat": "purple"}, {"n": 4, "label": "cut", "mat": "purple", "dim": True}],
           notes=[["br", "dispute rules: 40 times the line", "danger"]]),
         B("The worked example prints both. The lab script measures two real folders on your Mac.",
           mark=["app"], panel="size"),
     ]},
    # ---------------- part 6: two halves, and where answers go wrong
    {"part": 5, "beat": "NAME", "title": "Two halves share one embedding model",
     "base": {"show": RAG, "llm": "", "parts": []},
     "beats": [
         B("Open the RAG box, and you find two halves. Both rest on an embedding model.",
           mark=["vdb"]),
         B("It turns a text into a vector, a list of numbers. Texts with similar meaning get similar numbers.",
           mark=["vdb"], notes=[["t1", "vector: similar meaning, similar numbers", "ink"]]),
         B("Ingest runs offline, when the docs change. It splits the docs into chunks, embeds each chunk and stores the vectors.",
           mark=["docs"], move=[["dv", "write", 0], ["dv", "write", 700]], notes=[["bl", "ingest: offline", "sand"]]),
         B("Query runs online, on every question. It embeds the question with the same model and finds the closest chunks.",
           mark=["vdb"], move=[["ca", "req", 0], ["av", "req", 1100, "back"]], notes=[["br", "query: every question, same model", "violet"]]),
     ]},
    {"part": 5, "beat": "MORAL + RECAP", "title": "A wrong chunk means a wrong answer",
     "base": {"show": RAG, "llm": "", "parts": [RULES, chunk("late fee"), QQ], "win": "bad"},
     "beats": [
         B("RAG does not cure made-up answers. Nina asks about AutoPay, and the retriever brings the late fee chunk.",
           mark=["vdb"], bubble=["cust", "Nina", "When does AutoPay run?"], move=[["ca", "req", 0], ["av", "msg", 1100]], notes=[["t1", "retrieved: the late fee chunk", "danger"]]),
         B("The right fact never reaches the prompt, so no model can recover it.",
           mark=["llm"], bubble=["bot", "Support bot", "I do not know.", "bad"], move=[["al", "back", 0, "back"]]),
         B("Many teams tune the prompt when the bug is in retrieval. When an answer is wrong, look first at what the retriever found.",
           mark=["vdb"], notes=[["t2", "look first at what the retriever found", "ink"]]),
     ]},
    {"part": 5, "beat": "RETURN", "title": "With the right chunk, Nina gets her answer",
     "base": {"show": RAG, "llm": "", "parts": [RULES, chunk("AutoPay"), QQ], "win": "good"},
     "beats": [
         B("Back to Monday. With the right chunk, Nina gets 2 days before the due date, with block one as the source.",
           "Back to Monday. With the right chunk, Nina gets two days before the due date, with block one as the source.",
           mark=["cust"], bubble=["bot", "Support bot", "2 days before the due date [1].", "good"],
           move=[["ca", "back", 0, "back"]]),
         B("In your own work, find one wrong bot answer. Then ask what was in its prompt.",
           mark=["app"], notes=[["br", "a wrong answer: read its prompt", "ink"]]),
     ]},
]

STORY = {
    "slug": "w05d1-concept", "lesson": "w05d1", "kind": "concept",
    "title": "Why RAG",
    "claim": "A model knows only its training data. Put small docs in the prompt, retrieve from big ones, and fine-tune only behavior.",
    "plan": [l.strip("- ").replace("\n  ", " ") for l in __doc__.split("The plan:")[1].split("Real panels:")[0].strip().split("\n- ")],
    "panels": PANELS,
    "steps": STEPS,
}

if __name__ == "__main__":
    out = HERE / "w05d1.json"
    out.write_text(json.dumps(STORY, ensure_ascii=False, indent=1) + "\n")
    print("wrote", out, len(STEPS), "steps,", sum(len(s["beats"]) for s in STEPS), "beats")
