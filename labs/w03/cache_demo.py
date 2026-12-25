# w03/cache_demo.py: five calls that start with the same long text; read the cache counts in `usage`
#   uv run python w03/cache_demo.py                       # the local model: no key, no cost
#   uv run python w03/cache_demo.py time                  # a time in the first line of the prompt
#   LLM_PROVIDER=claude uv run python w03/cache_demo.py   # the paid API: your choice
import sys
import time

import llm

# A long block that does not change. A real app puts a policy document or a list of tools here.
POLICY = "\n".join(
    f"Rule {i}: payments scheduled after 8 pm post on the next business day." for i in range(1, 201)
)
QUESTIONS = [
    "When does a payment scheduled at 9 pm post?",
    "Can I schedule a payment at 10 pm on a Friday?",
    "Does a payment at 7 pm post the same day?",
    "What does rule 12 say?",
    "Is 8 pm the limit for the same day?",
]
client = llm.claude_client()  # the Claude SDK, on the local model or on the paid API


def ask(question):
    top = "You answer questions about a bill-payment app. Reply in one sentence."
    if "time" in sys.argv:
        top = f"Time: {time.time()}. " + top  # the first line is different on each call
    start = time.perf_counter()
    resp = client.messages.create(
        model=llm.claude_model(),
        max_tokens=200,
        system=[
            {"type": "text", "text": top},
            # The Claude API caches the prompt up to this mark. Ollama ignores the mark and keeps its own cache.
            {"type": "text", "text": POLICY, "cache_control": {"type": "ephemeral"}},
        ],
        messages=[{"role": "user", "content": question}],  # the part that changes goes last
        **llm.claude_extras(),  # on the local model: no thinking step
    )
    u = resp.usage
    return time.perf_counter() - start, u.input_tokens, u.cache_creation_input_tokens or 0, u.cache_read_input_tokens or 0


for n, question in enumerate(QUESTIONS, 1):
    secs, new, write, read = ask(question)
    print(f"call {n}: {secs:4.1f}s  input={new + write + read}  not_cached={new}  cache_write={write}  cache_read={read}")
