# pya/narrow_demo.py: str | None means "a string, or nothing" (pyd3)
def biller_label(biller: str | None) -> str:
    return biller.upper()          # a type checker warns: None has no .upper()


print(biller_label("Power Co"))
print(biller_label(None))
