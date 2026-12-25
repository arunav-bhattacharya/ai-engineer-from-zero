# w06/li_defaults.py
"""Ask a LlamaIndex bot that keeps the defaults, and print what they decide for you.
Run: uv run --project envs/llamaindex python w06/li_defaults.py
"""
from llama_index.core import Settings, SimpleDirectoryReader, VectorStoreIndex
from llama_index.core.constants import DEFAULT_SIMILARITY_TOP_K
from llama_index.embeddings.ollama import OllamaEmbedding
from llama_index.llms.ollama import Ollama

Settings.embed_model = OllamaEmbedding(model_name="nomic-embed-text")
Settings.llm = Ollama(model="qwen3.5:4b", temperature=0, context_window=8192, request_timeout=120.0, thinking=False)

parser = Settings.node_parser   # what from_documents() uses when you pass no splitter
print("chunk size", parser.chunk_size, "overlap", parser.chunk_overlap, "top k", DEFAULT_SIMILARITY_TOP_K)

index = VectorStoreIndex.from_documents(SimpleDirectoryReader("rag/docs", required_exts=[".md"]).load_data())
engine = index.as_query_engine()
reply = engine.query("How much is the late fee?")
print("nodes", len(index.docstore.docs), "| sources in the prompt", len(reply.source_nodes))
print("answer:", reply)

prompt = engine.get_prompts()["response_synthesizer:text_qa_template"]
print("\nThe system message that you did not write:")
print(prompt.format_messages(llm=Settings.llm, context_str="", query_str="")[0].content)
