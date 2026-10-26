# w03/extract_openai.py: typed JSON from OpenAI with responses.parse
from openai import OpenAI
from pydantic import ValidationError
from w03.payment_schema import MESSAGE, PaymentRequest  # the repo root is on the import path

MODEL = "gpt-6-luna"
client = OpenAI()

try:
    resp = client.responses.parse(
        model=MODEL,
        instructions="Extract the payment request from the customer message.",
        input=MESSAGE,
        text_format=PaymentRequest,  # sent as a strict JSON schema
    )
except ValidationError as e:  # parse() validates at once here too
    raise SystemExit(f"Reply did not match the schema ({e.error_count()} errors)")

req = resp.output_parsed  # a PaymentRequest, or None on a refusal or an empty reply
if req is None:
    raise SystemExit(f"No parsed output, status={resp.status}")
print(req)
print(f"intent={req.intent} amount={req.amount} date={req.pay_date}")
