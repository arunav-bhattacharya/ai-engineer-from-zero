# w06/llm_rerank_fallback.py
"""Break the LLM reranker on purpose: a reply that is not JSON must keep the hybrid order.
Run: uv run python w06/llm_rerank_fallback.py   (no model call: the reply is faked)
"""
import rag.rerank as rr
from rag.hybrid import hybrid

question = "Can I get my money back if a payment fails?"
pool = hybrid(question, k=5)
rr.chat = lambda *args, **kwargs: "Sure! Passage p2 looks best to me."   # a chatty reply with no JSON
best = rr.rerank_llm(question, pool, top=5)
print("hybrid order:  ", [h["id"] for h in pool])
print("after rerank:  ", [h["id"] for h in best])
print("scores used:   ", [h["rerank"] for h in best])
