#!/usr/bin/env python3
"""The concept video of w06d1, "Hybrid search": writes redo/content/concept/w06d1.json (plan: redo/CONCEPT-VIDEOS.md).

The plan:
- The place: the help chat of your bill-payment app, on a Monday morning. The same floor as the lesson diagram: the
  customer, your app, the LLM, vector search, BM25 keyword search and the RRF fusion.
- The people: Emma, a customer whose payment came back from the bank with the code R03. You build the bot.
- The stake: the bot explains R01, not enough money. Emma adds funds and pays again, and the payment comes back with
  R03 again.
- The steps of the idea: one short code barely moves a vector; BM25 gives rare words more weight; the two searches
  have opposite blind spots; RRF merges the lists by rank; hybrid search inside Postgres (the parts of the lesson,
  in order).
- The first fix that fails: add the BM25 score and the cosine score. BM25 has no fixed range, so it drowns out the
  vectors every time.
- The turn: merge by rank with RRF. A good place in both lists beats a great place in one.
- The cost or the limit: BM25 breaks on typos and words that the docs never use; Postgres full-text search is not BM25,
  because its ranking gives rare words no extra weight.
- The return: Emma gets the R03 answer: the bank found no account. In your own search code, find one question with an
  exact code, and check where its chunk lands.

Real panels: each line is copied from the lesson text (content/w06d1.json) or from a lab run on the 32 GB test Mac
(labs/rag/hybrid.py, labs/w06/idf_peek.py, labs/w06/three_way.py, the rrf one-liner of the try box). A line can be
shortened (columns or lines left out), never typed new. The pictures are the stage of the lesson
(redo/site/scenes/w06d1.js), drawn by the scene file with its own notes.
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
    "vector": {"title": "rag/hybrid.py", "kind": "output",
               "src": "labs/rag/hybrid.py \"What does R03 mean?\", run on the test Mac (the cos column of its hybrid list)",
               "lines": ["$ uv run python -m rag.hybrid \"What does R03 mean?\"",
                         "  cos 0.62  return-codes.md#3",
                         "  cos 0.54  return-codes.md#2",
                         "  cos 0.53  return-codes.md#1",
                         "  cos 0.51  return-codes.md#4"]},
    "idf": {"title": "w06/idf_peek.py", "kind": "output",
            "src": "labs/w06/idf_peek.py, run on the test Mac",
            "lines": ["$ uv run python w06/idf_peek.py",
                      "question tokens: ['return', 'code', 'r03', 'mean']",
                      "  r03       3.15",
                      "  returned  2.30",
                      "  autopay   1.85",
                      "  payment   0.69",
                      "  bounced   not in any chunk"]},
    "three": {"title": "w06/three_way.py", "kind": "output",
              "src": "labs/w06/three_way.py, run on the test Mac",
              "lines": ["question                                       bm25 vector hybrid",
                        "What does R03 mean?                                 1      1      1",
                        "My payment bounced. Will you try it again?          1      1      1",
                        "Is paying by debit card free?                       1      1      1",
                        "When does autopy take the money?                    -      1      2",
                        "Can I cancel a payment that says Processing?        1      1      1",
                        "",
                        "hit@4: bm25 4/5   vector 5/5   hybrid 5/5"]},
    "fuse": {"title": "Fuse two lists by hand", "kind": "output",
             "src": "the worked example of the lesson (step 3), then the rrf one-liner of the try box run on the test Mac (its output wrapped)",
             "lines": ["R03: 1/(60+1) + 1/(60+3) = 0.0164 + 0.0159 = 0.0323",
                       "R01:            1/(60+1) = 0.0164",
                       "R02:            1/(60+2) = 0.0161",
                       "",
                       "$ uv run python -c \"from rag.hybrid import rrf; print(rrf([['a', 'b', 'c'], ['c', 'a', 'd']]))\"",
                       "[('a', 0.03252247488101534), ('c', 0.032266458495966696),",
                       " ('b', 0.016129032258064516), ('d', 0.015873015873015872)]"]},
    "sql": {"title": "w06/hybrid.sql", "kind": "code",
            "src": "labs/w06/hybrid.sql (the lesson file), lines of the query (a comment left out)",
            "lines": ["  SELECT c.id, ROW_NUMBER() OVER (ORDER BY ts_rank_cd(c.tsv, q.tsq) DESC) AS rnk",
                      "  SELECT c.id, ROW_NUMBER() OVER (ORDER BY c.embedding <=> q.qvec) AS rnk",
                      "SELECT COALESCE(kw.id, vec.id) AS id, kw.rnk AS kw_rank, vec.rnk AS vec_rank,",
                      "       ROUND(COALESCE(1.0 / (60 + kw.rnk), 0) + COALESCE(1.0 / (60 + vec.rnk), 0), 4) AS rrf",
                      "FROM kw FULL OUTER JOIN vec ON kw.id = vec.id"]},
}

STEPS = [
    # ---------------- part 1: a search that blurs R03
    {"part": 0, "beat": "QUESTION", "title": "The bot explains R01 for a question about R03",
     "base": {"show": [], "parts": SB(0, 0)},
     "beats": [
         B("It is Monday morning. Emma opens the help chat of your bill-payment app."),
         B("A payment came back from the bank with a short code. She types: What does R03 mean?",
           "A payment came back from the bank with a short code. She types: what does R zero three mean?"),
         B("Your bot searches by meaning. The chunks for R01, R02 and R03 come back close together.",
           "Your bot searches by meaning. The chunks for R zero one, R zero two and R zero three come back close together.",
           parts=SB(0, 1)),
         B("The bot explains R01: the account did not have enough money.",
           "The bot explains R zero one: the account did not have enough money.",
           parts=SB(0, 2)),
         B("Emma adds funds and pays again. The payment comes back a second time, with R03 again.",
           "Emma adds funds and pays again. The payment comes back a second time, with R zero three again.",
           parts=SB(0, 3), notes=[["l", "Emma pays again: R03 again", "danger"]]),
     ]},
    {"part": 0, "beat": "FAMILIAR + NAME", "title": "One short code barely moves a vector",
     "base": {"show": [], "parts": SB(1, 0)},
     "beats": [
         B("Vector search compares the embedding of the question with the embedding of each chunk."),
         B("An embedding squeezes the whole chunk into one list of numbers. A short code like R03 is one small piece of that chunk.",
           "An embedding squeezes the whole chunk into one list of numbers. A short code like R zero three is one small piece of that chunk.",
           parts=SB(1, 1)),
         B("All the return-code chunks say that your bank sent the payment back. So their vectors sit close together.",
           parts=SB(1, 2)),
         B("The question lands in the middle of that group. Vector search can rank the R01 chunk first.",
           "The question lands in the middle of that group. Vector search can rank the R zero one chunk first.",
           parts=SB(1, 2), notes=[["l", "card codes, plan names, $25, 8 pm", "sand"]]),
     ]},
    {"part": 0, "beat": "SHOW", "title": "The code chunks score close together",
     "base": {"show": [], "parts": SB(1, 2)},
     "beats": [
         B("On the test Mac, the vector search put R03 first this time.",
           "On the test Mac, the vector search put R zero three first this time."),
         B("But look at the scores. The four code chunks sit within a few hundredths of each other.",
           panel="vector"),
         B("With a group that tight, the order is close to a coin toss. A plain word match never makes that mistake.",
           notes=[["r", "only one chunk contains r03", "mint"]]),
     ]},
    # ---------------- part 2: BM25, rare words weigh more
    {"part": 1, "beat": "FAMILIAR", "title": "A rare word tells you more",
     "base": {"show": [], "parts": SB(2, 0)},
     "beats": [
         B("Suppose that you search a stack of fifty help pages by hand, for the word payment. Forty pages contain it."),
         B("That match tells you almost nothing. Now search for R03: one page contains it, and you are done.",
           "That match tells you almost nothing. Now search for R zero three: one page contains it, and you are done.",
           parts=SB(2, 1)),
         B("Your eyes already give rare words more weight. BM25 puts that habit into a formula.",
           "Your eyes already give rare words more weight. B M twenty-five puts that habit into a formula.",
           parts=SB(2, 1)),
     ]},
    {"part": 1, "beat": "NAME + SHOW", "title": "BM25 weighs rare words, repeats and length",
     "base": {"show": [], "parts": SB(2, 2)},
     "beats": [
         B("BM25 is the classic keyword ranking formula. It scores each chunk by the question words that it contains.",
           "B M twenty-five is the classic keyword ranking formula. It scores each chunk by the question words that it contains."),
         B("Rare words count more. This weight is IDF: the fewer chunks a word is in, the higher its weight.",
           "Rare words count more. This weight is I D F: the fewer chunks a word is in, the higher its weight."),
         B("But each repeat helps less and less, and long chunks are scaled down. The defaults are k1 1.2 and b 0.75.",
           "But each repeat helps less and less, and long chunks are scaled down. The defaults are k one, one point two, and b, zero point seven five."),
         B("The lab prints the weights of the course docs for you. The weight of R03 is far above the weight of payment.",
           "The lab prints the weights of the course docs for you. The weight of R zero three is far above the weight of payment.",
           panel="idf"),
     ]},
    {"part": 1, "beat": "MORAL", "title": "No model, no GPU, the same scores",
     "base": {"show": [], "parts": SB(2, 3)},
     "beats": [
         B("Perhaps you think that a model does this better. BM25 needs no model, no GPU and no training.",
           "Perhaps you think that a model does this better. B M twenty-five needs no model, no G P U and no training."),
         B("It only counts words and does arithmetic, so it gives the same scores on every machine."),
         B("The course file implements it in about 20 lines. For a real corpus, use a library such as bm25s.",
           "The course file implements it in about twenty lines. For a real corpus, use a library such as B M twenty-five S."),
     ]},
    # ---------------- part 3: two searches, opposite blind spots
    {"part": 2, "beat": "BREAK", "title": "My payment bounced: BM25 finds nothing",
     "base": {"show": [], "parts": SB(3, 0)},
     "beats": [
         B("Next, a different customer writes: My payment bounced."),
         B("Your help docs never use the word bounced, only returned. So BM25 finds nothing.",
           "Your help docs never use the word bounced, only returned. So B M twenty-five finds nothing.",
           parts=SB(3, 1)),
         B("Vector search finds the chunk about failed payments, because the meaning is close.",
           parts=SB(3, 2)),
         B("So keyword search and vector search make opposite mistakes.",
           parts=SB(3, 2), notes=[["r", "opposite blind spots", "ink"]]),
     ]},
    {"part": 2, "beat": "NAME + SHOW", "title": "Run both searches, and each covers the other",
     "base": {"show": [], "parts": SB(3, 2)},
     "beats": [
         B("Run both, and each one covers the other. That is hybrid search: two searches, then one merged list.",
           notes=[["l", "hybrid: both searches, one list", "ink"]]),
         B("Split text into words the same way for chunks and for questions. Lowercase everything and remove punctuation."),
         B("The lab runs BM25, vectors and hybrid on five questions. BM25 misses the typo autopy, because no chunk contains it.",
           "The lab runs B M twenty-five, vectors and hybrid on five questions. B M twenty-five misses the typo, auto-pie, because no chunk contains it.",
           panel="three"),
         B("The second search costs very little. Both searches are tiny next to the call to the chat model.",
           notes=[["r", "BM25: arithmetic in memory", "mint"]]),
         B("Now you hold two ranked lists, and the model needs one. Make a guess: how do you merge them?"),
     ]},
    # ---------------- part 4: fuse the two lists by rank
    {"part": 3, "beat": "OBVIOUS FIX", "title": "Add the scores, and BM25 decides everything",
     "base": {"show": [], "parts": SB(4, 0)},
     "beats": [
         B("Your first idea is perhaps to add the two scores. Look at them first."),
         B("A BM25 score has no fixed range: R03 gets 3.01. A cosine similarity sits between -1 and 1.",
           "A B M twenty-five score has no fixed range: R zero three gets three point zero one. A cosine similarity sits between minus one and one.",
           parts=SB(4, 1)),
         B("Add them, and BM25 drowns out the vectors every time. Raw scores from two searches do not mix.",
           "Add them, and B M twenty-five drowns out the vectors every time. Raw scores from two searches do not mix.",
           parts=SB(4, 1)),
     ]},
    {"part": 3, "beat": "TURN + NAME", "title": "RRF merges the lists by rank",
     "base": {"show": [], "parts": SB(4, 2)},
     "beats": [
         B("Reciprocal rank fusion, or RRF, ignores the scores. It uses the positions only.",
           "Reciprocal rank fusion, or R R F, ignores the scores. It uses the positions only."),
         B("In each list, the chunk at a rank gets one divided by sixty plus that rank. The fused score is the sum over the lists."),
         B("The constant 60 comes from the 2009 paper that introduced RRF. The authors found it near-optimal, but not critical.",
           "The constant sixty comes from the two thousand nine paper that introduced R R F. The authors found it near optimal, but not critical."),
         B("With 60, rank 1 and rank 2 differ by under 2 percent. So one list cannot take over.",
           "With sixty, rank one and rank two differ by under two percent. So one list cannot take over."),
     ]},
    {"part": 3, "beat": "SHOW + MORAL", "title": "Third in both lists beats first in one",
     "base": {"show": [], "parts": SB(4, 2)},
     "beats": [
         B("Fuse the lists by hand: in the keyword list, R03 is first. In the vector list of the lesson, it is third.",
           "Fuse the lists by hand: in the keyword list, R zero three is first. In the vector list of the lesson, it is third."),
         B("R03 collects two shares, 0.0323 in total. R01 is in one list only, with 0.0164.",
           "R zero three collects two shares, zero point zero three two three in total. R zero one is in one list only, with zero point zero one six four.",
           panel="fuse"),
         B("A good place in both lists beats a great place in one. That is the effect of RRF.",
           panel="fuse"),
         B("Picture two clerks: one reads labels letter by letter, the other understands what you mean. You take the folders near the top of both lists.",
           parts=SB(4, 3)),
     ]},
    # ---------------- part 5: hybrid search inside Postgres
    {"part": 4, "beat": "SHOW", "title": "One SQL query runs the whole thing",
     "base": {"show": [], "parts": SB(5, 0)},
     "beats": [
         B("In production, you run both searches inside the database. Postgres has keyword search built in, called full-text search.",
           parts=SB(5, 1)),
         B("The query makes one ranked list for each search. It joins them on the chunk id, and it scores with one divided by sixty plus the rank.",
           parts=SB(5, 1), panel="sql"),
         B("On the course Postgres, R03 comes first, with an RRF score of 0.0323.",
           "On the course Postgres, R zero three comes first, with an R R F score of zero point zero three two three.",
           parts=SB(5, 1), panel="sql"),
     ]},
    {"part": 4, "beat": "BREAK + FIX", "title": "Postgres full-text search is not BM25",
     "base": {"show": [], "parts": SB(5, 2)},
     "beats": [
         B("Now the trap. The ranking functions of Postgres use no information across documents.",
           ),
         B("So a rare word like R03 weighs the same as a common word like payment. That is not BM25.",
           "So a rare word like R zero three weighs the same as a common word like payment. That is not B M twenty-five."),
         B("For raw user input, use websearch_to_tsquery. It never raises a syntax error.",
           "For raw user input, use web search to T S query. It never raises a syntax error."),
         B("For true BM25 inside Postgres, extensions exist. pg_textsearch reached version 1.0 in April 2026.",
           "For true B M twenty-five inside Postgres, extensions exist. P G text search reached version one point zero in April twenty twenty-six."),
     ]},
    {"part": 4, "beat": "RETURN", "title": "Emma gets the answer for R03",
     "base": {"show": [], "parts": SB(4, 3)},
     "beats": [
         B("Back to Monday. BM25 catches the exact code, vectors catch the meaning, and RRF lets the two lists agree.",
           "Back to Monday. B M twenty-five catches the exact code, vectors catch the meaning, and R R F lets the two lists agree."),
         B("The bot tells Emma that the bank found no account. She checks the account numbers, and the payment goes through."),
         B("In your own search code, find one question with an exact code. Then check where its chunk lands."),
     ]},
]

STORY = {
    "slug": "w06d1-concept", "lesson": "w06d1", "kind": "concept",
    "title": "Hybrid search",
    "claim": "Keyword search and vector search fail in opposite places. Run both, and merge the lists by rank with RRF.",
    "plan": [l.strip("- ").replace("\n  ", " ") for l in __doc__.split("The plan:")[1].split("Real panels:")[0].strip().split("\n- ")],
    "panels": PANELS,
    "steps": STEPS,
}

if __name__ == "__main__":
    out = HERE / "w06d1.json"
    out.write_text(json.dumps(STORY, ensure_ascii=False, indent=1) + "\n")
    print("wrote", out, len(STEPS), "steps,", sum(len(s["beats"]) for s in STEPS), "beats")
