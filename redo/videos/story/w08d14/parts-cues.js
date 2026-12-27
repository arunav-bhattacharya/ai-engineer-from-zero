// signs on the things that the voice explains, made by .work/audit/mark.py
KIT.cues = {"2": [[1, "finds", "bad", "agent: it failed, so pay", 1], [5, "nobody", "bad", "Nobody wrote it down", 0]],
 "3": [[1, "wrong", "bad", "A wrong cake", 0], [4, "wrong", "bad", "2 layers, not 3", 0]],
 "5": [[6, "cannot", "good", "The model cannot change what", 0]],
 "6": [[2, "passed", "good", "All checks passed", 0], [3, "missing", "bad", "No tool knows PAY-0099", 0], [4, "fails", "bad", "It still fails a check", 0], [5, "never", "good", "A rejected answer never goes", 0]],
 "7": [[5, "wrong", "bad", "But it can still write a wrong one", 0], [6, "cannot", "good", "The model cannot call it", 0]],
 "8": [[2, "only", "bad", "attempt 1: each_input", 1], [5, "pass", "good", "attempt 2: all checks pass", 1]],
 "9": [[1, "again", "bad", "The loop repairs the same fault", 0], [3, "not", "bad", "Names not in the prompt", 0], [4, "wrong", "bad", "Wrong sources: 10 of 10", 1], [5, "zero", "good", "Wrong sources: 0 of 10", 1], [6, "repair", "good", "Repair the prompt", 0]],
 "10": [[5, "fault", "bad", "One more place for a fault", 0]],
 "12": [[1, "wrong", "bad", "The answer:", 1], [3, "stopped", "bad", "Only because of their format", 0], [4, "passed", "bad", "These twelve go to the customer", 1], [6, "fault", "bad", "to City Power”", 1]],
 "13": [[3, "three", "good", "3 of 12 stopped", 1], [5, "fifteen", "good", "15 to 19 of 20", 0], [6, "passed", "bad", "Some still passed", 1], [7, "price", "bad", "Each check has a price", 0]],
 "16": [[1, "not", "good", "Stopped by the check", 0]]};
