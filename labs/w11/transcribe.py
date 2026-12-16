# w11/transcribe.py
# Speech to text on your Mac with Whisper in MLX (open weights, MIT license), then mask card numbers.
# The labs project has mlx-whisper (with torch, about 566 MB). ffmpeg decodes the audio: brew install ffmpeg
#   uv run python w11/transcribe.py w11/call.wav                    local: the audio never leaves your Mac
#   STT=openai uv run python w11/transcribe.py w11/call.wav         a paid API: your choice and your key
import os
import re
import sys
import time

STT = os.getenv("STT", "local")
MODEL = os.getenv("WHISPER_MODEL", "mlx-community/whisper-large-v3-turbo")   # 1.6 GB, downloaded at the first run
CONTEXT = "A customer calls a bill-payment service about autopay, late fees and a payment ID."
# 12 or more digits in one run, with up to two spaces, dots, commas or dashes between them.
# Whisper wrote a card number as "4111 1111 1111 1111", "4111-1111-111111" and "1111, 1111, 1111, 1111" on our test Mac.
CARD = re.compile(r"\d(?:[ .,-]{0,2}\d){11,}")


def mask_cards(text):
    """Keep only the last 4 digits of each long run of digits, before you log or store the text."""
    return CARD.sub(lambda m: "****" + re.sub(r"\D", "", m.group(0))[-4:], text)


def transcribe(path, model=MODEL, context=CONTEXT):
    if STT == "local":
        import mlx_whisper  # runs on the Apple GPU
        return mlx_whisper.transcribe(path, path_or_hf_repo=model, initial_prompt=context)["text"].strip()
    from openai import OpenAI

    import llm
    with open(path, "rb") as f:                             # files up to 25 MB
        client = OpenAI(api_key=llm.api_key("openai"))      # from the shell or a hidden prompt; never saved or printed
        return client.audio.transcriptions.create(model="gpt-transcribe", file=f, prompt=context).text.strip()


if __name__ == "__main__":       # voice_turn.py imports transcribe and mask_cards from here
    start = time.perf_counter()
    text = transcribe(sys.argv[1] if len(sys.argv) > 1 else "w11/call.wav")
    print(mask_cards(text))
    print(f"({STT}, {time.perf_counter() - start:.1f} s)")
