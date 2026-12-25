# w01/pass_math.py
# pass@k and pass^k for a few per-trial pass rates, assuming the trials are independent.
RATES = [0.75, 0.9, 0.99]  # chance that one trial passes
KS = [1, 3, 5, 10]  # trials per case

print("rate   k   pass@k   pass^k")
for p in RATES:
    for k in KS:
        at_least_one = 1 - (1 - p) ** k
        all_of_them = p**k
        print(f"{p:.2f}  {k:>2}   {at_least_one:6.1%}   {all_of_them:6.1%}")
