# w04/classifier/noise.py
# How big a gap can be luck? A rough 95 percent range for an accuracy measured on n tickets.
import math

ACCURACY = 0.80  # example: the classifier gets 80 percent right
for n in (20, 100, 400):
    margin = 1.96 * math.sqrt(ACCURACY * (1 - ACCURACY) / n)  # normal approximation
    print(f"{n:3} tickets: one ticket = {100 / n:4.1f} points, 80% really means about "
          f"{ACCURACY - margin:.0%} to {min(1, ACCURACY + margin):.0%}")
