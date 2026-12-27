// signs on the things that the voice explains, made by .work/audit/mark.py
KIT.cues = {"2": [[4, "same", "bad", "user_id = \"u-100\"", 1], [5, "yes", "bad", "Always yes", 1]],
 "3": [[3, "nobody", "bad", "Nobody knows", 1]],
 "4": [[4, "not", "good", "Bob: lab yes", 0]],
 "5": [[5, "thief", "bad", "a thief can copy it", 1]],
 "7": [[4, "pays", "bad", "And it pays", 1], [5, "not", "good", "With a check: bad signature", 1], [2, "anybody", "bad", "Anybody can write text", 0]],
 "8": [[5, "stops", "good", "One check fails: stop", 1], [6, "refused", "good", "7 passed", 1]],
 "9": [[4, "alice", "bad", "-d '{\"user_id\": \"u-100\"}'", 1], [5, "pays", "bad", "It pays with the money", 1], [6, "token", "good", "bob-91c2 is u-101", 1]],
 "10": [[4, "stopped", "good", "Bob: “not your request”", 0], [6, "refused", "good", "An action without a rule", 0], [5, "same", "good", "The same for a request", 0]],
 "11": [[2, "stranger", "bad", "20 min: a click", 0]],
 "12": [[2, "fail", "bad", "3 of 10 cases hold", 1], [3, "without", "bad", "The owner did not say yes", 1], [4, "hold", "good", "10 of 10 cases hold", 1]],
 "13": [[4, "nothing", "good", "It pays nothing", 0], [5, "never", "good", "User and reason, no token", 0]],
 "14": [[2, "disappear", "bad", "Files can disappear", 0], [3, "changes", "bad", "The service changes its keys", 0], [4, "two", "bad", "Two copies at one moment", 0]],
 "17": [[6, "missing", "bad", "Then a rule is missing", 0]]};
