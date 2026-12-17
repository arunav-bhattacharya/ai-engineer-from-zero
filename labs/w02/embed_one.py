# w02/embed_one.py
# Turn one text into an embedding with the local model, twice, and look at the numbers.
import math

from openai import OpenAI

import llm

TEXT = "search_document: Pay my credit card bill."
client = OpenAI(base_url=llm.local_url(), api_key="ollama")

a = client.embeddings.create(model="nomic-embed-text", input=TEXT).data[0].embedding
b = client.embeddings.create(model="nomic-embed-text", input=TEXT).data[0].embedding
print(f"{len(a)} numbers, first five: {[round(x, 3) for x in a[:5]]}")
print(f"length of the vector: {math.sqrt(sum(x * x for x in a)):.3f}")
print(f"largest difference between the two runs: {max(abs(x - y) for x, y in zip(a, b)):.1e}")
