# w08/invent_id.py: what does the model send for a user ID that it cannot know? (Ollama, free)
from collections import Counter

from good_tools import FIND_BILLS
from openai import OpenAI

client = OpenAI(base_url="http://localhost:11434/v1", api_key="ollama")
schema = FIND_BILLS["input_schema"]
bad = {**schema, "properties": {"user_id": {"type": "string", "description": "ID of the user"}, **schema["properties"]},
       "required": ["user_id", *schema["required"]]}


def user_id():
    msg = client.chat.completions.create(
        model="qwen3.5:4b", messages=[{"role": "user", "content": "What do I owe City Power?"}], reasoning_effort="none",
        tools=[{"type": "function", "function": {"name": FIND_BILLS["name"], "description": FIND_BILLS["description"],
                                                 "parameters": bad}}]).choices[0].message
    if not msg.tool_calls:
        return "(asks the user)"
    args = msg.tool_calls[0].function.arguments
    return args.split('"user_id":"')[-1].split('"')[0] if '"user_id":"' in args else args


for value, count in Counter(user_id() for _ in range(10)).most_common():
    print(f"{count:2} x  {value}")
