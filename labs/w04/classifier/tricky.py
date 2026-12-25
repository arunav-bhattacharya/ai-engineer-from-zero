# w04/classifier/tricky.py
# Classify only the three tickets that test the tie-break rules, with the zero-shot prompt.
from llm import chat
from w04.classifier.classify import parse
from w04.classifier.ticket_prompts import zero_shot
from w04.classifier.tickets import TICKETS

for tid, text, gold_cat, gold_pri in TICKETS:
    if tid in (7, 19, 20):
        system, messages = zero_shot(text)
        data = parse(chat(messages, system=system, temperature=0)) or {}
        print(f"#{tid} got {data.get('category')}/{data.get('priority')}, want {gold_cat}/{gold_pri}")
        print(f"    reason: {data.get('reason')}")
