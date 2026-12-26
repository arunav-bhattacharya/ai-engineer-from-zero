// signs on the things that the voice explains, made by .work/audit/mark.py
KIT.cues = {"3": [[4, "card", "bad", "The card of Olivia: not read", 1], [4, "rules", "look", "One: the rules", 0]],
 "4": [[4, "full", "good", "The full answer", 1]],
 "5": [[6, "after", "good", "At most 6 model calls", 1], [6, "circles", "bad", "It can go in circles", 1]],
 "6": [[6, "never", "good", "No tool can pay here", 1]],
 "7": [[5, "no", "good", "Warning, no text", 1], [6, "passes", "bad", "It passes", 1]],
 "8": [[3, "never", "bad", "docs_search_policies: did not run", 1], [4, "no", "bad", "“The docs have no such rule.”", 0], [4, "never", "bad", "This search never ran", 0], [5, "no", "bad", "0 of 5", 1]],
 "9": [[3, "nothing", "bad", "No text number", 0], [5, "passes", "bad", "A payment: it passes", 0], [7, "missing", "bad", "Nobody looks for the missing rule", 1], [6, "source", "bad", "No source: not used", 0]],
 "10": [[4, "not", "bad", "I don’t know based on the", 0], [5, "no", "bad", "Check three: NO", 1], [2, "must", "good", "\"Search the policy", 0]],
 "11": [[5, "throws", "bad", "And refuses a good reply", 0], [6, "four", "good", "4 of 5", 1], [3, "enough", "good", "Is the text enough? Yes", 0]],
 "12": [[3, "eighteen", "good", "18", 1], [7, "four", "bad", "4 times as many calls", 1], [7, "wrong", "bad", "=13", 0]],
 "13": [[1, "not", "good", "The pipeline stays", 0], [3, "cheaper", "good", "1 call, 18 of 21 tests", 0], [5, "five", "good", "All 5 replies have the rule", 0]],
 "15": [[6, "enough", "look", "Is one search enough?", 0]]};
