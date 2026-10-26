# w02/blind_vote.py
# Be your own Arena: the same model answers in two styles, shown in random order. You vote.
import random

from openai import OpenAI

MODEL = "qwen3.5:4b"
STYLES = {"short": "Answer in one plain sentence.", "long": "Answer in detail, with a heading and bullet points."}
QUESTIONS = ["What is a credit card grace period?", "Why might a card payment show as pending?", "What does autopay do?"]
client = OpenAI(base_url="http://localhost:11434/v1", api_key="ollama")


def ask(rule, question):
    msgs = [{"role": "system", "content": rule}, {"role": "user", "content": question}]
    resp = client.chat.completions.create(model=MODEL, messages=msgs, reasoning_effort="none")
    return resp.choices[0].message.content


picks = []
for q in QUESTIONS:
    answers = {style: ask(rule, q) for style, rule in STYLES.items()}
    order = random.sample(list(STYLES), 2)   # hide which style is which
    print(f"\n### {q}\n--- A ---\n{answers[order[0]]}\n--- B ---\n{answers[order[1]]}")
    vote = input("Which answer is better, A or B? ").strip().upper()
    picks.append(order[0] if vote == "A" else order[1])
print(f"\nYou picked the long, formatted answer {picks.count('long')} of {len(picks)} times.")
