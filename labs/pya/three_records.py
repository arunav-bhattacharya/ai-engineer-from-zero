# pya/three_records.py: one bad record, three ways to describe it (pyd3)
from dataclasses import dataclass
from typing import TypedDict

from pydantic import BaseModel, ValidationError

row = {"id": "B-107", "amount": "oops"}        # amount should be a number


class BillDict(TypedDict):        # hints for a plain dict
    id: str
    amount: float


@dataclass
class BillData:                   # a real class, with no checks
    id: str
    amount: float


class BillModel(BaseModel):       # a real class that checks and converts
    id: str
    amount: float


typed: BillDict = row             # at run time this is just the same dict
print("TypedDict:", typed)
print("dataclass:", BillData(**row))
try:
    print("Pydantic:", BillModel(**row))
except ValidationError as e:
    print("Pydantic refused:", e.errors()[0]["msg"])
