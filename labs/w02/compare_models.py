# w02/compare_models.py
# Run the same prompts on several models. Print latency, tokens, cost and replies.
# Claude and OpenAI run only if their API keys are set. Use fake data only.
import os
import time

from openai import OpenAI

PROMPTS = [
    "Classify this ticket as BILLING, LOGIN or OTHER. Reply with one word: 'I was charged twice for my card bill.'",
    "Extract the amount and due date as JSON: 'Your statement balance of $412.50 is due on 2026-11-20.'",
    "In one sentence, explain why a card payment might show as pending.",
]
# List prices in dollars per 1M tokens (input, output), as of October 2026. Check the pricing pages.
PRICES = {"qwen3.5:4b": (0.0, 0.0), "claude-haiku-5-5": (0.10, 0.50), "gpt-6-luna": (0.10, 0.50)}
CANDIDATES = [("ollama", "qwen3.5:4b")]
if os.getenv("ANTHROPIC_API_KEY"):
    CANDIDATES.append(("claude", "claude-haiku-5-5"))
if os.getenv("OPENAI_API_KEY"):
    CANDIDATES.append(("openai", "gpt-6-luna"))


def ask(provider, model, prompt):
    """Returns (reply, input_tokens, output_tokens, stop_reason)."""
    if provider == "claude":
        import anthropic
        resp = anthropic.Anthropic().messages.create(
            model=model, max_tokens=1024, messages=[{"role": "user", "content": prompt}]
        )
        text = "".join(b.text for b in resp.content if b.type == "text")
        return text, resp.usage.input_tokens, resp.usage.output_tokens, resp.stop_reason
    if provider == "ollama":
        client = OpenAI(base_url="http://localhost:11434/v1", api_key="ollama")
        extra = {"reasoning_effort": "none"}
    else:
        client, extra = OpenAI(), {}
    resp = client.chat.completions.create(model=model, messages=[{"role": "user", "content": prompt}], **extra)
    choice = resp.choices[0]
    return choice.message.content or "", resp.usage.prompt_tokens, resp.usage.completion_tokens, choice.finish_reason


for provider, model in CANDIDATES:
    price_in, price_out = PRICES[model]
    print(f"\n##### {provider} / {model}")
    for prompt in PROMPTS:
        start = time.perf_counter()
        reply, tokens_in, tokens_out, stop = ask(provider, model, prompt)
        secs = time.perf_counter() - start
        cost = (tokens_in * price_in + tokens_out * price_out) / 1_000_000
        print(f"[{secs:5.2f}s | in {tokens_in} | out {tokens_out} | ${cost:.6f} | {stop}] {reply.strip()[:100]}")
