# w05/blur.py
"""One vector for a whole page, or one per section? Score both against a narrow question.
Run: uv run python w05/blur.py
"""
import numpy as np

from llm import embed

SECTIONS = {
    "When a late fee applies": "If at least the minimum due has not posted by the due date, we charge a late fee.",
    "Fee amount": "The late fee is $30.",
    "Courtesy waiver": "You can ask us to waive one late fee every 12 months.",
    "Credit reporting": "We report a payment as late to credit bureaus only when it is 30 or more days past due.",
}
QUESTION = "Will one late payment hurt my credit report?"

whole = "Late fees\n" + "\n".join(SECTIONS.values())
texts = ["search_document: " + whole]
texts += [f"search_document: Late fees > {h}\n{b}" for h, b in SECTIONS.items()]
vecs = np.array(embed(texts + ["search_query: " + QUESTION]))
vecs /= np.linalg.norm(vecs, axis=1, keepdims=True)
scores = vecs[:-1] @ vecs[-1]          # cosine of each text with the question

print(f"{scores[0]:.3f}  whole page, one vector")
for heading, score in zip(SECTIONS, scores[1:]):
    print(f"{score:.3f}  section: {heading}")
