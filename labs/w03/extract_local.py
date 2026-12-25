# w03/extract_local.py: validate and retry, with chat() only, so it runs on each provider of llm.py
#   uv run python w03/extract_local.py         # the schema is in the system prompt
#   uv run python w03/extract_local.py bare    # no schema in the system prompt, to see the retries
# The local model: no key, no cost.
import json
import sys

from pydantic import ValidationError

from llm import chat
from w03.payment_schema import MESSAGE, PaymentRequest  # the folder of the labs is on the import path

MAX_TRIES = 3
BARE = "Extract the payment request from the customer message. Reply with JSON only."
SYSTEM = BARE + " The JSON must match this JSON schema:\n" + json.dumps(PaymentRequest.model_json_schema())


def clean(text):
    """Remove the code fence that a model can put around JSON."""
    text = text.strip()
    if text.startswith("```"):
        text = text.split("\n", 1)[-1].rsplit("```", 1)[0]
    return text.strip()


def extract(message, system=SYSTEM):
    messages = [{"role": "user", "content": message}]
    for attempt in range(1, MAX_TRIES + 1):
        reply = chat(messages, system=system, temperature=0)  # only Ollama gets the temperature
        try:
            req = PaymentRequest.model_validate_json(clean(reply))
            print(f"attempt {attempt}: valid")
            return req
        except ValidationError as e:
            print(f"attempt {attempt}: {e.error_count()} error(s), such as: {e.errors()[0]['msg']} ({e.errors()[0]['loc']})")
            messages += [  # show the model its reply and the exact errors
                {"role": "assistant", "content": reply},
                {"role": "user", "content": f"That JSON was invalid:\n{e}\nReply with corrected JSON only."},
            ]
    raise ValueError(f"No valid JSON after {MAX_TRIES} tries")


if __name__ == "__main__":
    print(extract(MESSAGE, system=BARE if "bare" in sys.argv else SYSTEM))
