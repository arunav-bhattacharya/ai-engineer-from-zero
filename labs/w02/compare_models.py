# w02/compare_models.py: run one test set on each model, and count the right labels, the wait and the cost
#   uv run python w02/compare_models.py                       # the local models: no key, no cost
#   LLM_PROVIDER=claude uv run python w02/compare_models.py   # adds one paid model: your choice, with your own key
import statistics
import time

from openai import OpenAI

import llm

RULE = "Classify the ticket as BILLING, LOGIN or OTHER. Reply with one word."
TICKETS = [   # fake data. Each ticket has the label that you expect.
    ("I was charged twice for my card bill.", "BILLING"),
    ("I cannot sign in. The app says that my password is wrong.", "LOGIN"),
    ("Where is your office in Pune?", "OTHER"),
    ("The code by text message never arrives, so I am locked out.", "LOGIN"),
    ("My autopay took the money on the wrong day.", "BILLING"),
    ("Do you have a dark mode?", "OTHER"),
    ("Why is there a late fee on my statement?", "BILLING"),
    ("The app closes when I open it.", "OTHER"),
]
LOCAL = ["qwen3.5:4b", "qwen3.5:9b"]   # a model that you did not pull is left out
if llm.local_runtime() == "lmstudio":   # LM Studio lists its own model id
    LOCAL = [llm.MODELS["lmstudio"]]
# List prices in dollars for 1M tokens (input, output), read in December 2026. Read the price page before you use them.
PRICES = {"claude-haiku-5-5": (0.10, 0.50), "gpt-6-luna": (0.10, 0.50)}

local = OpenAI(base_url=llm.local_url(), api_key="ollama")
pulled = {m.id for m in local.models.list()}
candidates = [("ollama", m) for m in LOCAL if m in pulled]
if not llm.is_local():   # a paid model runs only when you ask for it
    candidates.append((llm.PROVIDER, llm.MODELS[llm.PROVIDER]))


def ask(provider, model, ticket):
    """Return (reply, input tokens, output tokens)."""
    if provider == "claude":
        resp = llm.claude_client().messages.create(
            model=model, max_tokens=1024, system=RULE, messages=[{"role": "user", "content": ticket}]
        )
        text = "".join(b.text for b in resp.content if b.type == "text")
        return text, resp.usage.input_tokens, resp.usage.output_tokens
    client = local if provider == "ollama" else OpenAI(api_key=llm.api_key("openai"))
    resp = client.chat.completions.create(
        model=model, reasoning_effort="none",   # no hidden thinking: the label needs none
        messages=[{"role": "system", "content": RULE}, {"role": "user", "content": ticket}],
    )
    return resp.choices[0].message.content or "", resp.usage.prompt_tokens, resp.usage.completion_tokens


for provider, model in candidates:
    price_in, price_out = PRICES.get(model, (0.0, 0.0))
    right, waits, tokens_in, tokens_out = 0, [], 0, 0
    print(f"\n##### {provider} / {model}")
    for ticket, expected in TICKETS:
        start = time.perf_counter()
        reply, t_in, t_out = ask(provider, model, ticket)
        waits.append(time.perf_counter() - start)
        label = reply.strip().upper().strip(".")
        right += label == expected
        tokens_in, tokens_out = tokens_in + t_in, tokens_out + t_out
        mark = "ok   " if label == expected else "WRONG"
        print(f"{mark}  {waits[-1]:5.2f}s  {label[:20]:8}  (expected {expected})  {ticket}")
    cost = (tokens_in * price_in + tokens_out * price_out) / 1_000_000
    print(f"{model}: {right} of {len(TICKETS)} right | middle wait {statistics.median(waits):.2f}s | "
          f"slowest {max(waits):.2f}s | {tokens_in} tokens in, {tokens_out} out | ${cost:.6f}")
