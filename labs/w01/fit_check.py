# w01/fit_check.py
# Should this feature use a model at all? Answer four questions for each feature.
# Each "yes" is a reason to prefer plain code, or to keep a person in the loop.

# Config: the four questions from the lesson
QUESTIONS = [
    "Must the result be the same every time?",
    "Would one mistake cost a lot?",
    "Must you explain every decision in full?",
    "Does fast and cheap matter more than what AI adds?",
]
FEATURES = {  # feature: answers to the four questions, in order (True means yes)
    "Calculate the amount of a scheduled payment": [True, True, True, False],
    "Answer FAQ questions from the help pages": [False, False, False, False],
    "Flag a payment as fraud and block the card": [False, True, True, False],
}

for feature, answers in FEATURES.items():
    yes = [q for q, a in zip(QUESTIONS, answers) if a]
    if not yes:
        verdict = "a model may fit: build a small eval first"
    elif len(yes) == 1:
        verdict = "maybe: keep a rule or a person in the loop"
    else:
        verdict = "start with plain code"
    print(f"{feature}\n   -> {verdict}")
    for q in yes:
        print(f"      yes: {q}")
