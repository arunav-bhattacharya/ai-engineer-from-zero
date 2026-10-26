# w03/roles_demo.py: the model only "remembers" what you send back to it
from llm import chat

SYSTEM = "You are a support assistant for a fake bill-payment app. Reply in at most two sentences."
history = []


def ask(text):
    history.append({"role": "user", "content": text})
    reply = chat(history, system=SYSTEM)  # the WHOLE list goes every time
    history.append({"role": "assistant", "content": reply})
    print(f"you> {text}\nbot> {reply}\n")


ask("My name is Sam and my card bill is due on the 20th.")
ask("What is my name, and when is my bill due?")
print(f"Messages in history now: {len(history)}\n")

# Same question with NO history: the model has no way to know.
fresh = chat([{"role": "user", "content": "What is my name, and when is my bill due?"}], system=SYSTEM)
print(f"without history> {fresh}")
