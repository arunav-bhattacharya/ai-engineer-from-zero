#!/usr/bin/env python3
"""The concept video of w02d4, "Embeddings": writes redo/content/concept/w02d4.json (plan: redo/CONCEPT-VIDEOS.md).

The plan:
- The place: the help search of a card app. The same floor as the lesson stage: the customer, the help pages, the
  embedding model and a map of meaning (a floor tile where each text is a point, and each vector an arrow).
- The people: Mia, a customer whose card got rejected, and Ben, a support agent who sees her ticket. You build the
  search.
- The stake: Mia types "my card got rejected". The help page says "payment declined". The keyword search finds nothing,
  and Mia opens a ticket.
- The steps of the idea: text as an arrow of 768 numbers; the map of meaning; where the numbers come from (pairs that
  are pulled close); cosine, the angle between two arrows; what the closeness is for; where the scores fool you (the six
  parts of the lesson, in order).
- The first fix that fails: keyword search, which needs a shared word. Later, a fixed similarity threshold from a blog
  post, which means nothing for another model.
- The turn: embed the pages and the question with one model, and rank by cosine.
- The cost or the limit: negation, opposites and exact amounts score close; vectors of two models do not mix; a score
  is a ranking hint, never a verdict.
- The return: Mia types the same words, and the page on declined payments comes back first. In your code, search for a
  fixed similarity threshold that came from a blog post.

Real panels: each line is copied from the lesson text (content/w02d4.json) or from a lab run on the 32 GB test Mac
(labs/w02/embed_one.py, similarity.py, bank_check.py, cosine_numpy.py, dupes.py and pair_check.py with nomic-embed-text).
A line can be shortened, never typed new.
"""
import json
from pathlib import Path

HERE = Path(__file__).resolve().parent

# points on the map (the lesson stage: payments to the right, passwords at the back, recipes at the front, refunds left)
OR, BL, GR, VI = "#f3b47f", "#a9c5e8", "#9fd28f", "#cbbae6"
Q0 = {"u": 48, "v": 40, "color": OR, "label": "my card got rejected"}
A = {"u": 54, "v": 30, "color": OR, "label": "payment declined", "ty": 36}
PAY = [{"u": 60, "v": 40, "color": OR}, {"u": 40, "v": 50, "color": OR}]
Bp = {"u": -28, "v": 55, "color": BL, "label": "reset your password"}
B2 = {"u": -40, "v": 48, "color": BL}
C = {"u": 41, "v": -47, "color": GR, "label": "banana bread"}
C2 = {"u": 28, "v": -56, "color": GR}
T1 = {"u": 46, "v": 38, "color": OR, "label": "payment went through"}
T2 = {"u": 52, "v": 36, "color": OR, "label": "payment did not go through", "ty": 36}
R1 = {"u": -50, "v": -20, "color": VI, "label": "refund of $50"}
R2 = {"u": -44, "v": -26, "color": VI, "label": "refund of $5,000", "ty": 36}


def lab(p, **kw): return {**p, **kw}
def bare(p): return {**p, "label": ""}


DOCS = [bare(A), PAY[0], PAY[1], bare(Bp), B2, bare(C), C2]


def M(points, arrows=None, angle=None):
    m = {"points": points}
    if arrows: m["arrows"] = arrows
    if angle: m["angle"] = angle
    return m


EMPTY = M([])
ALL = ["cust", "docs", "emb", "map"]


def B(say, voice=None, **kw):
    b = {"say": say}
    if voice: b["voice"] = voice
    b.update(kw)
    return b


PANELS = {
    "one": {"title": "w02/embed_one.py", "kind": "output",
            "src": "labs/w02/embed_one.py, run on the test Mac with nomic-embed-text; lesson part 1 try box",
            "lines": ["$ uv run python w02/embed_one.py",
                      "768 numbers, first five: [0.042, 0.014, -0.127, 0.028, 0.071]",
                      "length of the vector: 1.000",
                      "largest difference between the two runs: 0.0e+00"]},
    "rank": {"title": "w02/similarity.py", "kind": "output",
             "src": "labs/w02/similarity.py, run on the test Mac (query: \"my card payment failed\"; the first two lines left out); lesson part 2 try box",
             "lines": ["0.643  My payment was declined.",
                       "0.632  I want to make a payment on my card.",
                       "0.616  Why did my card get rejected at checkout?",
                       "0.541  How do I pay my credit card bill?",
                       "0.376  How do I reset my password?",
                       "0.359  The best recipe for banana bread."]},
    "bank": {"title": "w02/bank_check.py", "kind": "output",
             "src": "labs/w02/bank_check.py, run on the test Mac; lesson part 3 try box",
             "lines": ["$ uv run python w02/bank_check.py",
                       "river bank   vs savings account: 0.673",
                       "bank account vs savings account: 0.920"]},
    "cos": {"title": "Rank three FAQ snippets by hand", "kind": "output",
            "src": "lesson worked example, steps 1 to 3",
            "lines": ["query  'card payment failed'  [0.9, 0.1, 0.0]",
                      "doc A  'payment declined'     [0.8, 0.2, 0.0]",
                      "doc B  'reset your password'  [0.1, 0.9, 0.1]",
                      "doc C  'banana bread'         [0.0, 0.1, 0.9]",
                      "",
                      "cos(q, A) = 0.74 / (0.906 * 0.825) = 0.991",
                      "ranking: A 0.991, B 0.218, C 0.012"]},
    "numpy": {"title": "w02/cosine_numpy.py", "kind": "output",
              "src": "labs/w02/cosine_numpy.py, run on the test Mac; lesson part 4 try box",
              "lines": ["$ uv run python w02/cosine_numpy.py",
                        "payment declined     cosine 0.991   dot of unit vectors 0.991   raw dot 0.74",
                        "reset your password  cosine 0.218   dot of unit vectors 0.218   raw dot 0.18",
                        "banana bread         cosine 0.012   dot of unit vectors 0.012   raw dot 0.01"]},
    "dupes": {"title": "w02/dupes.py", "kind": "output",
              "src": "labs/w02/dupes.py, run on the test Mac (the first three lines); lesson part 5 try box",
              "lines": ["$ uv run python w02/dupes.py",
                        "0.878  I was billed two times for one purchase.  |  My card was charged twice for the same order.",
                        "0.694  I was billed two times for one purchase.  |  Can I set up autopay for my statement?",
                        "0.675  I was billed two times for one purchase.  |  The app logs me out every few minutes."]},
    "pairs": {"title": "w02/pair_check.py", "kind": "output",
              "src": "labs/w02/pair_check.py, run on the test Mac with nomic-embed-text; lesson part 6 try box",
              "lines": ["$ uv run python w02/pair_check.py",
                        "0.983  My payment went through.  |  My payment did not go through.",
                        "0.895  Refund of $50 issued.  |  Refund of $5,000 issued.",
                        "0.760  Pay my bill.  |  Settle my card balance.",
                        "0.753  Pay my bill.  |  Reset my password."]},
}

STEPS = [
    # ---------------- part 1: meaning as a list of numbers
    {"part": 0, "beat": "QUESTION", "title": "The words differ, so the search finds nothing",
     "base": {"show": ["cust", "docs"], "win": EMPTY},
     "beats": [
         B("Mia types into your help search: my card got rejected.",
           mark=["cust"], bubble=["cust", "Mia", "my card got rejected"]),
         B("Your help page says: payment declined.",
           mark=["docs"], notes=[["l1", "help page: payment declined", "plain"]]),
         B("The two share no words. A keyword search finds nothing, and Mia opens a ticket.",
           mark=["docs"], notes=[["l2", "keyword search: 0 matches", "danger"]]),
         B("Keyword search works in each demo that uses the right words. Real customers use their own words.",
           mark=["cust"], notes=[["r1", "customers use their own words", "ink"]]),
     ]},
    {"part": 0, "beat": "NAME", "title": "An embedding turns text into an arrow",
     "base": {"show": ALL, "win": EMPTY},
     "beats": [
         B("An embedding model reads text and returns a fixed-length list of numbers. That list is an embedding, a vector.",
           mark=["emb"], move=[["ce", "msg", 0], ["em", "mine", 1000]], win=M([bare(Q0)]), notes=[["l1", "embedding: a list of numbers", "ink"]]),
         B("Picture the vector as an arrow. The list 3, 4 means 3 steps east and 4 steps north.",
           "Picture the vector as an arrow. The list three, four means three steps east and four steps north.",
           mark=["map"], win=M([lab(Q0)], [0]), notes=[["l2", "[3, 4]: 3 east, 4 north", "sand"]]),
         B("Texts with similar meaning get arrows that point in similar directions.",
           mark=["map"], win=M([lab(Q0)], [0]), notes=[["r1", "similar meaning, similar direction", "mint"]]),
         B("The local model of the course, nomic-embed-text, returns 768 numbers for any input. One number alone means nothing to a person.",
           "The local model of the course, nomic embed text, returns seven hundred sixty-eight numbers for any input. One number alone means nothing to a person.",
           mark=["emb"], win=M([lab(Q0)], [0]), notes=[["r2", "nomic-embed-text: 768 numbers", "violet"]]),
     ]},
    {"part": 0, "beat": "SHOW", "title": "The same text gives the same vector",
     "base": {"show": ALL, "win": M([lab(Q0)], [0])},
     "beats": [
         B("The lab embeds one text two times and prints the first five numbers.",
           mark=["emb"], panel="one"),
         B("The length of the vector is 1, because Ollama scales each embedding to length 1. The two runs do not differ.",
           "The length of the vector is one, because Ollama scales each embedding to length one. The two runs do not differ.",
           mark=["emb"], panel="one"),
         B("So you compute each vector once and store it. And you cannot compare vectors from two different embedding models.",
           mark=["emb"], notes=[["l1", "compute once, store it", "mint"], ["l2", "two models: never compare", "danger"]]),
     ]},
    # ---------------- part 2: a map of meaning
    {"part": 1, "beat": "FAMILIAR", "title": "Similar meanings land close on the map",
     "base": {"show": ALL, "win": M([bare(Q0)] + DOCS)},
     "beats": [
         B("Now embed each help page too. Picture a map where each text has a spot, and distance stands for a difference in meaning.",
           mark=["docs"], move=[["de", "write", 0], ["em", "mine", 1000]], notes=[["l1", "help pages: one vector each", "plain"]]),
         B("Payment pages cluster in one place. Password questions sit in another, and recipes sit far away.",
           mark=["map"], win=M([bare(Q0), lab(A, ty=0, tx=20), PAY[0], PAY[1], lab(Bp), B2, lab(C), C2]), notes=[["l2", "payments · passwords · recipes", "sand"]]),
         B("My card got rejected lands near payment declined, though they share no words.",
           mark=["map"], win=M([lab(Q0, hi=True), lab(A, hi=True), PAY[0], PAY[1], bare(Bp), B2, bare(C), C2]), notes=[["r1", "no shared words, still close", "mint"]]),
         B("Real embeddings have hundreds of dimensions, not two. A flat picture squashes them, but near and far still hold.",
           mark=["map"], win=M([lab(Q0, hi=True), lab(A, hi=True), PAY[0], PAY[1], bare(Bp), B2, bare(C), C2]), notes=[["r2", "768 dimensions, squashed to 2", "violet"]]),
     ]},
    {"part": 1, "beat": "SHOW", "title": "The local model ranks by meaning",
     "base": {"show": ALL, "win": M([lab(Q0, hi=True), lab(A, hi=True), PAY[0], PAY[1], bare(Bp), B2, bare(C), C2])},
     "beats": [
         B("The lab ranks six sentences against the query: my card payment failed.",
           mark=["map"], panel="rank"),
         B("The declined and rejected sentences rank near the top, and banana bread comes last.",
           mark=["map"], panel="rank"),
         B("Keyword search still wins on exact codes and IDs, such as a payment ID. Later, the course combines both.",
           "Keyword search still wins on exact codes and I Ds, such as a payment I D. Later, the course combines both.",
           mark=["docs"], notes=[["l1", "exact IDs: keyword search wins", "sand"]]),
     ]},
    # ---------------- part 3: where the numbers come from
    {"part": 2, "beat": "NAME", "title": "Training pulls matching pairs close",
     "base": {"show": ALL, "win": M([lab(Q0), lab(A), PAY[0], PAY[1], bare(Bp), B2, bare(C), C2])},
     "beats": [
         B("Who decides where each text goes? An embedding model learns from huge numbers of text pairs that belong together.",
           mark=["emb"], notes=[["l1", "pairs that belong together", "mint"]]),
         B("Training pulls the two vectors of each matching pair closer, and pushes unrelated texts apart.",
           mark=["map"], notes=[["l2", "pull pairs close · push others apart", "mint"]]),
         B("Nobody tells the model what each number means. So similar really means used in similar ways.",
           mark=["emb"], notes=[["r1", "similar = used in similar ways", "ink"]]),
     ]},
    {"part": 2, "beat": "BREAK + SHOW", "title": "One vector for the whole text",
     "base": {"show": ALL, "win": M([lab(Q0), lab(A), PAY[0], PAY[1], bare(Bp), B2, bare(C), C2])},
     "beats": [
         B("Inside a chat model, each token starts as a vector too. That start is the same wherever the token appears.",
           mark=["emb"], notes=[["l1", "token embedding: one per token", "sand"]]),
         B("So bank starts the same in river bank and in bank account. Attention then adjusts it with its neighbors.",
           mark=["emb"], notes=[["l2", "bank: the same start, then attention", "sand"]]),
         B("An embedding model returns one vector for the whole text, after that adjustment. The lab checks the word bank.",
           mark=["emb"], panel="bank"),
         B("Bank account scores clearly higher against savings account. The vector follows what the sentence means.",
           mark=["emb"], panel="bank"),
     ]},
    # ---------------- part 4: cosine similarity
    {"part": 3, "beat": "NAME", "title": "Cosine measures the angle between two arrows",
     "base": {"show": ALL, "win": M([lab(Q0, label="q"), bare(A), lab(Bp, label="B"), bare(C)], [0, 2], [0, 2])},
     "beats": [
         B("To compare two vectors, measure the angle between them. That score is cosine similarity.",
           mark=["map"], notes=[["l1", "cosine: the angle between arrows", "ink"]]),
         B("It is the dot product of the two vectors, divided by the product of their lengths.",
           mark=["map"], notes=[["l2", "cosine = q · A / (|q| × |A|)", "violet"]]),
         B("It ignores the length and keeps the direction, because meaning lives in the direction.",
           mark=["map"], notes=[["r1", "direction, not length", "mint"]]),
         B("A score of 1 means the same direction. A score near 0 means unrelated.",
           "A score of one means the same direction. A score near zero means unrelated.",
           mark=["map"], notes=[["r2", "1: same direction · 0: unrelated", "mint"]]),
     ]},
    {"part": 3, "beat": "SHOW", "title": "The query scores 0.991 against the declined page",
     "base": {"show": ALL, "win": M([lab(Q0, label="q"), lab(A, label="A: 0.991"), lab(Bp, label="B: 0.218"), lab(C, label="C: 0.012")], [0, 1, 2, 3], [0, 2])},
     "beats": [
         B("The worked example gives a query and three snippets tiny vectors of three numbers each.",
           mark=["map"], panel="cos"),
         B("The declined page scores 0.991, the password page 0.218, and banana bread 0.012.",
           "The declined page scores zero point nine nine one, the password page zero point two one eight, and banana bread zero point zero one two.",
           mark=["map"], win=M([lab(Q0, label="q"), lab(A, label="A: 0.991", hi=True), lab(Bp, label="B: 0.218"), lab(C, label="C: 0.012")], [0, 1], [0, 1])),
         B("When each vector has length 1, the plain dot product equals cosine. The lab checks this with numpy.",
           "When each vector has length one, the plain dot product equals cosine. The lab checks this with num pie.",
           mark=["map"], panel="numpy"),
         B("Scores mean something only next to other scores from the same model. Rank first, then test any cut-off.",
           mark=["emb"], notes=[["r1", "rank first, then test a cut-off", "ink"]]),
     ]},
    {"part": 3, "beat": "MAP", "title": "A database ranks by distance for you",
     "base": {"show": ALL, "win": M([lab(Q0, label="q"), lab(A, label="A: 0.991", hi=True), lab(Bp, label="B: 0.218"), lab(C, label="C: 0.012")], [0, 1], [0, 1])},
     "beats": [
         B("Databases can do this math for you. Postgres has the pgvector add-on, which stores vectors and finds the closest ones.",
           "Databases can do this math for you. Postgres has the P G vector add-on, which stores vectors and finds the closest ones.",
           mark=["docs"], notes=[["l1", "Postgres + pgvector", "mint"]]),
         B("Oracle has a vector column and a distance function. A distance is 1 minus the similarity, so a smaller number means closer.",
           "Oracle has a vector column and a distance function. A distance is one minus the similarity, so a smaller number means closer.",
           mark=["docs"], notes=[["l2", "distance: smaller is closer", "sand"]]),
     ]},
    # ---------------- part 5: what embeddings are for
    {"part": 4, "beat": "TURN", "title": "Search by meaning returns the closest page",
     "base": {"show": ALL, "win": M([lab(A, ty=0, tx=20), PAY[0], PAY[1], bare(Bp), B2, bare(C), C2])},
     "beats": [
         B("Now build the search. Embed the help pages once, and store the vectors.",
           mark=["docs"], move=[["de", "write", 0], ["em", "mine", 1000]], notes=[["l1", "embed the pages once", "plain"]]),
         B("Embed each question with the same model.",
           mark=["cust"], bubble=["cust", "Mia", "my card got rejected"], move=[["ce", "msg", 0], ["em", "mine", 1000]],
           win=M([lab(Q0), bare(A), PAY[0], PAY[1], bare(Bp), B2, bare(C), C2]), notes=[["l2", "embed each question, same model", "plain"]]),
         B("Return the closest pages. This search by meaning is the heart of RAG.",
           "Return the closest pages. This search by meaning is the heart of rag.",
           mark=["map"], win=M([lab(Q0), lab(A, hi=True), PAY[0], PAY[1], bare(Bp), B2, bare(C), C2], [0, 1], [0, 1]),
           bubble=["bot", "Search", "Help page: Payment declined.", "good"], notes=[["r1", "the closest page comes back", "mint"]]),
     ]},
    {"part": 4, "beat": "SHOW", "title": "The same math finds duplicate tickets",
     "base": {"show": ALL, "win": M([lab(Q0), lab(A, hi=True), PAY[0], PAY[1], bare(Bp), B2, bare(C), C2], [0, 1], [0, 1])},
     "beats": [
         B("The same question works for more jobs. Which stored vectors are closest to this one?",
           mark=["map"], notes=[["l1", "which vectors are closest?", "ink"]]),
         B("Ben, a support agent, sees two tickets about one double charge. The lab finds them with no shared words.",
           mark=["map"], panel="dupes"),
         B("Embeddings also group feedback into topics, label new text by its nearest examples, and spot the odd one out.",
           mark=["map"], notes=[["r1", "topics · labels · the odd one out", "mint"]]),
         B("A short question and a long answer are different kinds of text. So nomic uses a prefix for each kind.",
           mark=["emb"], notes=[["r2", "search_query: · search_document:", "sand"]]),
     ]},
    # ---------------- part 6: where embeddings fool you
    {"part": 5, "beat": "BREAK + PREDICT", "title": "Embeddings are weak at logic and details",
     "base": {"show": ALL, "win": M([bare(A), PAY[0], bare(Bp), B2, bare(C), C2])},
     "beats": [
         B("Embeddings capture topic and tone well. They are weaker at logic and exact details.",
           mark=["map"], notes=[["l1", "good at topic and tone", "mint"]]),
         B("Look at two sentences: my payment went through, and my payment did not go through.",
           mark=["map"], win=M([lab(T1, hi=True), lab(T2, hi=True), bare(A), PAY[0], bare(Bp), B2, bare(C), C2])),
         B("Make a guess. Do they score lower than two sentences that mean the same thing?",
           mark=["map"], win=M([lab(T1, hi=True), lab(T2, hi=True), bare(A), PAY[0], bare(Bp), B2, bare(C), C2])),
     ]},
    {"part": 5, "beat": "SHOW + MORAL", "title": "A high score is only a ranking hint",
     "base": {"show": ALL, "win": M([lab(T1), lab(T2), lab(R1), lab(R2), bare(A), PAY[0], bare(Bp), B2, bare(C), C2])},
     "beats": [
         B("They score higher. The negation pair scores higher than a true paraphrase, and the refund pair does too.",
           mark=["map"], panel="pairs"),
         B("Exact values blur. A refund of $50 and a refund of $5,000 look almost the same.",
           "Exact values blur. A refund of fifty dollars and a refund of five thousand dollars look almost the same.",
           mark=["map"], win=M([lab(T1), lab(T2), lab(R1, hi=True), lab(R2, hi=True), bare(A), PAY[0], bare(Bp), B2, bare(C), C2]),
           notes=[["l1", "negation and amounts: close", "danger"]]),
         B("So treat a high score as a ranking hint. Test it on your own pairs before you trust it.",
           mark=["map"], notes=[["l2", "a high score is a hint", "ink"]]),
         B("Use one model and version for all vectors, and store the model name next to each vector.",
           mark=["emb"], notes=[["r1", "one model · store its name", "mint"]]),
     ]},
    {"part": 5, "beat": "RECAP", "title": "The rejected card finds its help page",
     "base": {"show": ALL, "win": M([lab(Q0), lab(A, hi=True), PAY[0], PAY[1], bare(Bp), B2, bare(C), C2], [0, 1], [0, 1])},
     "beats": [
         B("Back to Mia. She types the same words: my card got rejected.",
           mark=["cust"], bubble=["cust", "Mia", "my card got rejected"], move=[["ce", "msg", 0], ["em", "mine", 1000]]),
         B("The two texts share no words, but their arrows point almost the same way. So the help page comes back first.",
           mark=["map"], bubble=["bot", "Search", "Help page: Payment declined.", "good"]),
         B("In your code, search for a fixed similarity threshold that came from a blog post.",
           mark=["emb"], notes=[["l1", "look for: a borrowed threshold", "ink"]]),
     ]},
]

STORY = {
    "slug": "w02d4-concept", "lesson": "w02d4", "kind": "concept",
    "title": "Embeddings",
    "claim": "An embedding turns text into an arrow, so code can rank meaning by angle; a high score is still only a hint.",
    "plan": [l.strip("- ").replace("\n  ", " ") for l in __doc__.split("The plan:")[1].split("Real panels:")[0].strip().split("\n- ")],
    "panels": PANELS,
    "steps": STEPS,
}

if __name__ == "__main__":
    out = HERE / "w02d4.json"
    out.write_text(json.dumps(STORY, ensure_ascii=False, indent=1) + "\n")
    print("wrote", out, len(STEPS), "steps,", sum(len(s["beats"]) for s in STEPS), "beats")
