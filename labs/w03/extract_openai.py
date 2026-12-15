# w03/extract_openai.py: a typed object with responses.parse of the OpenAI SDK
#   uv run python w03/extract_openai.py                       # the local model: no key, no cost
#   uv run python w03/extract_openai.py cut                   # a cap of 12 output tokens, to see a cut reply
#   LLM_PROVIDER=openai uv run python w03/extract_openai.py   # the paid API: your choice
import sys

from openai import OpenAI
from pydantic import ValidationError

import llm
from w03.payment_schema import MESSAGE, PaymentRequest  # the folder of the labs is on the import path

SYSTEM = "Extract the payment request from the customer message."


def extract(message, **limits):
    """Return a PaymentRequest, or None when the reply has no parsed object (a refusal, for example)."""
    if llm.PROVIDER == "openai":
        client, model, extras = OpenAI(api_key=llm.api_key("openai")), llm.MODELS["openai"], {}
    else:  # the local server speaks the Responses API too; it ignores the key
        client = OpenAI(base_url="http://localhost:11434/v1", api_key="ollama")
        model, extras = llm.MODELS["ollama"], {"reasoning": {"effort": "none"}}  # no thinking step
    resp = client.responses.parse(
        model=model,
        instructions=SYSTEM,
        input=message,
        text_format=PaymentRequest,  # the SDK sends this class as a JSON schema
        **extras,
        **limits,
    )
    return resp.output_parsed


if __name__ == "__main__":
    limits = {"max_output_tokens": 12} if "cut" in sys.argv else {}
    try:
        req = extract(MESSAGE, **limits)
    except ValidationError as e:  # parse() validates at once, so a cut reply comes here
        raise SystemExit(f"Reply did not match the schema ({e.error_count()} error): {e.errors()[0]['msg']}")
    if req is None:
        raise SystemExit("No parsed object in the reply")
    print(req)
    print(f"intent={req.intent} amount={req.amount} date={req.pay_date}")
