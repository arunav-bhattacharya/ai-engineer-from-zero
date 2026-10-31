# pya/truthy.py: which values count as false in an if? (pyd1)
values = [0, 0.0, 42, "", "0", [], [0], {}, None, False]

for v in values:
    print(f"{v!r:>6} -> {bool(v)}")
