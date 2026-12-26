// signs on the things that the voice explains, made by .work/audit/mark.py
KIT.cues = {"2": [[4, "still", "bad", "Not one megabyte less", 1], [5, "ninety", "bad", "8 megabytes more", 1]],
 "3": [[5, "longer", "bad", "More pages, fewer members", 1], [3, "nobody", "bad", "This place is lost", 0]],
 "4": [[2, "seven", "good", "The new book: 7 pages", 1]],
 "6": [[5, "dead", "bad", "4,000", 1], [6, "third", "bad", "36% dead", 1]],
 "7": [[5, "no", "good", "No dead row", 1], [6, "stay", "bad", "The dead rows stay", 1]],
 "8": [[3, "dead", "bad", "4,000 dead rows", 1], [6, "off", "bad", "Options: autovacuum_enabled=false", 1], [5, "empty", "look", "=last_autovacuum##2", 0]],
 "9": [[1, "on", "good", "RESET (autovacuum_enabled);", 1], [2, "stays", "bad", "-- size: 92 MB", 0], [4, "falls", "good", "-- size: 58 MB", 1], [5, "nobody", "bad", "A copy locks the table", 1], [3, "enough", "good", "Places are free again", 0]],
 "10": [[5, "not", "bad", "The last 1,500 are missing", 1], [6, "no", "good", "All 14,000 are there again", 1]],
 "11": [[6, "slow", "bad", "Many small segments: slower", 1], [6, "large", "good", "A few large: faster", 0]],
 "12": [[6, "waits", "bad", "Waits for the disk", 1], [2, "gigabytes", "bad", "Exact, but expensive", 0], [3, "misses", "bad", "Misses a few more", 0], [5, "check", "look", "Checks again on the disk", 0]],
 "13": [[3, "slowest", "bad", "The slowest one decides", 1], [5, "still", "good", "Still has shard 2", 1]],
 "16": [[3, "dead", "bad", "Dead rows", 0], [4, "back", "good", "Smaller again", 1]],
 "14": [[5, "right", "good", "Grace: 10,000 texts", 0]]};
