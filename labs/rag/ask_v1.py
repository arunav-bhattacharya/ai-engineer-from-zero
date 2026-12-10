# rag/ask_v1.py
"""The first RAG bot, kept as v1 so that the upgraded bot can compare with it (cp rag/ask.py rag/ask_v1.py). Answer from the docs, with numbered sources.
Run from the repo root: uv run python -m rag.ask_v1 "Can I pay with a credit card?"
Switch the chat model with LLM_PROVIDER=claude (embeddings follow rag/index/meta.json).
Raising TOP_K or the chunk size on Ollama? Raise its context length first (Ollama app Settings),
so long prompts are not cut.
"""
import sys

from llm import chat
from rag.retrieve import retrieve

REFUSAL = "I don't know based on the Acme BillPay docs."
SYSTEM = f"""You answer customer questions about Acme BillPay, a bill-payment product.
Rules:
- Use ONLY the numbered context blocks. Never use outside knowledge.
- Cite the blocks you used, like [1] or [2][3].
- If the context does not answer the question, reply exactly: {REFUSAL}
- Keep the answer under 80 words."""


def build_prompt(question, hits):
    """Number each chunk so the model can cite it."""
    blocks = [f"[{n}] ({h['source']} > {h['heading']})\n{h['text']}" for n, h in enumerate(hits, 1)]
    return "Context:\n\n" + "\n\n".join(blocks) + f"\n\nQuestion: {question}"


def answer(question):
    """Return (answer_text, hits). The eval scripts call this function directly."""
    hits = retrieve(question)
    if not hits:                      # nothing relevant: refuse without calling the model
        return REFUSAL, []
    messages = [{"role": "user", "content": build_prompt(question, hits)}]
    return chat(messages, system=SYSTEM, temperature=0), hits


if __name__ == "__main__":
    question = " ".join(sys.argv[1:]) or "When does AutoPay run?"
    text, hits = answer(question)
    print(text)
    print("\nSources:")
    for n, h in enumerate(hits, 1):   # print sources from our hit list, not from the model's text
        print(f"  [{n}] {h['source']} > {h['heading']}  (score {h['score']:.2f})")
    if not hits:
        print("  none above the score threshold")
