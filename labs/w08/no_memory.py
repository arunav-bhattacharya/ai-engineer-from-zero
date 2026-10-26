# w08/no_memory.py: the model forgets between calls unless your code sends the history. (Ollama, free)
from llm import chat

first = [{"role": "user", "content": "My favorite payment day is the 1st. Please remember it."}]
reply = chat(first)
print("call 1:", reply[:90])

ask = {"role": "user", "content": "What is my favorite payment day?"}
print("call 2, no history:  ", chat([ask])[:90])                                          # a brand-new call
print("call 3, with history:", chat(first + [{"role": "assistant", "content": reply}, ask])[:90])
