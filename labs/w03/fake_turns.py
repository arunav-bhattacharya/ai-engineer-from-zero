# w03/fake_turns.py: you own the list, so you can write earlier turns yourself
#   uv run python w03/fake_turns.py    # the local model: no key, no cost
import re

from llm import chat

WRITTEN = [  # turns that you wrote: the model did not say these
    ("Status of payment PAY-1001?", "STATUS: posted | DATE: 2026-11-02"),
    ("Status of payment PAY-1002?", "STATUS: pending | DATE: 2026-11-03"),
    ("Status of payment PAY-1003?", "STATUS: failed | DATE: 2026-11-05"),
]
FORMAT = re.compile(r"STATUS: \w+ \| DATE: \d{4}-\d{2}-\d{2}")
RUNS = 5

for count in (1, 3):
    history = []
    for question, answer in WRITTEN[:count]:
        history += [{"role": "user", "content": question}, {"role": "assistant", "content": answer}]
    history.append({"role": "user", "content": "Status of payment PAY-1004?"})
    print(f"--- written turns: {count}. Roles sent: {[m['role'] for m in history]}")
    copied = 0
    for run in range(1, RUNS + 1):
        reply = chat(history).strip()
        copied += bool(FORMAT.fullmatch(reply))
        print(f"run {run}: {reply[:70]!r}")
    print(f"format copied: {copied} of {RUNS}\n")
