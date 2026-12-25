# w01/toy_writer.py
# A pretend model that writes one token at a time, the way an LLM does.
# Its "knowledge" is a tiny table of made-up chances. A real model reads ALL
# the text so far and scores about 100,000 possible tokens on every pass.
import random

# Config
START = ["Your", " bill"]
TEMPERATURE = 1.0   # 0 = always take the top token; higher = more random
MAX_TOKENS = 8      # stop here even if the sentence is not finished
RUNS = 5
END = "<end>"
NEXT = {  # last token -> {next token: chance}
    " bill": {" is": 0.8, " was": 0.2},
    " is": {" due": 0.7, " paid": 0.2, " late": 0.1},
    " was": {" paid": 0.7, " declined": 0.3},
    " due": {" on": 0.5, " tomorrow": 0.3, " soon": 0.2},
    " on": {" Friday": 0.6, " the": 0.4},
    " the": {" 15th": 1.0},
    " Friday": {".": 1.0}, " 15th": {".": 1.0}, " tomorrow": {".": 1.0}, " soon": {".": 1.0},
    " paid": {".": 1.0}, " late": {".": 1.0}, " declined": {".": 1.0},
    ".": {END: 1.0},
}


def pick(chances):
    if TEMPERATURE == 0:
        return max(chances, key=chances.get)  # always the top token
    # Raise each chance to the power 1/T. T below 1 widens the gaps, above 1 shrinks them.
    weights = [p ** (1 / TEMPERATURE) for p in chances.values()]
    return random.choices(list(chances), weights=weights)[0]


for run in range(1, RUNS + 1):
    tokens = list(START)
    reason = "MAX_TOKENS"  # unless the end token comes first
    while len(tokens) - len(START) < MAX_TOKENS:
        nxt = pick(NEXT.get(tokens[-1], {END: 1.0}))  # unknown token: just stop
        if nxt == END:
            reason = "end token"
            break
        tokens.append(nxt)
    print(f"run {run}: {''.join(tokens)!r:34} stopped by {reason}")
