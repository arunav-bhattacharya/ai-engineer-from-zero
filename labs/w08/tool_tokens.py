# w08/tool_tokens.py: what do tool definitions add to every call? Counts on the local model. (Ollama, free)
# This lab uses Ollama's own /api/ endpoints, so it runs on Ollama also with LLM_PROVIDER=lmstudio.
import httpx
from good_tools import FIND_BILLS

ASK = [{"role": "user", "content": "What do I owe City Power?"}]

for n in (0, 1, 10, 30):   # n copies of one tool, with new names
    tools = [{"type": "function", "function": {"name": f"{FIND_BILLS['name']}_{i}", "description": FIND_BILLS["description"],
                                               "parameters": FIND_BILLS["input_schema"]}} for i in range(n)]
    reply = httpx.post("http://localhost:11434/api/chat", timeout=300, json={
        "model": "qwen3.5:4b", "messages": ASK, "tools": tools, "stream": False, "think": False,
        "options": {"num_predict": 1, "num_ctx": 16384}}).json()
    print(f"{n:2} tools: {reply['prompt_eval_count']:6,} input tokens, sent again with each call")
