# w14/drills/tiny_rag.py
"""Drill 2 (10 minutes): a tiny retriever, with no model and no database.

1. chunk(doc_id, text, max_words=40): split text on blank lines into paragraphs. Split any paragraph
   longer than max_words into pieces of max_words words. Return [(f"{doc_id}#1", text), ...] in order.
2. tokenize(text): lowercase words made of letters and digits only. "AutoPay's $30" -> ["autopay", "s", "30"].
3. Retriever(docs): docs is {doc_id: text}. Chunk every doc and build what search needs.
4. Retriever.search(query, k=3): score each chunk as the sum, over the query's words, of
   (times the word appears in the chunk) * idf, with idf = log((N + 1) / (df + 1)) + 1, where N is the
   number of chunks and df the number of chunks that contain the word. Return the ids of the top k
   chunks with a score above 0, best first. Break ties by chunk order.
Tests: uv run pytest w14/drills -k rag
"""
import math  # noqa: F401  (you will need it)
import re  # noqa: F401  (you will need it)


def chunk(doc_id, text, max_words=40):
    raise NotImplementedError("your code here")


def tokenize(text):
    raise NotImplementedError("your code here")


class Retriever:
    def __init__(self, docs):
        raise NotImplementedError("your code here")

    def search(self, query, k=3):
        raise NotImplementedError("your code here")
