# w03/reminder.py: a short reminder for one bill, with a cap that is too small
#   uv run python w03/reminder.py 'water, $58.00, due on March 17'    # the local model: no key, no cost
import sys

import anthropic

client = anthropic.Anthropic(base_url="http://localhost:11434", api_key="ollama")  # Ollama ignores the key


def reminder(bill):
    return client.messages.create(
        model="qwen3.5:4b",
        max_tokens=60,
        messages=[{"role": "user", "content": "Write a one-line reminder for this bill: " + bill}],
    )


resp = reminder(sys.argv[1])
print("block types:", [block.type for block in resp.content])
print("stop_reason:", resp.stop_reason)
tokens_in = resp.usage.input_tokens + (resp.usage.cache_read_input_tokens or 0)  # Ollama counts its cache apart
print("tokens:", tokens_in, "in,", resp.usage.output_tokens, "out")
print("answer:", "".join(block.text for block in resp.content if block.type == "text"))
