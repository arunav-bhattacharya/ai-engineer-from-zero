# w03/payment_schema.py: one shape for each provider
#   uv run python w03/payment_schema.py    # prints the JSON schema; no model call
from typing import Literal
from pydantic import BaseModel, Field, field_validator


class PaymentRequest(BaseModel):
    intent: Literal["pay_bill", "check_status", "dispute", "other"]
    amount: float | None = Field(description="Amount in dollars, or null if not stated")
    pay_date: str | None = Field(description="Date as YYYY-MM-DD, or null if not stated")
    summary: str = Field(description="One short sentence describing the request")

    @field_validator("intent", mode="before")
    @classmethod
    def lower_intent(cls, v):
        return v.lower() if isinstance(v, str) else v  # a reply can have Pay_Bill for pay_bill, so make it lower case


MESSAGE = "Hi, please pay 120.50 toward my card statement on 2026-11-20. Thanks!"

if __name__ == "__main__":
    import json
    print(json.dumps(PaymentRequest.model_json_schema(), indent=2))
