# w03/payment_schema.py: one shape, shared by every provider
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
        return v.lower() if isinstance(v, str) else v  # enum casing can drift, so normalize it


MESSAGE = "Hi, please pay 120.50 toward my card statement on 2026-11-20. Thanks!"

if __name__ == "__main__":
    import json
    print(json.dumps(PaymentRequest.model_json_schema(), indent=2))
