# w02/context_cut.py
# Send one long text to a model with two window sizes, and see the small window cut it with no error.
# The model is nomic-embed-text. It turns a text into a list of numbers, and Ollama runs it on llama.cpp.
# Two texts that differ only in the fact must give two different lists. Equal lists: the model never saw the fact.
# This lab uses Ollama's own /api/ endpoints, so it runs on Ollama also with LLM_PROVIDER=lmstudio.
import httpx

MODEL = "nomic-embed-text"
WINDOWS = [512, 2048]   # 2,048 is the largest window of this model
FACT_LINE = 60          # the line of the log that holds the fact


def build(code):
    lines = [f"2026-10-{i % 28 + 1:02d} payment pay_{i:05d} amount {100 + i}.00 USD status SETTLED" for i in range(300)]
    lines.insert(FACT_LINE, f"Remember this: the test vault code is {code}.")
    return "\n".join(lines)


def embed(text, window):
    body = {"model": MODEL, "input": text, "options": {"num_ctx": window}}
    return httpx.post("http://localhost:11434/api/embed", json=body, timeout=120).json()


text = build(7342)
print(f"characters: {len(text):,}   estimate at 4 chars per token: {len(text) // 4:,}")
for window in WINDOWS:
    a, b = embed(text, window), embed(build(9981), window)
    seen = a["embeddings"] != b["embeddings"]
    print(f"window {window:5,}: model read {a['prompt_eval_count']:5,} tokens, no error.  "
          f"The fact was {'in the text that it read' if seen else 'cut'}.")
