# w08/orchestrator.py: a lead call splits the task, workers answer the parts, the lead merges. (Ollama, free)
import json
import re
from concurrent.futures import ThreadPoolExecutor

from llm import chat

TASK = "Compare paying a bill from a bank account and by debit card: cost, speed and risk."

plan = chat([{"role": "user", "content": TASK}],
            system='Split the task into 2 to 4 small sub-questions. Reply with JSON only: {"parts": ["..."]}')
parts = json.loads(re.search(r"\{.*\}", plan, re.S).group())["parts"]   # the lead picks the parts at run time
print("lead picked:", *parts, sep="\n  ")

with ThreadPoolExecutor() as pool:                                      # workers run at the same time
    answers = list(pool.map(lambda p: chat([{"role": "user", "content": p}], system="Answer in 2 sentences."), parts))

notes = "\n\n".join(f"Q: {p}\nA: {a}" for p, a in zip(parts, answers))
merged = chat([{"role": "user", "content": notes}], system="Merge these answers into one comparison of under 80 words.")
print(f"\n{len(parts) + 2} model calls\n{merged}")
