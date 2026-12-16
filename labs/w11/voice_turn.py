# w11/voice_turn.py
# One voice-agent turn on your Mac, timed stage by stage: speech to text, the model, text to speech.
# Needs mlx-whisper (see transcribe.py), the Ollama app, and the `say` command of macOS. No key, no cost.
#   uv run python w11/voice_turn.py w11/call.wav            your Mac speaks the reply
#   uv run python w11/voice_turn.py w11/call.wav --quiet    makes the sound file, plays nothing
import os
import subprocess
import sys
import tempfile
import time

import llm
from w11.transcribe import mask_cards, transcribe

SYSTEM = "You are a bill-payment support agent. Reply in one short sentence. Never repeat card numbers."


def turn(path, hear=transcribe, think=llm.chat, speak=None):
    """Run the three stages one after another. Returns the masked transcript, the reply and the seconds of each stage."""
    t0 = time.perf_counter()
    heard = mask_cards(hear(path))                                              # 1. speech to text, then the mask
    t1 = time.perf_counter()
    reply = think([{"role": "user", "content": heard}], system=SYSTEM, max_tokens=60).strip()   # 2. the model
    t2 = time.perf_counter()
    (speak or say_to_file)(reply)                                               # 3. text to speech
    t3 = time.perf_counter()
    return heard, reply, {"speech to text": t1 - t0, "model": t2 - t1, "speech": t3 - t2, "total": t3 - t0}


def say_to_file(text):
    out = os.path.join(tempfile.gettempdir(), "voice_turn_reply.aiff")
    subprocess.run(["say", "-o", out, text], check=True)                       # the time until the sound is ready


if __name__ == "__main__":
    path = next((a for a in sys.argv[1:] if not a.startswith("--")), "w11/call.wav")
    heard, reply, secs = turn(path)
    print("heard:", heard)
    print("reply:", reply)
    print(", ".join(f"{k} {v:.1f} s" for k, v in secs.items()))
    if "--quiet" not in sys.argv:
        subprocess.run(["afplay", os.path.join(tempfile.gettempdir(), "voice_turn_reply.aiff")], check=True)
