# w03/extract_local.py: validate and retry; works with any provider in llm.py
import json
from pydantic import ValidationError
from llm import chat
from w03.payment_schema import MESSAGE, PaymentRequest  # the repo root is on the import path

MAX_TRIES = 3
SYSTEM = (
    "Extract the payment request from the customer message. "
    "Reply with JSON only, no other text, matching this JSON schema:\n"
    + json.dumps(PaymentRequest.model_json_schema())
)


def clean(text):
    """Remove the code fences that models like to wrap around JSON."""
    text = text.strip()
    if text.startswith("```"):
        text = text.split("\n", 1)[-1].rsplit("```", 1)[0]
    return text.strip()


def extract(message):
    messages = [{"role": "user", "content": message}]
    for attempt in range(1, MAX_TRIES + 1):
        reply = chat(messages, system=SYSTEM, temperature=0)  # only Ollama receives temperature
        try:
            return PaymentRequest.model_validate_json(clean(reply))
        except ValidationError as e:
            print(f"attempt {attempt} failed with {e.error_count()} error(s)")
            messages += [  # show the model its own answer and the exact complaint
                {"role": "assistant", "content": reply},
                {"role": "user", "content": f"That JSON was invalid:\n{e}\nReply with corrected JSON only."},
            ]
    raise ValueError(f"No valid JSON after {MAX_TRIES} tries")


print(extract(MESSAGE))
