// signs on the things that the voice explains, made by .work/audit/mark.py
KIT.cues = {"2": [[3, "minus", "bad", "\"amount\": \"-12.00\"", 1], [4, "finance", "bad", "$12 too low", 1]],
 "7": [[4, "above", "good", "Above zero", 1], [5, "float", "good", "Money: Decimal", 1]],
 "8": [[2, "bad", "bad", "skipped row 9", 1], [2, "three", "bad", "skipped row 10", 1], [4, "right", "good", "settled total: $1,777.45", 1], [5, "hide", "good", "It does not hide", 0]],
 "9": [[2, "needs", "bad", "client = httpx.Client()", 1], [3, "parameter", "good", "def post_summary(client,", 1], [6, "tests", "good", "4 passed", 1]],
 "10": [[2, "busy", "bad", "503: busy", 1], [3, "wrong", "bad", "400: wrong", 1], [4, "gives", "bad", "post failed", 0]],
 "11": [[3, "problem", "bad", "skipped row 9", 1], [4, "error", "bad", "Expecting value", 0]],
 "12": [[5, "same#2", "good", "Same file, same key", 1]],
 "13": [[4, "nothing", "good", "Nothing new is saved", 1], [5, "right", "good", "One report, the right", 1]]};
