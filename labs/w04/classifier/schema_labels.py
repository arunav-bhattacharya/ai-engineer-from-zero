# w04/classifier/schema_labels.py
# Let the server enforce the label set: Ollama turns a JSON schema into a hard limit on the output.
import json
from openai import OpenAI
from w04.classifier.ticket_prompts import CATEGORIES, PRIORITIES, RULES
from w04.classifier.tickets import TICKETS

import llm

SCHEMA = {"type": "object", "required": ["category", "priority", "reason"], "properties": {
    "category": {"type": "string", "enum": CATEGORIES},
    "priority": {"type": "string", "enum": PRIORITIES},
    "reason": {"type": "string"}}}
client = OpenAI(base_url=llm.local_url(), api_key="ollama")

for tid, text, gold_cat, gold_pri in TICKETS[:5]:
    resp = client.chat.completions.create(
        model="qwen3.5:4b", temperature=0,
        messages=[{"role": "system", "content": RULES}, {"role": "user", "content": f"<ticket>{text}</ticket>"}],
        response_format={"type": "json_schema", "json_schema": {"name": "ticket_label", "schema": SCHEMA}},
    )
    data = json.loads(resp.choices[0].message.content)  # no regex and no think-stripping needed
    print(f"#{tid} {data['category']}/{data['priority']} (gold {gold_cat}/{gold_pri})")
