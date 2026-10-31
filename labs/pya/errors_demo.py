# pya/errors_demo.py: try, except, else and finally (pyd5)
raw_amounts = ["84.20", "abc", "", "59.99"]
total = 0.0

for raw in raw_amounts:
    try:
        amount = float(raw)
    except ValueError as e:
        print(f"skip {raw!r}: {e}")
    else:
        total += amount            # runs only when the try block raised nothing
    finally:
        print(f"checked {raw!r}")  # runs every time

print(f"total {total:.2f}")
