// signs on the things that the voice explains, made by .work/audit/mark.py
KIT.cues = {"3": [[3, "wipers", "bad", "wipers", 0]],
 "4": [[2, "lamp", "good", "A lamp comes on", 0], [3, "fault", "bad", "You find a fault on the road", 1]],
 "5": [[4, "wait", "bad", "A wrong line can wait", 1], [4, "tests", "good", "they run before a customer", 1]],
 "6": [[5, "wrong", "bad", "A wrong space is a bug", 1]],
 "9": [[4, "rate", "bad", "The third place is the rate", 1], [5, "right", "good", "Right: $6", 1], [5, "twenty", "bad", "The customer gets $25", 1]],
 "10": [[4, "alone", "bad", ">>> late_fee(400.0, 3, 25.0)", 1], [4, "before", "good", "Before a customer pays", 1], [5, "name", "good", ">>> late_fee(400.0, 3, cap=25.0)", 1]],
 "11": [[4, "error", "bad", "0.30000000000000004", 1], [5, "text", "good", "Decimal('0.30')", 1]],
 "12": [[5, "zero", "look", "0, 0.0", 0], [6, "twenty", "bad", "25", 1]],
 "13": [[1, "line", "bad", "- charge = fee or 25", 0], [2, "only", "good", "+ charge = 25 if", 1]],
 "14": [[1, "wrong", "bad", "for i in range(1, 3)", 0], [3, "two", "bad", "The last number is left out", 0], [5, "four", "good", "for i in range(1, 4):", 0]]};
