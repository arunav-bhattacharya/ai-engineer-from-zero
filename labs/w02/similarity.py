# w02/similarity.py
# Embed sentences with a local model and rank them against a query by cosine similarity.
# The setup lesson pulled nomic-embed-text. If `ollama list` lacks it: ollama pull nomic-embed-text
import math

from openai import OpenAI

MODEL = "nomic-embed-text"
QUERY = "my card payment failed"
SENTENCES = [
    "How do I pay my credit card bill?",
    "I want to make a payment on my card.",
    "My payment was declined.",
    "Why did my card get rejected at checkout?",
    "How do I reset my password?",
    "The best recipe for banana bread.",
]


def cosine(a, b):
    dot = sum(x * y for x, y in zip(a, b))
    len_a = math.sqrt(sum(x * x for x in a))
    len_b = math.sqrt(sum(y * y for y in b))
    return dot / (len_a * len_b)


client = OpenAI(base_url="http://localhost:11434/v1", api_key="ollama")

# nomic-embed-text works best with these task prefixes.
texts = ["search_query: " + QUERY] + ["search_document: " + s for s in SENTENCES]
resp = client.embeddings.create(model=MODEL, input=texts)
vectors = [d.embedding for d in resp.data]
query_vec, doc_vecs = vectors[0], vectors[1:]

print(f"each vector has {len(query_vec)} numbers")
print(f"first five: {[round(x, 3) for x in query_vec[:5]]}\n")

scored = sorted(zip(SENTENCES, doc_vecs), key=lambda p: cosine(query_vec, p[1]), reverse=True)
for sentence, vec in scored:
    print(f"{cosine(query_vec, vec):.3f}  {sentence}")
