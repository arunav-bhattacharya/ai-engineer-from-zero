# w11/fit_steps.py
"""How many customers fit on one card? The notes (KV cache) of Gemma 3 4B by hand.
Run: uv run python w11/fit_steps.py
"""
HEADS, NUMBERS, BYTES = 4, 256, 2
WINDOW, GLOBAL_LAYERS, WINDOW_LAYERS = 1_024, 5, 29
CARD_GB, WEIGHTS_GB = 24, 8.6              # 4.3 billion weights with 16 bits
MB = 1024 * 1024


def bytes_per_token_and_layer():
    return 2 * HEADS * NUMBERS * BYTES     # 2: the key and the value


def layer_mb(tokens):
    return tokens * bytes_per_token_and_layer() // MB


def customer_mb(tokens, windows=True):
    if windows:
        return GLOBAL_LAYERS * layer_mb(tokens) + WINDOW_LAYERS * layer_mb(min(tokens, WINDOW))
    return (GLOBAL_LAYERS + WINDOW_LAYERS) * layer_mb(tokens)


def free_mb():
    return (CARD_GB - WEIGHTS_GB) * 1e9 / MB


def customers(tokens, windows=True):
    return int(free_mb() // customer_mb(tokens, windows))


if __name__ == "__main__":
    print(f"one token, one layer: {bytes_per_token_and_layer():,} bytes; free on the card: {free_mb():,.0f} MB")
    for tokens in (32_768, 16_384):
        print(f"{tokens:,} tokens: {layer_mb(tokens)} MB for a layer with the full text, {layer_mb(WINDOW)} MB for a window")
        for windows in (False, True):
            name = "5 full, 29 window" if windows else "all layers full"
            print(f"  {name:18} {customer_mb(tokens, windows):5,} MB for one customer, {customers(tokens, windows):2} customers")
