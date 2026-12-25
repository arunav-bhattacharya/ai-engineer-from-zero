# w07/alert_math.py
# Correct a judge's raw fail rate, then see why rare failures flood you with false alarms.
from evals.calibrate import corrected_fail_rate

TPR, TNR = 0.90, 0.95
for observed in (0.10, 0.22, 0.40):
    print(f"judge fails {observed:.0%}  ->  true fail rate about {corrected_fail_rate(observed, TPR, TNR):.0%}")

answers, real_fails = 1000, 20
caught = TPR * real_fails                        # real fails the judge flags
false_alarms = (1 - TNR) * (answers - real_fails)
print(f"\n{answers} answers, {real_fails} real fails: {caught:.0f} caught, {false_alarms:.0f} false alarms")
print(f"share of flags that are real: {caught / (caught + false_alarms):.0%}")
