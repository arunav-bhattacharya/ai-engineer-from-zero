# w04/think_dial.py
# Turn local reasoning off, down and up, and measure what each setting costs.
# Ollama maps reasoning_effort to its "think" setting; "none" turns thinking off.
import time
from openai import OpenAI
from w04.cot_compare import QUESTION, EXPECTED, final_number

client = OpenAI(base_url="http://localhost:11434/v1", api_key="ollama")
PROMPT = QUESTION + "\n\nEnd with one final line: ANSWER: <number>"

for effort in ["none", "low", "high"]:
    start = time.time()
    resp = client.chat.completions.create(
        model="qwen3.5:4b", reasoning_effort=effort,
        messages=[{"role": "user", "content": PROMPT}],
    )
    msg = resp.choices[0].message
    thinking = getattr(msg, "reasoning", None) or ""
    print(f"{effort:5} correct {final_number(msg.content) == EXPECTED!s:5}  "
          f"output tokens {resp.usage.completion_tokens:5}  thinking words {len(thinking.split()):5}  "
          f"secs {time.time() - start:5.1f}")
