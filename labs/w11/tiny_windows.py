# w11/tiny_windows.py
"""Train two very small models, and ask both for one digit in a short text.

Model A has two window layers. Model B has one window layer and one global layer.
The text has 64 tokens: random letters, one digit, and a question mark at the end.
The digit stands at the start, in the middle or near the end. The model must name it.
A guess is right in about 100 of 1,000 texts, because there are ten digits.

Run: uv run python w11/tiny_windows.py      (2 to 5 minutes, no model download)
"""
import torch
import torch.nn.functional as F
from torch import nn

LENGTH, WINDOW, WIDTH, HEADS = 64, 8, 64, 2
LETTERS, ASK, VOCAB = 26, 36, 37            # tokens 0-9: digits, 10-35: letters, 36: the question mark
PLACES = {"start": 2, "middle": 32, "end": 60}


def texts(n, place=None):
    """n random texts with one digit at `place` (None: anywhere). Returns the texts and the digits."""
    x = torch.randint(10, 10 + LETTERS, (n, LENGTH))
    x[:, -1] = ASK
    digit = torch.randint(0, 10, (n,))
    at = torch.full((n,), place) if place is not None else torch.randint(0, LENGTH - 1, (n,))
    x[torch.arange(n), at] = digit
    return x, digit


def reads(window):
    """Which token may read which one? A token reads itself and the tokens before it, at most `window` in all."""
    back = torch.arange(LENGTH)[:, None] - torch.arange(LENGTH)[None, :]
    return (back >= 0) & (back < (window or LENGTH))


class Layer(nn.Module):
    def __init__(self, window):
        super().__init__()
        self.register_buffer("mask", reads(window))
        self.qkv, self.out = nn.Linear(WIDTH, 3 * WIDTH), nn.Linear(WIDTH, WIDTH)
        self.mlp = nn.Sequential(nn.Linear(WIDTH, 4 * WIDTH), nn.GELU(), nn.Linear(4 * WIDTH, WIDTH))
        self.n1, self.n2 = nn.LayerNorm(WIDTH), nn.LayerNorm(WIDTH)

    def forward(self, x):
        b = x.shape[0]
        q, k, v = (t.view(b, LENGTH, HEADS, -1).transpose(1, 2) for t in self.qkv(self.n1(x)).chunk(3, -1))
        a = F.scaled_dot_product_attention(q, k, v, attn_mask=self.mask)
        x = x + self.out(a.transpose(1, 2).reshape(b, LENGTH, WIDTH))
        return x + self.mlp(self.n2(x))


class Tiny(nn.Module):
    def __init__(self, windows):
        super().__init__()
        self.token, self.place = nn.Embedding(VOCAB, WIDTH), nn.Embedding(LENGTH, WIDTH)
        self.layers = nn.Sequential(*[Layer(w) for w in windows])
        self.head = nn.Linear(WIDTH, 10)

    def forward(self, x):
        return self.head(self.layers(self.token(x) + self.place(torch.arange(LENGTH)))[:, -1])


def train(windows, steps=1500, batch=128):
    torch.manual_seed(1)
    model = Tiny(windows)
    opt = torch.optim.Adam(model.parameters(), lr=1e-3)
    for _ in range(steps):
        x, digit = texts(batch)
        loss = F.cross_entropy(model(x), digit)
        opt.zero_grad()
        loss.backward()
        opt.step()
    return model


if __name__ == "__main__":
    torch.set_num_threads(2)
    print(f"{LENGTH} tokens, window {WINDOW}: two window layers reach {2 * (WINDOW - 1)} tokens back")
    print(f"{'right of 1,000':<36}" + "".join(f"{p:>9}" for p in PLACES))
    for name, windows in {"Only window layers": [WINDOW, WINDOW], "One window layer, one global layer": [WINDOW, None]}.items():
        model = train(windows)
        torch.manual_seed(2)
        with torch.no_grad():
            right = [int((model(x).argmax(-1) == digit).sum()) for x, digit in (texts(1000, at) for at in PLACES.values())]
        print(f"{name:<36}" + "".join(f"{r:>9,}" for r in right), flush=True)
