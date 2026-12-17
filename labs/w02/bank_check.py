# w02/bank_check.py
# The same word in different company: does the whole-text embedding follow the meaning?
import numpy as np
from openai import OpenAI

TEXTS = ["I sat on the river bank.", "I opened a bank account.", "I opened a savings account."]
client = OpenAI(base_url="http://localhost:11434/v1", api_key="ollama")

resp = client.embeddings.create(model="nomic-embed-text", input=["clustering: " + t for t in TEXTS])
vecs = np.array([d.embedding for d in resp.data])
sims = vecs @ vecs.T   # Ollama returns vectors of length 1, so the dot product is the cosine
print(f"river bank   vs savings account: {sims[0, 2]:.3f}")
print(f"bank account vs savings account: {sims[1, 2]:.3f}")
