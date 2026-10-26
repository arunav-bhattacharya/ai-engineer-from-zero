# w04/classifier/check_data.py
# Look at the data before you run 60 calls: sizes, label mix, and no test ticket in the example pool.
from collections import Counter
from w04.classifier.tickets import TICKETS, EXAMPLE_POOL

print("test tickets:", len(TICKETS), "| pool examples:", len(EXAMPLE_POOL))
print("test categories:", dict(Counter(row[2] for row in TICKETS)))
print("test priorities:", dict(Counter(row[3] for row in TICKETS)))
leaks = {row[1] for row in TICKETS} & {row[0] for row in EXAMPLE_POOL}
print("test tickets that are also examples:", leaks or "none")
