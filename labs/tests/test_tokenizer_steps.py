# tests/test_tokenizer_steps.py: the numbers of w02/tokenizer_steps.py (no model, no key)
from w02.tokenizer_steps import TEXT, count_pairs, count_tokens, cut, learn, letters

START = {word: letters(word) for word in TEXT}


def test_words_and_letters():
    assert sum(TEXT.values()) == 9
    assert "latest" not in TEXT
    assert count_tokens(START) == 35


def test_the_pairs_of_the_first_round():
    pairs = {(a + b).decode(): n for (a, b), n in count_pairs(START).items()}
    assert pairs == {"la": 6, "at": 6, "te": 6, "er": 2, "fe": 3, "ee": 3}


def test_each_join_saves_as_many_tokens_as_its_pair_comes():
    assert [count_tokens(learn(n)[1]) for n in range(6)] == [35, 29, 23, 17, 14, 11]
    assert [(a + b).decode() for a, b in learn()[0]] == ["la", "lat", "late", "fe", "fee"]


def test_new_words():
    joins, _ = learn()
    assert cut("later", joins) == [b"late", b"r"]
    assert cut("latest", joins) == [b"late", b"s", b"t"]
    assert cut("fees", joins) == [b"fee", b"s"]
    assert cut("latefees", joins) == [b"late", b"fee", b"s"]
    assert len(cut("बिल", joins)) == 9
