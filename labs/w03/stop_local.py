# w03/stop_local.py: Chat Completions calls the stop reason "finish_reason" (free, local)
from openai import OpenAI

local = OpenAI(base_url="http://localhost:11434/v1", api_key="ollama")
QUESTION = "Explain in about 80 words why a bill payment can show as pending."

for budget in (1024, 20):
    resp = local.chat.completions.create(
        model="qwen3.5:4b", max_tokens=budget,  # thinking stays on here, on purpose
        messages=[{"role": "user", "content": QUESTION}])
    choice = resp.choices[0]
    print(f"--- max_tokens={budget}: finish_reason={choice.finish_reason}, "
          f"{resp.usage.completion_tokens} tokens out")
    print((choice.message.content or "(no visible text: thinking used the budget)")[:300], "\n")
