# w03/roles_demo.py: the model knows only what this one request holds
#   uv run python w03/roles_demo.py    # the local model: no key, no cost
from llm import chat

SYSTEM = "You are a support assistant for a fake bill-payment app. Reply in at most two sentences."
history = []  # the memory of the chat: your code holds it, the model does not


def ask(text):
    history.append({"role": "user", "content": text})
    try:
        reply = chat(history, system=SYSTEM)  # the full list goes in each call
    except Exception:
        history.pop()  # the call failed: remove the question, so the list has no question without an answer
        raise
    history.append({"role": "assistant", "content": reply})
    print(f"you> {text}\nbot> {reply}\n")
    return reply


if __name__ == "__main__":
    ask("My name is Sam and my card bill is due on the 20th.")
    ask("What is my name, and when is my bill due?")
    print(f"Messages in the list now: {len(history)}\n")

    # The same question with no list: the model cannot know the answer.
    alone = chat([{"role": "user", "content": "What is my name, and when is my bill due?"}], system=SYSTEM)
    print(f"with no history> {alone}")
