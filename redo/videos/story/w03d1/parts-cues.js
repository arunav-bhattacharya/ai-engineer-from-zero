// signs on the things that the voice explains, made by .work/audit/mark.py
KIT.cues = {"2": [[3, "empty", "bad", "No reminder", 1], [4, "nothing", "bad", "No trace", 0]],
 "4": [[3, "whole", "bad", "The notes used all of it", 0], [4, "empty", "bad", "Empty", 1]],
 "5": [[4, "empty", "bad", "Empty answer", 1], [3, "all", "bad", "Thinking: the notes", 0], [5, "not", "bad", "Max did not read it", 1]],
 "8": [[4, "helper", "good", "All differences are here", 0]],
 "10": [[4, "end#2", "good", "The end of the answer", 1]],
 "11": [[2, "not", "bad", "block types: ['thinking']", 0], [3, "stopped", "bad", "stop_reason: max_tokens", 1], [6, "nothing", "bad", "Nobody looked at the stop reason", 1]],
 "12": [[2, "all", "bad", "No answer", 1], [4, "there", "good", "Don't forget to pay the $58.00", 0], [7, "hide", "good", "raise RuntimeError", 1]],
 "13": [[4, "fails", "bad", "resp.content[0].text", 1], [5, "text", "good", "text = \"\"", 1], [3, "no", "bad", "No text field", 0]],
 "14": [[4, "not", "bad", "temperature=0.7", 1], [6, "tone", "good", "The tone is in the message", 1]],
 "18": [[3, "cap", "bad", "The thinking used the cap", 1]],
 "15": [[5, "stays", "bad", "A deleted line stays", 0]]};
