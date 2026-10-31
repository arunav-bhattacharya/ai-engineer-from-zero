# pya/hints_demo.py: type hints are notes; Python does not check them when it runs (pyd3)
def add_fee(amount: float, fee: float = 1.5) -> float:
    return amount + fee


print(add_fee(100.0))
print(add_fee("100", "1.5"))       # wrong types, and Python runs it anyway
