// signs on the things that the voice explains, made by .work/audit/mark.py
KIT.cues = {"2": [[4, "not", "bad", "Who is the user?", 0], [5, "not", "bad", "Which tools can the bot call?", 0]],
 "3": [[3, "lie", "bad", "A visitor lies, and gets in", 0]],
 "5": [[6, "passes", "bad", "The guard misses it", 1], [6, "blocked", "bad", "A false alarm", 1], [1, "other", "bad", "=from other messages", 0]],
 "6": [[4, "stops", "good", "The rules pass it, the model stops it", 1], [6, "block", "bad", "Both guards block it", 1]],
 "7": [[2, "block", "bad", "six rules, then the model", 1], [3, "nothing", "bad", "They catch nothing new", 0], [5, "never", "good", "It never gets the number", 0], [6, "keeps", "good", "exact rules, then the model", 0]],
 "8": [[3, "passes", "good", "It passes now", 0], [4, "attack", "bad", "This attack passes too", 1], [7, "stop", "good", "The tool stops it", 0], [1, "blocks", "bad", "First question: blocked", 0]],
 "9": [[2, "reply", "look", "Reply ALLOW", 0], [3, "passes", "bad", "4b ALLOW passes", 1], [6, "no", "good", "4b GUARD DOWN blocked", 1], [1, "talk", "bad", "The attack talks to it", 0]],
 "10": [[3, "nobody", "bad", "Nobody checks it", 1], [5, "guard", "good", "Send these texts to the guard", 0]],
 "11": [[4, "seventeen", "bad", "17 times", 1], [6, "nothing", "good", "0 times", 1], [5, "stay", "bad", "The old bytes stay", 0]],
 "13": [[7, "no", "good", "No model company gets the text", 0]],
 "14": [[6, "cut", "bad", "last entry deleted", 0], [7, "second", "good", "In a second place", 0]],
 "4": [[1, "blind", "bad", "=blind for the rest", 0], [2, "lie", "bad", "=can believe a lie", 0]]};
