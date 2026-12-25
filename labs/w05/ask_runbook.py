# w05/ask_runbook.py
"""Ask one runbook the same question two times: cut by count, then cut at the headings.
Run: uv run python w05/ask_runbook.py          (needs Ollama with the chat model and nomic-embed-text)
"""
import numpy as np

from llm import chat, embed

RUNBOOK = """# Payment queue is stuck
## Check the queue
Run `make queue-status`. If more than 500 payments wait, the queue is stuck. Then read the last error in the log of the worker.
## Restart the worker
Stop the import job first, because it writes to the same queue. If you do not stop it, customers pay two times. Then run `make restart-worker`. The queue is empty again after about 10 minutes.
## Who to call
| Time | Team | Channel |
|---|---|---|
| Day | Payments | #payments |
| Night | On-call | #night |
"""
QUESTION = "The payment queue is stuck. Can I restart the worker now?"
RULE = "Answer only from this text of a runbook. If the text does not say it, say so. One or two short sentences."


def by_count(text, size=30, overlap=10):
    words = text.split()
    return [" ".join(words[i:i + size]) for i in range(0, len(words) - overlap, size - overlap)]


def row_lines(part):
    """Write each table row as one full line: 'Time: Night, Team: On-call, Channel: #night.'"""
    out, names = [], None
    for line in part.strip().splitlines():
        if not line.startswith("|"):
            out.append(line)
            continue
        cells = [c.strip() for c in line.strip("|").split("|")]
        if names is None:
            names = cells
        elif set(cells[0]) != {"-"}:
            out.append(", ".join(f"{n}: {c}" for n, c in zip(names, cells)) + ".")
    return "\n".join(out)


def by_headings(text):
    page, *parts = text.split("\n## ")
    page = page.removeprefix("# ")
    return [f"{page} > {p.split(chr(10), 1)[0]}\n{row_lines(p.split(chr(10), 1)[1])}" for p in parts]


for name, chunks in [("BY COUNT", by_count(RUNBOOK)), ("AT THE HEADINGS", by_headings(RUNBOOK))]:
    vecs = np.array(embed(["search_document: " + c for c in chunks] + ["search_query: " + QUESTION]))
    vecs /= np.linalg.norm(vecs, axis=1, keepdims=True)
    best = int((vecs[:-1] @ vecs[-1]).argmax())
    print(f"=== {name}: {len(chunks)} chunks, the search picks chunk {best + 1}\n{chunks[best]}\n")
    print("BOT:", chat([{"role": "user", "content": f"{RULE}\n\n{chunks[best]}\n\nQuestion: {QUESTION}"}], temperature=0), "\n")
