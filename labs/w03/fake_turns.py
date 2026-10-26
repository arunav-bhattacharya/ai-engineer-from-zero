# w03/fake_turns.py: you own the list, so you can write earlier turns yourself
from llm import chat

history = [
    {"role": "user", "content": "Status of payment PAY-1001?"},
    {"role": "assistant", "content": "STATUS: posted | DATE: 2026-11-02"},  # written by you, not the model
    {"role": "user", "content": "Status of payment PAY-1002?"},
]
print("roles sent:", [m["role"] for m in history])
print("reply:", chat(history))
