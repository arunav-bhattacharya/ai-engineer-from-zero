// signs on the things that the voice explains, made by .work/audit/mark.py
KIT.cues = {"2": [[2, "stops", "bad", "The chat stops in", 1], [5, "failed", "bad", "Which request failed?", 1]],
 "4": [[2, "know", "bad", "A pause?", 0], [5, "missing", "bad", "Something is missing", 1]],
 "5": [[4, "stops", "bad", "No end", 1], [5, "error", "good", "Error event", 1]],
 "7": [[3, "not", "bad", "422", 0], [5, "nothing", "good", "does not run", 1]],
 "9": [[2, "costs", "bad", "Words that nobody reads", 0], [3, "close", "good", "Close it", 1], [4, "twenty", "bad", "19.7 s, 861 events", 1], [5, "half", "good", "0.47 s", 1]],
 "10": [[4, "breaks", "bad", "Connection lost", 1], [5, "late", "bad", "Too late", 1], [1, "hundred", "bad", "But the log says 200", 0]],
 "11": [[5, "retry", "good", "“The answer stopped early", 1]],
 "12": [[6, "same", "good", "Found", 1]],
 "14": [[4, "fifteen", "bad", "5 × 3 = 15 calls", 1], [6, "five", "good", "One retries: 5 calls", 1], [7, "fails", "bad", "It fails each time", 1], [1, "busy", "bad", "Busy model", 0]],
 "15": [[4, "not", "bad", "Does not run on a stream", 1], [5, "last", "good", "It has the error", 1]]};
