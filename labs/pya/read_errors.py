# pya/read_errors.py: read a ValidationError field by field (pyd3)
from pydantic import ValidationError

from pya.models import Payment

bad = '{"payment_id": "1001", "biller": "", "amount": -5, "status": "done"}'

try:
    Payment.model_validate_json(bad)
except ValidationError as e:
    print(e.error_count(), "errors")
    for err in e.errors():
        print(" ", err["loc"], err["type"], "|", err["msg"])
