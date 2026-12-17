#!/usr/bin/env python3
"""The concept video of w01d4, "RAG in one picture": writes redo/content/concept/w01d4.json (plan: redo/CONCEPT-VIDEOS.md).

The plan:
- The place: the new support bot of a bill-pay app, on a Monday morning. The same floor as the lesson stage: the policy
  docs, the chunker, the embedding model and the vector database on one line, and your app between the customer and
  the LLM.
- The people: Sam, a customer who asks about the late fee and then about a double charge, and Nina, the manager who
  asks where the wrong fee came from. You build the bot.
- The stake: the bot says "Usually $35". The fee schedule says $25, and nobody can say where 35 came from.
- The steps of the idea: the guess from blurry weights; RAG and the open book; why not fine-tuning; indexing (load,
  split, embed, store) before anyone asks; the search on each question (embed, cosine, top-k, prompt); the retrieval
  miss and the order of the debug (the four parts of the lesson, in order).
- The first fix that fails: train the model on the fee schedule (slow to update, no sources); later, a prompt line
  "Be accurate", which cannot add a chunk that the search missed.
- The turn: put the right passage in the prompt. Search by meaning, keep the top few chunks, and tell the model to
  answer only from them or to say I don't know.
- The cost or the limit: chunks cost tokens and can overflow a 4,096 window; mixed embedding models give junk; most bad
  answers come from bad retrieval.
- The return: Monday again, and the bot reads the rule first and says $25. In your code, find the line that builds the
  prompt, and print the retrieved chunks there.

Real panels: each line is copied from the lesson text (content/w01d4.json) or from a lab run on the 32 GB test Mac
(labs/w01/rag_mini.py and labs/w01/embed_peek.py with qwen3.5:4b and nomic-embed-text). A line can be shortened,
never typed new.
"""
import json
from pathlib import Path

HERE = Path(__file__).resolve().parent

INDEX = ["docs", "chunk", "embed", "vdb"]
HUB = ["cust", "app", "llm"]
ALL = INDEX + HUB
HIT2 = ["#9fd28f", "#f3b47f"]


def B(say, voice=None, **kw):
    b = {"say": say}
    if voice: b["voice"] = voice
    b.update(kw)
    return b


PANELS = {
    "peek": {"title": "w01/embed_peek.py", "kind": "output",
             "src": "labs/w01/embed_peek.py, run on the test Mac with nomic-embed-text; lesson part 2 try box",
             "lines": ["$ uv run python w01/embed_peek.py",
                       "768 numbers per text. The first five: [0.042, 0.039, -0.143, -0.027, 0.004]",
                       "",
                       "0.753  'a fee for paying after the due date' vs 'late payment charge'",
                       "0.600  'a fee for paying after the due date' vs 'turn on automatic payments'",
                       "0.889  'the payment was good' vs 'the payment was bad'"]},
    "scores": {"title": "Follow one question through the pipeline", "kind": "output",
               "src": "lesson worked example, step 3 (scores for illustration only)",
               "lines": ["0.71  Refunds: a duplicate payment is refunded ...",
                         "0.52  Late fee: a payment received after 5 pm ...",
                         "0.48  Cutoff: payments made after 5 pm Eastern ...",
                         "0.31  Autopay: you can turn on autopay ...",
                         "0.22  Statements: your monthly statement is ..."]},
    "prompt": {"title": "The prompt, with the top 2 chunks", "kind": "code",
               "src": "lesson worked example, step 4",
               "lines": ["Answer using ONLY the context below. If the context does not",
                         "contain the answer, say: I don't know.",
                         "",
                         "Context:",
                         "- Refunds: a duplicate payment is refunded to your bank account within 5 business days.",
                         "- Late fee: a payment received after 5 pm on the due date gets a 25 dollar late fee.",
                         "",
                         "Question: I was charged twice. When do I get my money back?"]},
    "run": {"title": "w01/rag_mini.py", "kind": "output",
            "src": "labs/w01/rag_mini.py, run on the test Mac with qwen3.5:4b and nomic-embed-text (the answer and the token line of the first question left out)",
            "lines": ["$ uv run python w01/rag_mini.py",
                      "Q: What time do I need to pay by?",
                      "   0.734  Cutoff: payments made after 5 pm Eastern post on the next bu",
                      "   0.728  Late fee: a payment received after 5 pm on the due date gets",
                      "Q: Can I pay my bill with bitcoin?",
                      "   0.650  Autopay: you can turn on autopay to pay the statement balanc",
                      "   0.555  Cutoff: payments made after 5 pm Eastern post on the next bu",
                      "A: I don't know."]},
}

STEPS = [
    # ---------------- part 1: a bot that guesses the fee
    {"part": 0, "beat": "QUESTION", "title": "The bot says $35, the schedule says $25",
     "base": {"show": HUB + ["docs"], "llm": "LLM", "win": []},
     "beats": [
         B("It is Monday morning. Sam asks your new support bot: What is the late fee?",
           mark=["cust"], bubble=["cust", "Sam", "What is the late fee?"], move=[["ca", "req", 0], ["al", "req", 1000]]),
         B("The bot answers at once, and it sounds sure: Usually $35.",
           "The bot answers at once, and it sounds sure: usually thirty-five dollars.",
           mark=["llm"], bubble=["bot", "Bot", "Usually $35.", "bad"], move=[["al", "back", 0, "back"], ["ca", "back", 1000, "back"]]),
         B("Your fee schedule says $25 for a late fee.",
           "Your fee schedule says twenty-five dollars for a late fee.",
           mark=["docs"], notes=[["l1", "fee schedule: $25", "mint"]]),
         B("By noon, Nina, your manager, forwards the chat with one question. Where did 35 come from?",
           "By noon, Nina, your manager, forwards the chat with one question. Where did thirty-five come from?",
           mark=["app"], notes=[["l2", "Nina: where did 35 come from?", "danger"]]),
     ]},
    {"part": 0, "beat": "FAMILIAR + NAME", "title": "The model never saw your fee schedule",
     "base": {"show": HUB + ["docs"], "llm": "LLM (weights)", "win": []},
     "beats": [
         B("The knowledge of a model lives in its weights. That knowledge is blurry, and it stops at a cutoff date.",
           mark=["llm"], notes=[["r1", "weights: blurry, with a cutoff", "ink"]]),
         B("The model never saw your fee schedule. So it writes the most likely next tokens.",
           mark=["llm"], notes=[["r2", "your docs: never in the weights", "danger"]]),
         B("$35 is a likely late fee on the public web. It is wrong for you.",
           "Thirty-five dollars is a likely late fee on the public web. It is wrong for you.",
           mark=["llm"], bubble=["bot", "Bot", "Usually $35.", "bad"]),
         B("If a fact is not in the prompt, the model guesses. So put the fact in the prompt.",
           mark=["app"], notes=[["l1", "not in the prompt: a guess", "ink"]]),
     ]},
    {"part": 0, "beat": "TURN + NAME", "title": "Find the passage, then put it in the prompt",
     "base": {"show": HUB + ["docs"], "llm": "LLM", "win": []},
     "beats": [
         B("Before the model answers, your code finds the few passages that matter. It puts them in the prompt.",
           mark=["docs"], move=[["da", "write", 0], ["al", "write", 1100]]),
         B("That is retrieval-augmented generation, or RAG for short.",
           mark=["app"], notes=[["l1", "RAG: retrieve, then generate", "ink"]]),
         B("Your code finds this line: a payment after 5 pm on the due date gets a 25 dollar late fee.",
           "Your code finds this line: a payment after five P M on the due date gets a twenty-five dollar late fee.",
           mark=["docs"], notes=[["l2", "late fee: 25 dollars after 5 pm", "mint"]]),
         B("The model now answers $25. The model stays the same, and only what it reads changes.",
           "The model now answers twenty-five dollars. The model stays the same, and only what it reads changes.",
           mark=["llm"], bubble=["bot", "Bot", "The late fee is $25.", "good"], move=[["al", "back", 0, "back"], ["ca", "back", 1000, "back"]]),
         B("Think of an open-book exam. A librarian puts the two best pages on the desk before each question.",
           mark=["app"], notes=[["r1", "an open-book exam", "sand"]]),
     ]},
    {"part": 0, "beat": "OBVIOUS FIX", "title": "Fine-tuning is slow to update and shows no source",
     "base": {"show": HUB + ["docs"], "llm": "LLM", "win": []},
     "beats": [
         B("Why not train the model on the fee schedule? That is fine-tuning.",
           mark=["llm"], notes=[["l1", "fine-tuning: train on the docs", "sand"]]),
         B("It is slow to update, and it gives no sources.",
           mark=["llm"], notes=[["l2", "slow to update · no sources", "danger"]]),
         B("With RAG, you update a doc and index it again. The next answer uses the new rule.",
           mark=["docs"], notes=[["r1", "update a doc: the next answer changes", "mint"]]),
         B("You can show the passage behind each answer, so a person can check it. And when all docs fit in the prompt, skip search.",
           mark=["app"], notes=[["r2", "show the passage · small docs: no search", "mint"]]),
     ]},
    # ---------------- part 2: indexing, done before anyone asks
    {"part": 1, "beat": "PAIN", "title": "Customers rarely use your words",
     "base": {"show": ALL, "llm": "LLM", "win": [], "idle": ["chunk", "embed", "vdb"]},
     "beats": [
         B("Now Sam writes again. I was charged twice.",
           mark=["cust"], bubble=["cust", "Sam", "I was charged twice."], move=[["ca", "req", 0]]),
         B("Your doc says something else: a duplicate payment is refunded.",
           mark=["docs"], notes=[["l1", "doc: a duplicate payment is refunded", "mint"]]),
         B("A keyword search for charged twice finds nothing. No word matches.",
           mark=["app"], notes=[["l2", "keyword search: no match", "danger"]]),
         B("So the bot needs search by meaning. That search needs preparation ahead of time.",
           mark=["vdb"], notes=[["r1", "search by meaning: prepare first", "ink"]]),
     ]},
    {"part": 1, "beat": "NAME", "title": "Indexing cuts each doc into chunks",
     "base": {"show": ALL, "llm": "LLM", "win": [], "idle": ["embed", "vdb"]},
     "beats": [
         B("The preparation is called indexing. It runs before anyone asks.",
           mark=["docs"], notes=[["l1", "indexing: before anyone asks", "ink"]]),
         B("First, load the docs, such as markdown files or PDFs.",
           "First, load the docs, such as markdown files or P D F files.",
           mark=["docs"], move=[["dc", "write", 0]]),
         B("Then split each doc into chunks of a few hundred tokens, about one idea each.",
           mark=["chunk"], notes=[["l2", "a chunk: a few hundred tokens", "mint"]]),
         B("One set of numbers for a 30-page doc blurs all of its topics. A big chunk brings noise and costs tokens.",
           "One set of numbers for a thirty-page doc blurs all of its topics. A big chunk brings noise and costs tokens.",
           mark=["chunk"], notes=[["r1", "too big: noise and tokens", "danger"]]),
         B("A small chunk can lose the sentence that explains its rule.",
           mark=["chunk"], notes=[["r2", "too small: the rule gets lost", "danger"]]),
     ]},
    {"part": 1, "beat": "NAME + ANALOGY", "title": "Each chunk becomes 768 numbers",
     "base": {"show": ALL, "llm": "LLM", "win": [], "idle": []},
     "beats": [
         B("Next, an embedding model turns each chunk into a list of 768 decimal numbers. That list is an embedding.",
           "Next, an embedding model turns each chunk into a list of seven hundred sixty-eight decimal numbers. That list is an embedding.",
           mark=["embed"], move=[["ce", "write", 0]], notes=[["l1", "embedding: 768 numbers", "ink"]]),
         B("On Ollama, the model is nomic-embed-text.",
           "On Ollama, the model is nomic embed text.",
           mark=["embed"], notes=[["l2", "nomic-embed-text", "mint"]]),
         B("Then store each chunk and its embedding in a vector database, such as Postgres with pgvector.",
           "Then store each chunk and its embedding in a vector database, such as Postgres with P G vector.",
           mark=["vdb"], move=[["ev", "write", 0]], notes=[["r1", "vector DB: Postgres + pgvector", "mint"]]),
         B("An embedding works like a personality profile. Close scores mean close topics.",
           mark=["vdb"], notes=[["r2", "close numbers: close topics", "sand"]]),
     ]},
    {"part": 1, "beat": "SHOW", "title": "Good and bad can sit close together",
     "base": {"show": ALL, "llm": "LLM", "win": [], "idle": []},
     "beats": [
         B("The picture hides a trap. Embeddings capture how people use words, and that is not quite meaning.",
           mark=["embed"], notes=[["l1", "how words are used, not meaning", "danger"]]),
         B("Good and bad appear in similar sentences, so their vectors can sit close together.",
           mark=["embed"], notes=[["l2", "good ≈ bad", "danger"]]),
         B("The lab prints the length of each vector and three scores.",
           mark=["embed"], panel="peek"),
         B("The two fee texts score higher with each other than with the autopay text. And good and bad score high too.",
           mark=["embed"], panel="peek"),
         B("One more detail. This model wants a prefix: search_document for chunks, and search_query for questions.",
           "One more detail. This model wants a prefix: search document for chunks, and search query for questions.",
           mark=["embed"], notes=[["r1", "prefix: search_document / search_query", "ink"]]),
     ]},
    # ---------------- part 3: on every question, search, then answer
    {"part": 2, "beat": "FAMILIAR", "title": "Each question is searched by meaning",
     "base": {"show": ALL, "llm": "LLM", "win": [], "idle": []},
     "beats": [
         B("Now Sam asks a real question: I was charged twice. When do I get my money back?",
           mark=["cust"], bubble=["cust", "Sam", "I was charged twice. When do I get my money back?"], move=[["ca", "req", 0], ["av", "req", 1000]]),
         B("First, embed the question with the same model that you used for the chunks.",
           mark=["embed"], notes=[["l1", "1. embed: the same model", "mint"]]),
         B("Then find the closest chunks. Closeness is usually cosine similarity, which compares the direction of two vectors.",
           mark=["vdb"], win=HIT2, notes=[["l2", "2. cosine: compare directions", "mint"]], move=[["av", "req", 0]]),
         B("Keep the top few. This number is top-k, and 3 to 5 is a common start.",
           "Keep the top few. This number is top K, and three to five is a common start.",
           mark=["vdb"], win=HIT2, notes=[["r1", "3. top-k: 3 to 5", "mint"]], move=[["av", "back", 0, "back"]]),
     ]},
    {"part": 2, "beat": "PREDICT", "title": "Two arrows that point the same way",
     "base": {"show": ALL, "llm": "LLM", "win": HIT2, "idle": []},
     "beats": [
         B("Try cosine with two numbers for each vector. The question is 0.9 and 0.1, and a refund chunk is 0.8 and 0.2.",
           "Try cosine with two numbers for each vector. The question is zero point nine and zero point one, and a refund chunk is zero point eight and zero point two.",
           mark=["vdb"], notes=[["l1", "question [0.9, 0.1] · refund [0.8, 0.2]", "violet"]]),
         B("They point almost the same way. They score about 0.99.",
           "They point almost the same way. They score about zero point nine nine.",
           mark=["vdb"], notes=[["l2", "cosine ≈ 0.99", "mint"]]),
         B("A fee chunk at 0.1 and 0.9 scores about 0.22.",
           "A fee chunk at zero point one and zero point nine scores about zero point two two.",
           mark=["vdb"], notes=[["r1", "fee [0.1, 0.9] ≈ 0.22", "sand"]]),
         B("Make a guess. The refund doc never says charged twice, so does it still win?",
           mark=["vdb"]),
     ]},
    {"part": 2, "beat": "SHOW", "title": "The refund doc wins and grounds the answer",
     "base": {"show": ALL, "llm": "LLM", "win": HIT2, "idle": []},
     "beats": [
         B("It does, in these scores for illustration. The refund doc scores 0.71 and comes first.",
           "It does, in these scores for illustration. The refund doc scores zero point seven one and comes first.",
           mark=["vdb"], panel="scores"),
         B("Put the top 2 chunks and the question in one prompt, below your instructions.",
           "Put the top two chunks and the question in one prompt, below your instructions.",
           mark=["app"], panel="prompt"),
         B("Tell the model to answer only from the chunks, or to say: I do not know.",
           "Tell the model to answer only from the chunks, or to say: I do not know.",
           mark=["app"], panel="prompt"),
         B("The model answers: within 5 business days. The number is in the chunk, so the answer is grounded.",
           "The model answers: within five business days. The number is in the chunk, so the answer is grounded.",
           mark=["llm"], bubble=["bot", "Bot", "Within 5 business days.", "good"], move=[["al", "req", 0], ["al", "back", 1200, "back"]],
           notes=[["r1", "grounded: from the text, not memory", "ink"]]),
     ]},
    {"part": 2, "beat": "SHOW", "title": "A small RAG on your Mac",
     "base": {"show": ALL, "llm": "Local model (Ollama)", "win": HIT2, "idle": []},
     "beats": [
         B("The lab does all of this in about 70 lines, on the local model.",
           "The lab does all of this in about seventy lines, on the local model.",
           mark=["app"], notes=[["l1", "w01/rag_mini.py: about 70 lines", "ink"]]),
         B("It prints the score of each chunk that it picks. The pay-by question picks two chunks that mention 5 pm.",
           "It prints the score of each chunk that it picks. The pay-by question picks two chunks that mention five P M.",
           mark=["vdb"], panel="run"),
         B("No doc mentions bitcoin. So the bitcoin question gets an honest: I do not know.",
           "No doc mentions bitcoin. So the bitcoin question gets an honest: I do not know.",
           mark=["llm"], panel="run"),
     ]},
    {"part": 2, "beat": "PAIN", "title": "Two small rules save hours",
     "base": {"show": ALL, "llm": "LLM", "win": HIT2, "idle": []},
     "beats": [
         B("First, never mix embedding models. Vectors from two models do not line up, so search returns junk.",
           mark=["embed"], notes=[["l1", "never mix embedding models", "danger"]]),
         B("Second, mind the context limit. Under 24 GiB of GPU memory, the default window of Ollama is 4,096 tokens.",
           "Second, mind the context limit. Under twenty-four gibibytes of G P U memory, the default window of Ollama is four thousand ninety-six tokens.",
           mark=["llm"], notes=[["l2", "default window: 4,096 tokens", "sand"]]),
         B("Five long chunks can overflow it. The llamacpp runner then cuts the overflow without a warning.",
           "Five long chunks can overflow it. The llama C P P runner then cuts the overflow without a warning.",
           mark=["llm"], notes=[["r1", "overflow: a silent cut", "danger"]]),
     ]},
    # ---------------- part 4: when the right page never arrives
    {"part": 3, "beat": "BREAK + OBVIOUS FIX", "title": "The right chunk scores third and drops out",
     "base": {"show": ALL, "llm": "LLM", "win": ["#a9c5e8", "#cbbae6"], "idle": []},
     "beats": [
         B("Now imagine that the refund doc scores third. With a top-k of 2, the code drops it.",
           "Now imagine that the refund doc scores third. With a top K of two, the code drops it.",
           mark=["vdb"], notes=[["l1", "refund doc: rank 3, top-k 2", "danger"]], move=[["av", "back", 0, "back"]]),
         B("The model reads the late-fee rule and the cutoff rule. It says: I do not know, and on a bad day, it guesses.",
           "The model reads the late fee rule and the cutoff rule. It says: I do not know, and on a bad day, it guesses.",
           mark=["llm"], bubble=["bot", "Bot", "I don't know.", "bad"], move=[["al", "req", 0]]),
         B("Your first reflex is perhaps to edit the prompt. You add: Be accurate.",
           mark=["app"], notes=[["l2", "the prompt: \"Be accurate.\"", "sand"]]),
         B("It does not help. The answer is absent from the text that the model reads.",
           mark=["llm"], notes=[["r1", "no chunk, no answer", "danger"]]),
     ]},
    {"part": 3, "beat": "NAME", "title": "Most bad answers come from bad retrieval",
     "base": {"show": ALL, "llm": "LLM", "win": ["#a9c5e8", "#cbbae6"], "idle": []},
     "beats": [
         B("Most bad RAG answers come from bad retrieval. The search misses the right chunk, so the model guesses.",
           mark=["vdb"], notes=[["l1", "a missed chunk: a guess", "danger"]]),
         B("A chunk loses its context. The fee is 25 dollars no longer says which fee.",
           "A chunk loses its context. The fee is twenty-five dollars no longer says which fee.",
           mark=["chunk"], notes=[["l2", "\"The fee is 25 dollars\": which fee?", "danger"]]),
         B("Exact codes, such as error code E-4012, match poorly by meaning. Keyword search catches them.",
           "Exact codes, such as error code E four oh one two, match poorly by meaning. Keyword search catches them.",
           mark=["embed"], notes=[["r1", "E-4012: keyword search", "sand"]]),
         B("And retrieved text is untrusted input. A document can carry hidden instructions.",
           mark=["docs"], notes=[["r2", "retrieved text: untrusted input", "danger"]]),
     ]},
    {"part": 3, "beat": "MORAL", "title": "Print what was retrieved before you touch the prompt",
     "base": {"show": ALL, "llm": "LLM", "win": HIT2, "idle": []},
     "beats": [
         B("So debug in this order. First, print what was retrieved for the question.",
           mark=["vdb"], notes=[["l1", "1. print what was retrieved", "ink"]], move=[["av", "back", 0, "back"]]),
         B("If the right chunk is absent, fix the search or the chunking.",
           mark=["chunk"], notes=[["l2", "2. chunk absent: fix the search", "mint"]]),
         B("If the right chunk is there, fix the prompt.",
           mark=["app"], notes=[["r1", "3. chunk there: fix the prompt", "mint"]]),
         B("The fixes are measured. A short line of context on each chunk cut retrieval failures by 35 percent.",
           "The fixes are measured. A short line of context on each chunk cut retrieval failures by thirty-five percent.",
           mark=["chunk"], notes=[["r2", "context line: 35% fewer failures", "sand"]]),
         B("With keyword search on top, the cut grew to 49 percent.",
           "With keyword search on top, the cut grew to forty-nine percent.",
           mark=["embed"], notes=[["r2", "plus keyword search: 49%", "sand"]]),
     ]},
    {"part": 3, "beat": "RECAP", "title": "The bot reads the rule first",
     "base": {"show": ALL, "llm": "LLM", "win": HIT2, "idle": []},
     "beats": [
         B("Back to Monday. Sam asks about the late fee again.",
           mark=["cust"], bubble=["cust", "Sam", "What is the late fee?"], move=[["ca", "req", 0], ["av", "req", 1000]]),
         B("The bot finds the fee rule, reads it, and says $25. Nina can see the passage behind the answer.",
           "The bot finds the fee rule, reads it, and says twenty-five dollars. Nina can see the passage behind the answer.",
           mark=["llm"], bubble=["bot", "Bot", "The late fee is $25.", "good"], move=[["al", "req", 0], ["al", "back", 1200, "back"]]),
         B("In your own RAG code, find the line that builds the prompt.",
           mark=["app"], notes=[["l1", "look for: the line that builds the prompt", "ink"]]),
         B("Print the retrieved chunks there, before you change one word of the prompt.",
           mark=["app"], notes=[["l2", "print the retrieved chunks", "mint"]]),
     ]},
]

STORY = {
    "slug": "w01d4-concept", "lesson": "w01d4", "kind": "concept",
    "title": "RAG in one picture",
    "claim": "RAG finds the right passages and puts them in the prompt, so the model answers from your docs and not from memory.",
    "plan": [l.strip("- ").replace("\n  ", " ") for l in __doc__.split("The plan:")[1].split("Real panels:")[0].strip().split("\n- ")],
    "panels": PANELS,
    "steps": STEPS,
}

if __name__ == "__main__":
    out = HERE / "w01d4.json"
    out.write_text(json.dumps(STORY, ensure_ascii=False, indent=1) + "\n")
    print("wrote", out, len(STEPS), "steps,", sum(len(s["beats"]) for s in STEPS), "beats")
