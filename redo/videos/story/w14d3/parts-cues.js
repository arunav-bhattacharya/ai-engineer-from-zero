// signs on the things that the voice explains, made by .work/audit/mark.py
KIT.cues = {"2": [[6, "answer", "good", "An answer for each", 1], [5, "stop", "bad", "The machine can stop", 1], [5, "leak", "bad", "A secret key can leak", 1], [5, "grow", "bad", "The bill can grow", 1]],
 "3": [[5, "paid", "good", "paid##3", 0], [3, "lights", "bad", "The lights go out", 0]],
 "4": [[1, "one", "good", "known: no money", 1], [2, "two", "bad", "paid again", 1]],
 "7": [[5, "one", "good", "1 row", 1]],
 "8": [[5, "two", "bad", "But the payment ran two times", 1]],
 "9": [[3, "not", "good", "One payment", 1], [4, "mistake", "bad", "{attempt}", 1], [5, "two", "bad", "Two payments", 1]],
 "10": [[3, "deleted+400", "bad", "Data: gone", 1], [3, "backups+400", "bad", "Backups: gone", 1], [4, "no", "good", "Holds no secret key", 1]],
 "11": [[2, "send", "bad", "Send the money to this account.", 1], [5, "approve", "good", "All three: a person approves", 0], [1, "trick", "bad", "The page can trick", 0]],
 "12": [[2, "costs", "bad", "Each step costs more", 1], [9, "no", "bad", "Four times the cost?", 1], [11, "four", "bad", "$4.22", 1]],
 "13": [[2, "stops", "good", "stops after step 13", 1]],
 "17": [[3, "one", "good", "Same key: one payment", 1], [4, "gateway", "look", "Gateway", 0], [2, "history", "look", "History", 0]]};
