# pya/bill.py: the same bills as dataclass objects (pyd2)
import json
from dataclasses import asdict, dataclass, replace
from pathlib import Path


@dataclass(frozen=True)            # frozen: like a Kotlin data class with only val fields
class Bill:
    id: str
    biller: str
    amount: float
    due: str
    status: str = "due"            # a default value, as in Kotlin


def load_bills(path):
    rows = json.loads(Path(path).read_text())
    return [Bill(**row) for row in rows]       # ** spreads a dict into keyword arguments


bills = load_bills(Path(__file__).parent / "data" / "bills.json")
first = bills[0]
print(first)

paid = replace(first, status="paid")           # like Kotlin's copy(status = "paid")
print(paid == first, paid.status, first.status)
print(json.dumps(asdict(paid)))
