# pya/basics.py: the Python you read every day, in one small file (pyd1)
MAX_TRIES = 3                      # a constant by habit (UPPER_CASE); nothing stops a change

name = "Asha"                      # no val or var, and no type: the name points at a value
balance = 1234.5
due_in_days = 3
autopay = False
last_payment = None                # None is Python's null


def due_message(name, amount, days_left=7):
    """Return a reminder line. days_left has a default value."""
    if days_left < 0:
        when = f"{-days_left} days late"
    elif days_left == 0:
        when = "due today"
    else:
        when = f"due in {days_left} days"
    return f"{name}, your bill of ${amount:,.2f} is {when}."


print(due_message(name, balance, due_in_days))
print(due_message(name, balance, days_left=-2))

if not autopay:                    # not, and, or are words, not symbols
    print("Autopay is off")

if last_payment is None:           # compare with None using `is`
    print("No payment yet")

for attempt in range(1, MAX_TRIES + 1):    # 1, 2, 3: the stop value is left out
    print(f"attempt {attempt} of {MAX_TRIES}")

countdown = 3
while countdown:                   # 0 counts as false, so the loop stops at 0
    print(countdown)
    countdown -= 1                 # Python has no ++ or --
