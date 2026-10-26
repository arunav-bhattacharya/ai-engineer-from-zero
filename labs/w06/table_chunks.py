# w06/table_chunks.py
"""Three ways to chunk one row of a fee table. Which shape still says what '$3' means?
Run: uv run python w06/table_chunks.py
"""
import numpy as np

from llm import embed

HEADER = "| Payment method | Fee | Posts |"
ROW = "| Debit card | $3 | Same day |"
SHAPES = {"row alone": ROW,
          "header + row": HEADER + "\n" + ROW,
          "row as a sentence": "Payment method: debit card. Fee: $3 per payment. Posts: same day."}
QUESTION = "How much does it cost to pay by debit card?"

q = np.array(embed([f"search_query: {QUESTION}"], provider="ollama")[0])
for name, text in SHAPES.items():
    v = np.array(embed([f"search_document: {text}"], provider="ollama")[0])
    print(f"{v @ q / (np.linalg.norm(v) * np.linalg.norm(q)):.2f}  {name:18} {text!r}")
