# w05/header_effect.py
"""Does a 'Doc title > Heading' line help a chunk match? Score it with and without.
Run: uv run python w05/header_effect.py
"""
import numpy as np

from llm import embed

CHUNK = "It is waived once every 12 months. Ask in the app under Help."
HEADER = "Late fees > Courtesy waiver\n"
QUESTION = "Can my late fee be waived?"

texts = ["search_document: " + CHUNK, "search_document: " + HEADER + CHUNK, "search_query: " + QUESTION]
vecs = np.array(embed(texts))
vecs /= np.linalg.norm(vecs, axis=1, keepdims=True)
print(f"no header:   {vecs[0] @ vecs[2]:.3f}")
print(f"with header: {vecs[1] @ vecs[2]:.3f}")
