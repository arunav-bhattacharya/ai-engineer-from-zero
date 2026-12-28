# w02/tokenizer_steps.py
# A tokenizer, built from the simplest try. The text is very small, so you can count each step in your head.
TEXT = {"late": 4, "later": 2, "fee": 3}   # each word, and how many times it comes
JOINS = 5


def letters(word):
    """The smallest pieces: the bytes of a word. An English letter is one byte, a Hindi sign is three."""
    return [bytes([b]) for b in word.encode("utf-8")]


def count_tokens(cuts):
    return sum(len(pieces) * TEXT[word] for word, pieces in cuts.items())


def count_pairs(cuts):
    """Count the neighbors inside each word, one time for each time that the word comes."""
    pairs = {}
    for word, pieces in cuts.items():
        for pair in zip(pieces, pieces[1:]):
            pairs[pair] = pairs.get(pair, 0) + TEXT[word]
    return pairs


def join(pieces, pair):
    """Two neighbors become one piece, at each place where this pair stands."""
    out = []
    for piece in pieces:
        if out and (out[-1], piece) == pair:
            out[-1] += piece
        else:
            out.append(piece)
    return out


def learn(rounds=JOINS, show=False):
    """In each round, join the pair that comes most often. With equal counts, the first pair wins."""
    cuts, joins = {word: letters(word) for word in TEXT}, []
    for n in range(1, rounds + 1):
        pairs = count_pairs(cuts)
        best = max(pairs, key=pairs.get)
        cuts = {word: join(pieces, best) for word, pieces in cuts.items()}
        joins.append(best)
        if show:
            print(f"  round {n}: " + ", ".join(f"{a.decode()}+{b.decode()} {c}" for (a, b), c in pairs.items()))
            print(f"           join {best[0].decode()}+{best[1].decode()}, saves {pairs[best]}, {count_tokens(cuts)} tokens are left")
    return joins, cuts


def cut(word, joins):
    """Cut a word with the joins that were learned, in the same order."""
    pieces = letters(word)
    for pair in joins:
        pieces = join(pieces, pair)
    return pieces


if __name__ == "__main__":
    print("First try, a number for each word:", {word: n for n, word in enumerate(TEXT, 1)})
    print("  tokens:", sum(TEXT.values()), "| latest is in the list:", "latest" in TEXT)
    print("Second try, a number for each letter:")
    print("  tokens:", " + ".join(str(len(w) * c) for w, c in TEXT.items()), "=", count_tokens({w: letters(w) for w in TEXT}))
    print("Third try, join the pair that comes most often:")
    joins, cuts = learn(show=True)
    for word in [*TEXT, "latest", "fees", "latefees", "बिल"]:
        pieces = cut(word, joins)
        print(f"  {word}: {len(pieces)} tokens", [p.decode("utf-8", "backslashreplace") for p in pieces])
