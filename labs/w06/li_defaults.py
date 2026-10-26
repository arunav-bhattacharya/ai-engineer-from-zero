# w06/li_defaults.py
"""Print three LlamaIndex defaults that decide what your bot retrieves.
Run: uv run --project envs/llamaindex python w06/li_defaults.py
"""
from llama_index.core import Settings
from llama_index.core.constants import DEFAULT_SIMILARITY_TOP_K

parser = Settings.node_parser   # what from_documents() uses when you pass no splitter
print("chunk size", parser.chunk_size, "overlap", parser.chunk_overlap, "top k", DEFAULT_SIMILARITY_TOP_K)
