# w11/voice_turn.py
# One voice-agent turn on your Mac, timed stage by stage: speech to text, the model, text to speech.
# Needs mlx-whisper (see transcribe.py), the Ollama app, and macOS's built-in `say` command.
#   uv run python w11/voice_turn.py w11/call.aiff
import subprocess
import sys
import time

import mlx_whisper

from llm import chat
from w11.transcribe import MODEL, mask_cards

PATH = sys.argv[1] if len(sys.argv) > 1 else "w11/call.aiff"
SYSTEM = "You are a bill-payment support agent. Reply in one short sentence. Never repeat card numbers."

t0 = time.perf_counter()
heard = mask_cards(mlx_whisper.transcribe(PATH, path_or_hf_repo=MODEL)["text"].strip())   # 1. speech to text
t1 = time.perf_counter()
# llm.py sends max_tokens to Claude only; on Ollama the one-sentence system prompt keeps it short.
reply = chat([{"role": "user", "content": heard}], system=SYSTEM, max_tokens=60).strip()  # 2. the model
t2 = time.perf_counter()
subprocess.run(["say", reply], check=True)                                                # 3. text to speech
t3 = time.perf_counter()
print("heard:", heard)
print("reply:", reply)
print(f"speech to text {t1 - t0:.1f} s, model {t2 - t1:.1f} s, speaking {t3 - t2:.1f} s, total {t3 - t0:.1f} s")
