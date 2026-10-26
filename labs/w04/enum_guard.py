# w04/enum_guard.py
# A schema with a fixed set of labels makes an invented label fail loudly, before anyone sees it.
from typing import Literal
from pydantic import BaseModel, ValidationError


class FeeAnswer(BaseModel):
    fee_type: Literal["late_fee", "returned_payment_fee", "none"]
    source_id: Literal["late-fees", "autopay"]


for reply in ['{"fee_type": "late_fee", "source_id": "late-fees"}',
              '{"fee_type": "loyalty_waiver", "source_id": "vip-policy"}']:  # two invented values
    try:
        print("ok:     ", FeeAnswer.model_validate_json(reply))
    except ValidationError as e:
        print(f"blocked: {e.error_count()} errors. First: {e.errors()[0]['msg']}")
