# w07/time_halves.py
# How much cheaper is the retrieval half? Time search() alone, then the whole bot.
import time

from evals.bot import ask, search

QUESTION = "How far ahead can I schedule a payment?"
for name, step in [("search only", lambda: search(QUESTION)), ("whole bot", lambda: ask(QUESTION))]:
    start = time.perf_counter()
    step()
    print(f"{name:12} {time.perf_counter() - start:6.2f}s")
