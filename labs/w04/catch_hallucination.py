# w04/catch_hallucination.py
# Ask about a made-up app the model cannot know, three times each. Then add sources and a way out.
# Run: uv run python w04/catch_hallucination.py            (no sources)
#      uv run python w04/catch_hallucination.py grounded   (sources plus an "I don't know" rule)
import re
import sys
from llm import chat
from w04.grounded_answer import FALLBACK, SOURCE_BLOCK

QUESTIONS = ["What is the late fee in the Brightvale Pay app?",
             "Can Brightvale Pay customers pay their bill in euros?"]
GROUNDED = sys.argv[1:] == ["grounded"]
SYSTEM = (f"You answer questions about the Brightvale Pay app.\n<sources>\n{SOURCE_BLOCK}\n</sources>\n"
          f"Answer only from the sources. If they do not answer the question, reply exactly: {FALLBACK}"
          if GROUNDED else None)

for q in QUESTIONS:
    replies = [chat([{"role": "user", "content": q}], system=SYSTEM).strip() for _ in range(3)]
    amounts = sorted({a for r in replies for a in re.findall(r"\$\d+(?:\.\d\d)?", r)})
    print(f"Q: {q}\n   dollar amounts across 3 runs: {amounts or 'none'}")
    for r in replies:
        print("   -", r[:110].replace("\n", " "))
