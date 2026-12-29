# w11/window_memory.py
"""What a window saves, how a fact walks back through the layers, and what a lost first token does.
Run: uv run python w11/window_memory.py
"""
from math import exp

KB_PER_TOKEN = 4                       # Gemma 3 4B: 2 lists x 4 heads x 256 numbers x 2 bytes, in one layer
WINDOW, GLOBAL_LAYERS, WINDOW_LAYERS = 1_024, 5, 29


def layer_mb(tokens):
    return tokens * KB_PER_TOKEN // 1024


def model_mb(tokens, global_layers=GLOBAL_LAYERS, window_layers=WINDOW_LAYERS):
    return global_layers * layer_mb(tokens) + window_layers * layer_mb(min(tokens, WINDOW))


def reach(window, layers):
    """How many tokens back a stack of window layers can reach. Each token also reads itself."""
    return (window - 1) * layers


def arrives(window, layers):
    """Our example: each token takes the same share of all the tokens in its window."""
    return (1 / window) ** layers


def shares(scores):
    powers = [exp(s) for s in scores]
    return [p / sum(powers) for p in powers]


if __name__ == "__main__":
    text = 131_072
    print(f"one layer: global {layer_mb(text)} MB, window {layer_mb(WINDOW)} MB")
    print(f"5 global {5 * layer_mb(text):,} MB + 29 window {29 * layer_mb(WINDOW)} MB = {model_mb(text):,} MB")
    print(f"6 global, 28 window: {model_mb(text, 6, 28):,} MB; all 34 global: {model_mb(text, 34, 0):,} MB")
    for layers in (1, 2, 3, 5):
        print(f"window 4, {layers} layers: {reach(4, layers)} tokens back, {arrives(4, layers):.1%} arrives")
    print("with the first token:", [f"{s:.0%}" for s in shares([3, 0, 0, 0, 0])])
    print("without it:          ", [f"{s:.0%}" for s in shares([0, 0, 0, 0])])
