# search.py: a first draft of the retrieval project. It fails four checks on purpose (w13d11).
from rank_bm25 import BM25Okapi          # not declared in deps
from rag.utils import tokenize           # this file is not in the project

api_key = "draft-key-1234567890abcd"     # a literal key in the code

if __name__ == "__main__":
    docs = [tokenize(d) for d in ["AutoPay settings", "Late fees and grace periods"]]
    print("recall@2", BM25Okapi(docs).get_scores(tokenize("autopay"))[0])
