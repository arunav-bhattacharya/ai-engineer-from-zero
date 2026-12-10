# w14/fillers.py: count filler words in a spoken answer. Give it a recording or a transcript.
#   uv run python w14/fillers.py w14/story.m4a           transcribes on your Mac first, then counts
#   uv run python w14/fillers.py w14/sample_story.txt    counts a transcript you already have
# Recordings need the speech-to-text setup of w11d6: brew install ffmpeg && uv add mlx-whisper
import os
import re
import sys
from pathlib import Path

MODEL = os.getenv("WHISPER_MODEL", "mlx-community/whisper-large-v3-turbo")   # the speech-to-text model of w11d6
# Whisper often leaves out "um" and "uh". A prompt full of fillers helps it keep some, not all.
KEEP_FILLERS = "Umm, let me think like, hmm... Okay, here's what I'm, like, thinking."
SURE = ["um", "umm", "uh", "erm", "hmm", "you know", "i mean", "kind of", "sort of", "basically", "actually", "literally"]
MAYBE = ["like", "so", "just", "right"]          # often real words: listen back to decide
TOOLS = re.compile(r"\b(rag|claude|pgvector|temporal|langchain|agent|llm|built|docker)\b")


def transcribe(path):
    import mlx_whisper  # runs on the Apple GPU; the audio never leaves the Mac
    out = mlx_whisper.transcribe(str(path), path_or_hf_repo=MODEL, initial_prompt=KEEP_FILLERS)
    seconds = out["segments"][-1]["end"] if out["segments"] else 0.0
    return out["text"].strip(), seconds


path = Path(sys.argv[1] if len(sys.argv) > 1 else "w14/sample_story.txt")
if path.suffix.lower() in {".m4a", ".mp3", ".wav", ".aiff", ".aif", ".caf", ".mov", ".mp4"}:
    text, seconds = transcribe(path)
    saved = path.with_name(path.stem + "_transcript.txt")      # never overwrites your written story
    saved.write_text(text + "\n", encoding="utf-8")
    print(f"Transcript saved to {saved}")
else:
    text, seconds = path.read_text(encoding="utf-8"), None

words = re.findall(r"[a-z0-9$%']+", text.lower())
joined = " " + " ".join(words) + " "
minutes = seconds / 60 if seconds else len(words) / 150          # no audio: assume 150 words a minute
count = lambda f: joined.count(f" {f} ")
sure = {f: count(f) for f in SURE if count(f)}
maybe = {f: count(f) for f in MAYBE if count(f)}
first = re.split(r"(?<=[.!?])\s+", text.strip())[0].lower()

print(f"{len(words)} words in {minutes:.1f} min{' (estimated)' if not seconds else ''}: {len(words) / minutes:.0f} a minute")
print(f"Fillers: {sum(sure.values())} ({sum(sure.values()) / minutes:.1f} a minute) {sure}")
print(f"Maybe fillers, check by ear: {maybe}")
print(f"'I' {count('i')} times, 'we' {count('we')} times. Numbers said: {sum(any(c.isdigit() for c in w) for w in words)}")
if TOOLS.search(first):
    print("Your first sentence names tools. Open with the problem instead.")
if minutes > 2:
    print(f"Over two minutes by {(minutes - 2) * 60:.0f} s: cut sentences that add no fact and no number.")
