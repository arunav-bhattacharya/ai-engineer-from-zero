# w08/small_code.py: how a code recognizes a deleted word, first by hand and then with a real hash.
# The numbers of the video "Forget for real". Run: uv run python w08/small_code.py      (no model, no key)
import hashlib


def small_code(word):
    """Our example: add the place of each letter in the alphabet. A is 1, B is 2."""
    return sum(ord(letter) - ord("a") + 1 for letter in word.lower())


def real_code(text):
    return hashlib.sha256(text.strip().lower().encode()).hexdigest()


def fixed(address):
    """One fixed form: only the part before the comma, in small letters."""
    return address.split(",")[0].strip().lower()


if __name__ == "__main__":
    for word in ("Mill", "Park", "Mills"):
        print(f"{word:6} {small_code(word)}")
    texts = ["12 Mill Lane, above the old bakery", "12 Mill Lane", "Mill Lane 12"]
    print("\nreal codes, 64 characters each, the first 8 of them:")
    for t in texts:
        print(f"{t:35} {real_code(t)[:8]}   in the fixed form: {fixed(t):13} {real_code(fixed(t))[:8]}")
