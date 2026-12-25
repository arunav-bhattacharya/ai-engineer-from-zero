# fw/li_rag.py
"""The first RAG bot rebuilt with LlamaIndex: load, chunk, embed, retrieve, answer with chunk ids.
Lives in its own uv project, envs/llamaindex (llama-index-llms-openai needs openai<3, llm.py needs 3.x).
Run from the repo root: uv run --project envs/llamaindex python -m fw.li_rag "When does AutoPay run?"
Switch the chat model with LLM_PROVIDER=claude or LLM_PROVIDER=openai. Embeddings stay on Ollama.
"""
import json
import os
import sys
from pathlib import Path

from llama_index.core import PromptTemplate, Settings, SimpleDirectoryReader, VectorStoreIndex
from llama_index.core.node_parser import MarkdownNodeParser
from llama_index.embeddings.ollama import OllamaEmbedding

DOCS_DIR = Path(__file__).parent.parent / "rag" / "docs"
# Embeddings and the local chat model use langchain-ollama, Ollama's own API: this file runs on Ollama also with LLM_PROVIDER=lmstudio.
OLLAMA_URL = os.getenv("OLLAMA_HOST", "http://localhost:11434")
PROVIDER = os.getenv("LLM_PROVIDER", "ollama")   # "ollama" | "claude" | "openai"
TOP_K = 4   # LlamaIndex's default is 2
QA_PROMPT = PromptTemplate("""You answer customer questions about Acme BillPay, a bill-payment product.
Rules:
- Use ONLY the sources. Never use outside knowledge.
- End every sentence with the id of its source in square brackets, like [autopay.md#2].
- If the sources do not answer the question, reply exactly: I don't know based on the Acme BillPay docs.
- Keep the answer under 80 words.

Sources:
{context_str}

Question: {query_str}
Answer: """)


def make_llm(provider):
    """One class per provider, each from its own package."""
    if provider == "claude":
        from llama_index.llms.anthropic import Anthropic
        # 4096, not 1024: hidden thinking and the answer share max_tokens (Haiku 5.5 thinks by default).
        return Anthropic(model="claude-haiku-5-5", max_tokens=4096)
    if provider == "openai":
        from llama_index.llms.openai import OpenAIResponses   # the older OpenAI class sends a temperature
        return OpenAIResponses(model="gpt-6-luna")
    from llama_index.llms.ollama import Ollama
    return Ollama(model="qwen3.5:4b", base_url=OLLAMA_URL, temperature=0,
                  request_timeout=120.0, context_window=8192,
                  thinking=False)   # qwen3.5 thinks by default: one question used the full 120 s


Settings.llm = make_llm(PROVIDER)
Settings.embed_model = OllamaEmbedding(
    model_name="nomic-embed-text", base_url=OLLAMA_URL,
    text_instruction="search_document: ", query_instruction="search_query: ")   # nomic task prefixes

docs = SimpleDirectoryReader(DOCS_DIR, required_exts=[".md"]).load_data()
nodes = [n for n in MarkdownNodeParser().get_nodes_from_documents(docs)
         if "\n" in n.text.strip()]   # one node per heading; drop title-only nodes like "# AutoPay"
count = {}
for node in nodes:
    name = node.metadata["file_name"]
    node.metadata["id"] = f"{name}#{count.setdefault(name, 0)}"   # same ids as rag/ingest.py
    count[name] += 1
    # Hide file_path, dates and sizes: by default they go into every prompt and every embedding.
    node.excluded_llm_metadata_keys = [k for k in node.metadata if k not in ("id", "header_path")]
    node.excluded_embed_metadata_keys = [k for k in node.metadata if k != "header_path"]
INDEX = VectorStoreIndex(nodes)   # embeds every node now, on each start
ENGINE = INDEX.as_query_engine(similarity_top_k=TOP_K, text_qa_template=QA_PROMPT)


def answer(question):
    """Return (answer_text, hits), the same shape as rag/ask.py."""
    resp = ENGINE.query(question)
    hits = [{"id": s.node.metadata["id"], "source": s.node.metadata["file_name"],
             "heading": s.node.text.splitlines()[0].lstrip("# "), "text": s.node.text, "score": s.score}
            for s in resp.source_nodes]
    return str(resp), hits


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
