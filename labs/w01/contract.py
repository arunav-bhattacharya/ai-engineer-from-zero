# w01/contract.py
# Structured output: a JSON schema is the contract between the model and your code.
# Ask for a reply that matches the schema, validate it, and retry a few times.
import json
from typing import Literal

from openai import OpenAI
from pydantic import BaseModel, Field, ValidationError

# Config
MODEL = "qwen3.5:4b"
MAX_TRIES = 3  # each retry is one more full call, billed and timed like the first
TICKET = "I was charged 25 dollars on bill B-1042, but I paid on the due date."


class Triage(BaseModel):
    label: Literal["late_fee", "refund", "autopay", "other"]
    bill_id: str | None = Field(description="The bill ID, such as B-1042, or null if there is none")
    amount_usd: float | None = Field(description="The amount in the ticket, or null if there is none")
    needs_human: bool = Field(description="True if a person must act on the ticket")


schema = Triage.model_json_schema()
client = OpenAI(base_url="http://localhost:11434/v1", api_key="ollama")
messages = [
    {"role": "system", "content": "Sort the support ticket. Reply with JSON only, for this schema:\n" + json.dumps(schema)},
    {"role": "user", "content": f"<ticket>{TICKET}</ticket>"},
]

for attempt in range(1, MAX_TRIES + 1):
    resp = client.chat.completions.create(
        model=MODEL,
        messages=messages,
        temperature=0,  # always the most likely next token, so the output varies less
        reasoning_effort="none",
        response_format={"type": "json_schema", "json_schema": {"name": "triage", "schema": schema}},
    )
    text = resp.choices[0].message.content or ""
    try:
        result = Triage.model_validate_json(text)
        break
    except ValidationError as err:
        print(f"try {attempt}: the reply breaks the contract ({err.error_count()} errors)")
        messages += [
            {"role": "assistant", "content": text},
            {"role": "user", "content": f"That reply does not match the schema:\n{err}\nReply again, with JSON only."},
        ]
else:
    raise SystemExit(f"No valid reply after {MAX_TRIES} tries. Send the ticket to a person.")

print(result.model_dump())
# The schema checks the shape only. Check the values that your code acts on.
if result.bill_id is not None and not result.bill_id.startswith("B-"):
    print("The bill ID has the wrong form. Do not act on it.")
