# w13/layer_steps.py
"""Why a delete in a later step does not remove a file from an image. A small model of the layers, with no Docker.
Run from the repo root: uv run python w13/layer_steps.py
"""
GONE = object()                                   # the note of a later layer: do not show this file


def build(steps):
    """Each step is saved as its own layer. No step changes a layer that is already there."""
    return [{name: GONE if text is None else text} for name, text in steps]


def the_app_sees(image):
    """The running program looks from the top layer down. The first entry of a file counts."""
    files = {}
    for layer in image:
        files.update(layer)
    return {name: text for name, text in files.items() if text is not GONE}


def a_stranger_finds(image, name):
    """A stranger opens each layer alone."""
    return [(number, layer[name]) for number, layer in enumerate(image, 1) if layer.get(name, GONE) is not GONE]


STEPS = [("python", "3.13"), ("key.txt", "sk-EXAMPLE"), ("key.txt", None)]     # start, copy the key, delete it

if __name__ == "__main__":
    image = build(STEPS)
    print("the app sees:", the_app_sees(image))
    print("a stranger finds (layer, text):", a_stranger_finds(image, "key.txt"))
