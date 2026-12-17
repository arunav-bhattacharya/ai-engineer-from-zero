# fw/lc_rag.py
"""The first RAG bot rebuilt with LangChain: load, chunk, embed, retrieve, answer with chunk ids.
Lives in its own uv project, envs/langchain (langchain-anthropic 1.7.6 needs anthropic<2, llm.py needs 2.x).
Run from the repo root: uv run --project envs/langchain python -m fw.lc_rag "When does AutoPay run?"
Switch the chat model with LLM_PROVIDER=claude or LLM_PROVIDER=openai. Embeddings stay on Ollama.
"""
import json
import os
import sys
from pathlib import Path

from langchain.chat_models import init_chat_model
from langchain_core.vectorstores import InMemoryVectorStore
from langchain_ollama import OllamaEmbeddings
from langchain_text_splitters import MarkdownHeaderTextSplitter

DOCS_DIR = Path(__file__).parent.parent / "rag" / "docs"
# Embeddings and the local chat model use langchain-ollama, Ollama's own API: this file runs on Ollama also with LLM_PROVIDER=lmstudio.
OLLAMA_URL = os.getenv("OLLAMA_HOST", "http://localhost:11434")
PROVIDER = os.getenv("LLM_PROVIDER", "ollama")   # "ollama" | "claude" | "openai", same as llm.py
MODELS = {"ollama": ("qwen3.5:4b", "ollama"), "claude": ("claude-haiku-5-5", "anthropic"),
          "openai": ("gpt-6-luna", "openai")}
TOP_K, MIN_SCORE = 4, 0.5   # same values as rag/retrieve.py
REFUSAL = "I don't know based on the Acme BillPay docs."
SYSTEM = f"""You answer customer questions about Acme BillPay, a bill-payment product.
Rules:
- Use ONLY the sources. Never use outside knowledge.
- End every sentence with the id of its source in square brackets, like [autopay.md#2].
- If the sources do not answer the question, reply exactly: {REFUSAL}
- Keep the answer under 80 words."""


class NomicEmbeddings(OllamaEmbeddings):
    """nomic-embed-text wants task prefixes. LangChain does not add them, so we do.
    Trap: OllamaEmbeddings.embed_query calls embed_documents, so call the parent's version directly,
    or every question gets both prefixes."""
    def embed_documents(self, texts):
        return super().embed_documents(["search_document: " + t for t in texts])

    def embed_query(self, text):
        return OllamaEmbeddings.embed_documents(self, ["search_query: " + text])[0]


def load_chunks():
    """One chunk per '## ' section, with the same ids and 'Title > Heading' prefix as rag/ingest.py."""
    splitter = MarkdownHeaderTextSplitter([("#", "title"), ("##", "heading")])
    chunks = []
    for path in sorted(DOCS_DIR.glob("*.md")):
        for n, doc in enumerate(splitter.split_text(path.read_text(encoding="utf-8"))):
            m = doc.metadata
            m.update(id=f"{path.name}#{n}", source=path.name)
            doc.page_content = f"{m.get('title')} > {m.get('heading')}\n{doc.page_content}"
            chunks.append(doc)
    return chunks


STORE = InMemoryVectorStore(NomicEmbeddings(model="nomic-embed-text", base_url=OLLAMA_URL))
STORE.add_documents(load_chunks())   # embeds every chunk now, on each start (no saved index)
name, provider = MODELS[PROVIDER]
# reasoning=False: qwen3.5 thinks by default, and that can take minutes
extra = {"temperature": 0, "base_url": OLLAMA_URL, "reasoning": False} if provider == "ollama" else {"max_tokens": 1024}
MODEL = init_chat_model(name, model_provider=provider, **extra)   # temperature only for the local model


def answer(question):
    """Return (answer_text, hits), the same shape as rag/ask.py."""
    pairs = STORE.similarity_search_with_score(question, k=TOP_K)   # (Document, cosine) pairs
    hits = [{**d.metadata, "text": d.page_content, "score": s} for d, s in pairs if s >= MIN_SCORE]
    if not hits:
        return REFUSAL, []
    sources = "\n\n".join(f"[{h['id']}] {h['text']}" for h in hits)
    reply = MODEL.invoke([("system", SYSTEM), ("human", f"Sources:\n\n{sources}\n\nQuestion: {question}")])
    return reply.text, hits


if __name__ == "__main__":
    if sys.argv[1:2] == ["--json"]:            # fw/compare.py reads one JSON line per question
        for q in sys.argv[2:]:
            text, hits = answer(q)
            print(json.dumps({"question": q, "text": text, "ids": [h["id"] for h in hits]}))
        sys.exit()
    question = " ".join(sys.argv[1:]) or "When does AutoPay run?"
    text, hits = answer(question)
    print(text, "\n\nSources:")
    for h in hits:
        print(f"  [{h['id']}] {h['heading']}  (score {h['score']:.2f})")
