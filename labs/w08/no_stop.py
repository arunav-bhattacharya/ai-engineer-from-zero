"""no_stop.py: what does a model write when no server stops it after its request for a tool?

The text below is the raw text that the server builds. It ends in the empty field of the result, where only your code may write.
Run: ollama must run, with the model qwen3.5:4b.   uv run python w08/no_stop.py
"""
import json
import urllib.request

TOOL = {"type": "function", "function": {"name": "get_bill", "description": "Get one bill: payee, amount due and due date.",
        "parameters": {"type": "object", "properties": {"bill_id": {"type": "string"}}, "required": ["bill_id"]}}}
PROMPT = f"""<|im_start|>system
You help customers of a bill app.

# Tools
<tools>
{json.dumps(TOOL)}
</tools>
For each function call, return a json object within <tool_call></tool_call> tags.<|im_end|>
<|im_start|>user
How much is my bill BILL-1001?<|im_end|>
<|im_start|>assistant
<think>

</think>

"""
REQUEST = '<tool_call>\n{"name": "get_bill", "arguments": {"bill_id": "BILL-1001"}}\n</tool_call><|im_end|>\n'
EMPTY_RESULT = "<|im_start|>user\n<tool_response>\n"


def go_on(text: str, seed: int) -> str:
    body = {"model": "qwen3.5:4b", "prompt": text, "raw": True, "stream": False, "options": {"seed": seed, "num_predict": 60, "temperature": 1}}
    request = urllib.request.Request("http://localhost:11434/api/generate", json.dumps(body).encode(), {"Content-Type": "application/json"})
    with urllib.request.urlopen(request, timeout=200) as reply:
        return json.load(reply)["response"]


if __name__ == "__main__":
    for seed in range(8):
        print(seed, go_on(PROMPT + REQUEST + EMPTY_RESULT, seed).split("</tool_response>")[0].strip().replace("\n", " ")[:110])
