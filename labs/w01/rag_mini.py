# w01/rag_mini.py
# A small RAG: embed fake docs, find the ones closest to the question,
# and let the model answer only from them.
import math

from openai import OpenAI

# Config
CHAT_MODEL = "qwen3.5:4b"
EMBED_MODEL = "nomic-embed-text"  # pulled in the setup lesson (make models)
DOC_PREFIX, QUERY_PREFIX = "search_document: ", "search_query: "  # nomic-embed-text needs these
TOP_K = 2
DOCS = [  # fake policy docs for a fake bill-pay product
    "Late fee: a payment received after 5 pm on the due date gets a 25 dollar late fee.",
    "Autopay: you can turn on autopay to pay the statement balance on the due date.",
    "Refunds: a duplicate payment is refunded to your bank account within 5 business days.",
    "Cutoff: payments made after 5 pm Eastern post on the next business day.",
    "Statements: your monthly statement is ready on the first day of each month.",
]
QUESTIONS = ["What time do I need to pay by?", "Can I pay my bill with bitcoin?"]

client = OpenAI(base_url="http://localhost:11434/v1", api_key="ollama")


def embed(texts, prefix):
    resp = client.embeddings.create(model=EMBED_MODEL, input=[prefix + t for t in texts])
    return [d.embedding for d in resp.data]


def cosine(a, b):
    # 1.0 means the two vectors point the same way; near 0 means unrelated.
    dot = sum(x * y for x, y in zip(a, b))
    return dot / (math.sqrt(sum(x * x for x in a)) * math.sqrt(sum(y * y for y in b)))


DOC_VECS = embed(DOCS, DOC_PREFIX)  # indexing: done once, ahead of time


def retrieve(question, k=TOP_K):
    q = embed([question], QUERY_PREFIX)[0]
    scored = [(cosine(q, v), doc) for doc, v in zip(DOCS, DOC_VECS)]
    return sorted(scored, reverse=True)[:k]


def answer(question):
    hits = retrieve(question)
    context = "\n".join(f"- {doc}" for _, doc in hits)
    prompt = (
        "Answer using ONLY the context below. "
        "If the context does not contain the answer, say: I don't know.\n\n"
        f"Context:\n{context}\n\nQuestion: {question}"
    )
    resp = client.chat.completions.create(
        model=CHAT_MODEL,
        messages=[{"role": "user", "content": prompt}],
        temperature=0,
        reasoning_effort="none",  # answer directly, without thinking first
    )
    return hits, resp.choices[0].message.content, resp.usage.prompt_tokens


for question in QUESTIONS:
    hits, reply, prompt_tokens = answer(question)
    print("Q:", question)
    for score, doc in hits:
        print(f"   {score:.3f}  {doc[:60]}")
    print("A:", reply)
    print(f"   (prompt tokens: {prompt_tokens})\n")
