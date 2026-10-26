# w08/filter_test.py: which notes does the SENSITIVE filter in memory.py refuse? No model is called.
from memory import SENSITIVE

NOTES = ["Prefers to pay on the 1st", "Card 4111-1111-1111-1111", "My PIN is 4321", "cvv 123",
         "Routing number 021000021", "Account ending 6789", "Call me on 555 0100 2233 4455",
         "Balance is $84.20 today"]
for note in NOTES:
    print("refuse" if SENSITIVE.search(note) else "save  ", note)
