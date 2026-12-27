// signs on the things that the voice explains, made by .work/audit/mark.py
KIT.cues = {"2": [[1, "broken", "bad", "2 of 4 pieces", 1], [5, "wait", "bad", "The editor waits", 1]],
 "3": [[4, "go", "good", "The editor can go", 1]],
 "4": [[3, "back", "good", "The ticket goes back", 1]],
 "5": [[2, "both#2", "bad", "both start it", 1], [3, "more", "bad", "read, then mark", 1], [4, "locks", "good", "FOR UPDATE SKIP LOCKED", 0], [5, "one", "good", "SKIP LOCKED 200 jobs", 1]],
 "6": [[4, "early", "bad", "It stops too early", 1], [5, "no", "good", "No job gets lost", 1], [1, "stops", "bad", "Worker 1", 0]],
 "7": [[4, "six", "bad", "=6 pieces", 1], [5, "no", "bad", "=No error", 1], [5, "falls", "bad", "Useful piece", 1], [2, "yet", "bad", "no delete yet", 0]],
 "8": [[4, "three", "good", "3 pieces stay 3", 1], [5, "nothing", "good", "An old one writes nothing", 1]],
 "9": [[1, "broken", "bad", "cafe.md: try 1 failed", 1], [2, "stays", "bad", "This one stays", 0], [5, "person", "good", "A person looks at it", 1]],
 "10": [[5, "stay", "good", "If they differ, both", 1], [1, "worse", "bad", "The first three places", 0], [3, "link", "good", "B and C: only a link", 0]],
 "11": [[3, "six", "bad", "assert chunks(conn) == 6", 1], [3, "three", "good", "assert chunks(conn) == 3", 1], [5, "slow", "bad", "It grows?", 1]],
 "12": [[5, "goes", "good", "Write it away, then go on", 0]]};
