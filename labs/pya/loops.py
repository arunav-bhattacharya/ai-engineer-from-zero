# pya/loops.py: for, while, break and continue (pyd1)
amounts = [40.0, 0.0, 125.5, -10.0, 60.0]

for amount in amounts:
    if amount == 0:
        continue                   # skip this one and go to the next
    if amount < 0:
        print("negative amount, stop")
        break                      # leave the loop
    print(f"pay {amount:.2f}")

tries = 0
while tries < 3:
    tries += 1
    print(f"try {tries}")
