# w11/transcribe.py
# Speech to text on your Mac with Whisper in MLX (open weights, MIT license), then mask card numbers.
# One-time setup: brew install ffmpeg && uv add mlx-whisper
#   uv run python w11/transcribe.py w11/call.aiff
#   STT=openai uv run python w11/transcribe.py w11/call.aiff     hosted gpt-transcribe instead (paid)
import os
import re
import sys
import time

STT = os.getenv("STT", "local")
PATH = sys.argv[1] if len(sys.argv) > 1 else "w11/call.aiff"
MODEL = os.getenv("WHISPER_MODEL", "mlx-community/whisper-large-v3-turbo")   # about 1.6 GB, downloaded once
CONTEXT = "A customer calls a bill-payment service about autopay, late fees and a payment ID."


def mask_cards(text):
    # Callers sometimes read a card number aloud. Keep only the last 4 digits before you store it.
    return re.sub(r"\b(?:\d[ -]?){12,15}(\d{4})\b", r"****\1", text)


if __name__ == "__main__":       # voice_turn.py imports MODEL and mask_cards from here
    start = time.perf_counter()
    if STT == "local":
        import mlx_whisper                                  # runs on the Apple GPU; audio never leaves the Mac
        text = mlx_whisper.transcribe(PATH, path_or_hf_repo=MODEL, initial_prompt=CONTEXT)["text"]
    else:
        from openai import OpenAI
        with open(PATH, "rb") as f:                         # files up to 25 MB
            text = OpenAI().audio.transcriptions.create(model="gpt-transcribe", file=f, prompt=CONTEXT).text
    print(mask_cards(text.strip()))
    print(f"({STT}, {time.perf_counter() - start:.1f} s)")
