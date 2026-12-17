#!/usr/bin/env python3
"""The concept video of w06d2, "Reranking": writes redo/content/concept/w06d2.json (plan: redo/CONCEPT-VIDEOS.md).

The plan:
- The place: the help chat of your bill-payment app. The same floor as the lesson diagram: the customer, your app, the
  LLM, hybrid search and the reranker, with a hosted reranker or the chat model as a judge on the side.
- The people: Max, a customer who asks if he can get his money back when a payment fails. You build the bot.
- The stake: the right chunk is found at rank 6, but the bot sends only the top 4. The model never sees it, and Max
  gets a vague reply about refunds.
- The steps of the idea: the rough top of a fast search; retrieve wide, then rerank; the bi-encoder and the
  cross-encoder; rent a reranker or run one; the chat model as a judge; the size of the pool, and when to skip it
  (the parts of the lesson, in order).
- The first fix that fails: send 20 chunks to the model. It costs more tokens, and the answer gets lost in noise.
- The turn: a second, careful stage. A cross-encoder reads the question and each chunk together, and puts the best on
  top.
- The cost or the limit: one model run for each pair; vendor scores are not probabilities; a reranker cannot promote a
  chunk that never reached the pool; it does not always help.
- The return: Max gets the answer about failed payments. In your code, print the pool first.

Real panels: each line is copied from the lesson text (content/w06d2.json) or from a lab run on the 32 GB test Mac
(labs/w06/pool_peek.py, rerank_cost.py, llm_rerank_fallback.py, `python -m rag.rerank --llm`). A line can be shortened
(columns or lines left out), never typed new. The cross-encoder labs need sentence-transformers, which the test Mac
does not have installed, so no cross-encoder output is shown. The pictures are the stage of the lesson
(redo/site/scenes/w06d2.js), drawn by the scene file with its own notes.
"""
import json
from pathlib import Path

HERE = Path(__file__).resolve().parent


def B(say, voice=None, **kw):
    b = {"say": say}
    if voice: b["voice"] = voice
    b.update(kw)
    return b


def SB(s, b): return {"s": s, "b": b}


PANELS = {
    "pool": {"title": "w06/pool_peek.py", "kind": "output",
             "src": "labs/w06/pool_peek.py, run on the test Mac (ranks 7 to 20 left out)",
             "lines": ["$ uv run python w06/pool_peek.py",
                       " 1  failed-payments.md#2       <-- right doc",
                       " 2  return-codes.md#1",
                       " 3  failed-payments.md#1       <-- right doc",
                       " 4  failed-payments.md#3       <-- right doc   ---- the model sees only the 4 above this line",
                       " 5  failed-payments.md#0       <-- right doc",
                       " 6  payment-methods.md#2"]},
    "cost": {"title": "w06/rerank_cost.py", "kind": "output",
             "src": "labs/w06/rerank_cost.py, run on the test Mac (example prices of the lesson)",
             "lines": ["POOL, CHUNK_TOKENS, QUESTION_TOKENS = 40, 400, 30",
                       "",
                       "$ uv run python w06/rerank_cost.py",
                       "17,200 tokens per question",
                       "  rerank-3       $0.86 per 1,000 questions",
                       "  rerank-3-lite  $0.34 per 1,000 questions"]},
    "llm": {"title": "python -m rag.rerank --llm", "kind": "output",
            "src": "labs/rag/rerank.py --llm, run on the test Mac with the local chat model (the hybrid top 4 line left out)",
            "lines": ["$ uv run python -m rag.rerank --llm \"Can I get my money back if a payment fails?\"",
                      "reranked 20 in 4.03s with the LLM:",
                      "     8.00  failed-payments.md#2",
                      "     7.00  return-codes.md#1",
                      "     6.00  failed-payments.md#1",
                      "     5.00  failed-payments.md#3"]},
    "fallback": {"title": "w06/llm_rerank_fallback.py", "kind": "output",
                 "src": "labs/w06/llm_rerank_fallback.py, run on the test Mac (the long lists wrapped)",
                 "lines": ["$ uv run python w06/llm_rerank_fallback.py",
                           "hybrid order:   ['failed-payments.md#2', 'return-codes.md#1', 'failed-payments.md#1',",
                           "                 'failed-payments.md#3', 'failed-payments.md#0']",
                           "after rerank:   ['failed-payments.md#2', 'return-codes.md#1', 'failed-payments.md#1',",
                           "                 'failed-payments.md#3', 'failed-payments.md#0']",
                           "scores used:    [0, -1, -2, -3, -4]"]},
}

STEPS = [
    # ---------------- part 1: found at rank 6, lost to the model
    {"part": 0, "beat": "QUESTION", "title": "Found at rank 6, lost to the model",
     "base": {"show": [], "parts": SB(0, 0)},
     "beats": [
         B("Max opens the help chat. He asks if he can get his money back when a payment fails."),
         B("Your hybrid search does its job. The chunk about failed payments is in the results, at rank 6.",
           "Your hybrid search does its job. The chunk about failed payments is in the results, at rank six.",
           parts=SB(0, 1)),
         B("But your bot sends only the top 4 chunks to the model.",
           "But your bot sends only the top four chunks to the model.",
           parts=SB(0, 2)),
         B("The model never sees the answer, so Max gets a vague reply about refunds.",
           parts=SB(0, 3)),
         B("So was the chunk found or not? For the model, rank 6 is as bad as not found.",
           "So was the chunk found or not? For the model, rank six is as bad as not found.",
           parts=SB(0, 3)),
     ]},
    {"part": 0, "beat": "PAIN", "title": "A fast search has a rough top",
     "base": {"show": [], "parts": SB(0, 3)},
     "beats": [
         B("Why is the top of the list rough? The first search must be fast over every chunk."),
         B("So it uses work from ingest: chunk vectors and word counts. The question and the chunk never meet."),
         B("Each chunk vector sums up the whole chunk. It cannot focus on the one part that this question needs."),
         B("Perhaps you send 20 chunks instead. Then you pay for more tokens, and the answer gets lost in noise.",
           "Perhaps you send twenty chunks instead. Then you pay for more tokens, and the answer gets lost in noise.",
           notes=[["r", "20 chunks: more tokens, more noise", "danger"]]),
     ]},
    {"part": 0, "beat": "SHOW", "title": "Print the pool, and find the cut",
     "base": {"show": [], "parts": SB(0, 3)},
     "beats": [
         B("The lab prints the top 20 of hybrid search, and it marks the right document.",
           "The lab prints the top twenty of hybrid search, and it marks the right document.",
           panel="pool"),
         B("On the test Mac, the right document is first. But one of its chunks sits at rank 5, below the cut.",
           "On the test Mac, the right document is first. But one of its chunks sits at rank five, below the cut.",
           panel="pool"),
         B("Your model and your docs give other ranks. So print the pool before you trust the top 4.",
           "Your model and your docs give other ranks. So print the pool before you trust the top four.",
           notes=[["r", "print the pool first", "ink"]]),
     ]},
    {"part": 0, "beat": "NAME + MORAL", "title": "Retrieve wide, then rerank",
     "base": {"show": [], "parts": SB(1, 0)},
     "beats": [
         B("The fix is a second stage. Take a wide shortlist from search, and score each item again, more carefully."),
         B("This second stage is a reranker. The first stage aims for recall: the right chunk is somewhere in the pool.",
           parts=SB(1, 1)),
         B("The second stage aims for precision: the right chunk is at the top. Search teams call this shape retrieve then rerank.",
           parts=SB(1, 2)),
         B("A reranker only reorders what it gets. It cannot promote a chunk that never reached the pool.",
           parts=SB(1, 2), notes=[["l", "not in the pool: no rescue", "danger"]]),
     ]},
    # ---------------- part 2: one model reads apart, one reads together
    {"part": 1, "beat": "FAMILIAR + NAME", "title": "A bi-encoder reads apart, ahead of time",
     "base": {"show": [], "parts": SB(2, 0)},
     "beats": [
         B("Your embedding model is a bi-encoder. It encodes the question and each chunk separately."),
         B("Then it compares two vectors. The chunk vectors come from ingest, once, so search is fast."),
         B("Ask about R02. The bi-encoder can give the R01 chunk 0.81 and the R02 chunk 0.80, nearly a tie.",
           "Ask about R zero two. The bi-encoder can give the R zero one chunk zero point eight one, and the R zero two chunk zero point eight, nearly a tie."),
     ]},
    {"part": 1, "beat": "NAME", "title": "A cross-encoder reads both together",
     "base": {"show": [], "parts": SB(2, 1)},
     "beats": [
         B("A cross-encoder reads the question and one chunk together, as a single input."),
         B("Every word of the question can look at every word of the chunk. It gives one relevance score for the pair.",
           parts=SB(2, 2)),
         B("So it sees that R02 in the question matches R02 Account closed in the chunk.",
           "So it sees that R zero two in the question matches R zero two, account closed, in the chunk.",
           parts=SB(2, 2)),
         B("In the example, it scores R02 at 9.4 and R01 at 1.2. These numbers are made up.",
           "In the example, it scores R zero two at nine point four, and R zero one at one point two. These numbers are made up.",
           parts=SB(2, 2)),
     ]},
    {"part": 1, "beat": "PAIN + MAP", "title": "One model run for every pair",
     "base": {"show": [], "parts": SB(2, 3)},
     "beats": [
         B("That accuracy has a price. The question is part of the input, so nothing is ready ahead of time."),
         B("For 10,000 sentences, a cross-encoder needs about 65 hours for every pair. A bi-encoder needs about 5 seconds.",
           "For ten thousand sentences, a cross-encoder needs about sixty-five hours for every pair. A bi-encoder needs about five seconds."),
         B("So you use both. Search picks about 20 candidates, the cross-encoder scores those 20 pairs, and you keep the best 4.",
           "So you use both. Search picks about twenty candidates, the cross-encoder scores those twenty pairs, and you keep the best four.",
           parts=SB(1, 2)),
         B("The course model is about 90 MB, and it runs on the Apple GPU. It learned from English web search, so test it on your own questions.",
           "The course model is about ninety megabytes, and it runs on the Apple G P U. It learned from English web search, so test it on your own questions.",
           parts=SB(1, 2), notes=[["l", "test it on your own questions", "ink"]]),
     ]},
    # ---------------- part 3: rent a reranker, or run your own
    {"part": 2, "beat": "SHOW", "title": "Rent a reranker, or run one",
     "base": {"show": [], "parts": SB(3, 0)},
     "beats": [
         B("You can also rent a reranker. Cohere and Voyage AI lead the hosted market."),
         B("Voyage lists rerank-3 at $0.05 for each million tokens. Open models, such as the bge-reranker family, run on your own machine.",
           "Voyage lists rerank three at five cents for each million tokens. Open models, such as the B G E reranker family, run on your own machine.",
           parts=SB(3, 1)),
         B("The vendor benchmarks contradict each other. Treat them as reasons to try a model, and never as proof for your data.",
           parts=SB(3, 1)),
         B("The lab prices a pool of 40 chunks for 1,000 questions, with the example prices.",
           "The lab prices a pool of forty chunks for a thousand questions, with the example prices.",
           panel="cost"),
     ]},
    {"part": 2, "beat": "BREAK", "title": "A score of 0.8 is not 80 percent",
     "base": {"show": [], "parts": SB(3, 2)},
     "beats": [
         B("One more trap. Rerank scores are not probabilities."),
         B("Cohere calls its scores query-dependent. So a score of 0.8 does not mean 80 percent relevant.",
           "Cohere calls its scores query dependent. So a score of zero point eight does not mean eighty percent relevant."),
         B("For a cutoff, rerank 30 to 50 typical questions with borderline chunks. Use the average score, and do it again for each new model.",
           "For a cutoff, rerank thirty to fifty typical questions with borderline chunks. Use the average score, and do it again for each new model.",
           notes=[["l", "cutoff: 30 to 50 borderline pairs", "ink"]]),
     ]},
    # ---------------- part 4: ask the chat model to judge
    {"part": 3, "beat": "NAME + SHOW", "title": "The chat model can judge too",
     "base": {"show": [], "parts": SB(4, 0)},
     "beats": [
         B("Perhaps you want no other model. Then ask the chat model to grade the passages."),
         B("Pointwise, it scores each passage on its own, from 0 to 10. Listwise, it puts all the passages in order at once.",
           "Pointwise, it scores each passage on its own, from zero to ten. Listwise, it puts all the passages in order at once.",
           parts=SB(4, 1)),
         B("On the test Mac, the local model scored 20 chunks in about 4 seconds.",
           "On the test Mac, the local model scored twenty chunks in about four seconds.",
           panel="llm"),
         B("One study found listwise judging slightly better than a cross-encoder, at 9 times the cost and 35 times the latency.",
           "One study found listwise judging slightly better than a cross-encoder, at nine times the cost and thirty-five times the latency.",
           parts=SB(4, 2)),
     ]},
    {"part": 3, "beat": "MORAL + SHOW", "title": "No JSON in the reply: keep the hybrid order",
     "base": {"show": [], "parts": SB(4, 3)},
     "beats": [
         B("The chat model can also send a reply that is not JSON. Then the code keeps the hybrid order."),
         B("The lab fakes a chatty reply on purpose. The order after rerank is the hybrid order, and nothing crashes.",
           panel="fallback"),
         B("If the reranker fails, keep the hybrid order. Never fail the whole answer.",
           notes=[["l", "reranker fails: keep the hybrid order", "ink"]]),
     ]},
    {"part": 3, "beat": "SHOW", "title": "A chat model can teach a small reranker",
     "base": {"show": [], "parts": SB(4, 3)},
     "beats": [
         B("The support bot of Intercom, called Fin, tells a real story. First, they paid for a hosted reranker, and found it costly."),
         B("Next, an LLM reranker made the answers better, but at first it added about 5 seconds.",
           "Next, an L L M reranker made the answers better, but at first it added about five seconds."),
         B("Then they used the LLM as a teacher. Its scores trained a small cross-encoder of their own.",
           "Then they used the L L M as a teacher. Its scores trained a small cross-encoder of their own."),
         B("By their numbers, NDCG@10 rose from 0.570 to 0.665. The cost fell by about 80 percent, at the same 150 ms.",
           "By their numbers, the ranking score rose from zero point five seven to zero point six six five. The cost fell by about eighty percent, at the same hundred fifty milliseconds.",
           notes=[["l", "NDCG@10: 0.570 to 0.665", "sand"]]),
     ]},
    # ---------------- part 5: how wide a pool, and when to skip it
    {"part": 4, "beat": "PREDICT", "title": "A harder case: the right chunk at rank 35",
     "base": {"show": [], "parts": SB(5, 0)},
     "beats": [
         B("Now a harder case. The right chunk for a question sits at rank 35 of hybrid search.",
           "Now a harder case. The right chunk for a question sits at rank thirty-five of hybrid search."),
         B("You rerank the top 20 with a strong cross-encoder. Make a guess: what happens to chunk 35?",
           "You rerank the top twenty with a strong cross-encoder. Make a guess: what happens to chunk thirty-five?"),
     ]},
    {"part": 4, "beat": "BREAK + MAP", "title": "The reranker sees only the pool",
     "base": {"show": [], "parts": SB(5, 1)},
     "beats": [
         B("Nothing happens. A pool of 20 never holds rank 35, so no reranker can rescue it.",
           "Nothing happens. A pool of twenty never holds rank thirty-five, so no reranker can rescue it."),
         B("Two numbers control reranking: the pool that goes in, and the top K that comes out. Start with 20 in and 4 out.",
           "Two numbers control reranking: the pool that goes in, and the top K that comes out. Start with twenty in and four out.",
           parts=SB(5, 2)),
         B("A pool of 4 that outputs 4 only shuffles the same chunks. A bigger pool costs time for each extra pair.",
           "A pool of four that outputs four only shuffles the same chunks. A bigger pool costs time for each extra pair.",
           parts=SB(5, 2)),
     ]},
    {"part": 4, "beat": "MORAL", "title": "Reranking does not always help",
     "base": {"show": [], "parts": SB(5, 2)},
     "beats": [
         B("Reranking does not always help. In a study on bank reports, it hurt when the first stage was already strong."),
         B("In a study from Anthropic, reranking cut the top-20 failures from 2.9 to 1.9 percent.",
           "In a study from Anthropic, reranking cut the top twenty failures from two point nine to one point nine percent.",
           notes=[["l", "top-20 failures: 2.9% to 1.9%", "sand"]]),
         B("Results depend on the data. So run both versions on your own questions."),
     ]},
    {"part": 4, "beat": "RETURN", "title": "Max gets the answer about failed payments",
     "base": {"show": [], "parts": SB(1, 2)},
     "beats": [
         B("Back to Max. Search takes 20 chunks, the reranker puts the chunk about failed payments on top, and the model reads it.",
           "Back to Max. Search takes twenty chunks, the reranker puts the chunk about failed payments on top, and the model reads it."),
         B("In your own code, print the pool first. Then check where the right chunk lands before and after the reranker.",
           notes=[["l", "print the pool, then rerank", "ink"]]),
     ]},
]

STORY = {
    "slug": "w06d2-concept", "lesson": "w06d2", "kind": "concept",
    "title": "Reranking",
    "claim": "Retrieve wide, then rerank. A second, careful model puts the right chunk on top, but only if it is in the pool.",
    "plan": [l.strip("- ").replace("\n  ", " ") for l in __doc__.split("The plan:")[1].split("Real panels:")[0].strip().split("\n- ")],
    "panels": PANELS,
    "steps": STEPS,
}

if __name__ == "__main__":
    out = HERE / "w06d2.json"
    out.write_text(json.dumps(STORY, ensure_ascii=False, indent=1) + "\n")
    print("wrote", out, len(STEPS), "steps,", sum(len(s["beats"]) for s in STEPS), "beats")
