# w03/extract_claude.py: typed JSON from Claude with messages.parse
import anthropic
from pydantic import ValidationError
from w03.payment_schema import MESSAGE, PaymentRequest  # the repo root is on the import path

MODEL = "claude-haiku-5-5"
client = anthropic.Anthropic()

try:
    resp = client.messages.parse(
        model=MODEL,
        max_tokens=1024,  # room for hidden thinking plus the whole JSON object
        system="Extract the payment request from the customer message.",
        messages=[{"role": "user", "content": MESSAGE}],
        output_format=PaymentRequest,  # the SDK turns this class into a JSON schema
    )
except ValidationError as e:
    # parse() validates at once, so cut-off JSON or a plain-text refusal lands here
    raise SystemExit(f"Reply did not match the schema ({e.error_count()} errors)")

if resp.stop_reason != "end_turn" or resp.parsed_output is None:
    raise SystemExit(f"No usable output: stop_reason={resp.stop_reason}, request_id={resp._request_id}")

req = resp.parsed_output  # a real PaymentRequest object, already validated
print(req)
print(f"intent={req.intent} amount={req.amount} date={req.pay_date}")
