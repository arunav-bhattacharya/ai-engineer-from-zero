# w06/idf_peek.py
"""How much is each word worth to BM25? Print IDF weights from your own index.
Run: uv run python w06/idf_peek.py
"""
from rag.hybrid import INDEX, tokenize

print("question tokens:", tokenize("What does return code R03 mean?"))
for word in ["r03", "returned", "autopay", "payment", "bounced"]:
    weight = INDEX.idf.get(word)            # None: the word is in no chunk at all
    print(f"  {word:9} {'not in any chunk' if weight is None else f'{weight:.2f}'}")
