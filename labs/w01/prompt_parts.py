# w01/prompt_parts.py
# One call, built from its parts. Print the share of the context that each part takes.
from openai import OpenAI

# Config
MODEL = "qwen3.5:4b"
SYSTEM = (
    "You answer questions from customers of PayRiver, a bill-payment app.\n"
    "Task: answer in two sentences, so that the customer knows what to do next.\n"
    "Rules: answer only from the policy below, because fees change and your training data is old. "
    "If the policy does not answer the question, say so, and offer a human agent.\n"
    "Format: plain text, no lists."
)
POLICY = "\n".join(
    f"Section {i}: payments of type {i % 4} post within {i % 3 + 1} business days." for i in range(1, 40)
) + "\nSection 40: the late fee is $25. It is charged 5 days after the due date."
HISTORY = [
    {"role": "user", "content": "Hi, I paid my electric bill on the 3rd."},
    {"role": "assistant", "content": "Thanks. How can I help with that payment?"},
]
QUESTION = "Why was I charged a late fee?"

parts = {
    "system prompt": SYSTEM,
    "policy": f"<policy>\n{POLICY}\n</policy>",
    "chat history": "\n".join(m["content"] for m in HISTORY),
    "question": QUESTION,
}
total = sum(len(text) for text in parts.values())
for name, text in parts.items():  # rough rule: 1 token is about 4 characters of English
    print(f"{name:14} {len(text) // 4:5} tokens  {100 * len(text) / total:5.1f}%")

messages = (
    [{"role": "system", "content": SYSTEM + "\n\n" + parts["policy"]}]  # stable parts first
    + HISTORY
    + [{"role": "user", "content": QUESTION}]  # the question goes last
)
client = OpenAI(base_url="http://localhost:11434/v1", api_key="ollama")
resp = client.chat.completions.create(
    model=MODEL, messages=messages, temperature=0.2, reasoning_effort="none"
)
print("\nanswer:", resp.choices[0].message.content)
print("tokens the model read:", resp.usage.prompt_tokens)
