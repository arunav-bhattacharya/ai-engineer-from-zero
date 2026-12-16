# w11/voice_speech.py: the ears and the mouth of the voice agent, all on this computer.
# Mouth: the macOS command `say`. Ears: Whisper through faster-whisper, on the CPU. The package is not in
# pyproject.toml. `uv run --with` gives it to one command and changes no project file:
#   uv run --with faster-whisper==1.2.1 python w11/voice_speech.py "I want to pay forty-one dollars on bill one zero zero two."
import functools
import os
import subprocess
import sys
import tempfile
import wave

import numpy as np

RATE = 16_000                                      # samples in one second: what Whisper reads
FRAME = RATE // 50                                 # 20 ms of sound
STT_MODEL = os.getenv("STT_MODEL", "base.en")      # small.en hears better and is slower


def speak(text, voice="Samantha"):
    """Text to sound: an array of samples between -1 and 1."""
    with tempfile.TemporaryDirectory() as folder:
        path = os.path.join(folder, "say.wav")
        subprocess.run(["say", "-v", voice, "-o", path, f"--data-format=LEI16@{RATE}", text], check=True)
        with wave.open(path) as f:
            return np.frombuffer(f.readframes(f.getnframes()), np.int16).astype(np.float32) / 32768


@functools.lru_cache
def whisper(name):
    from faster_whisper import WhisperModel        # here, so that the tests and the text mode need no speech package
    return WhisperModel(name, device="cpu", compute_type="int8", cpu_threads=4)


def hear(sound, name=STT_MODEL):
    """Sound to text. We give it samples, not a file name: faster-whisper 1.2.1 cannot open a file with PyAV 19."""
    parts, _ = whisper(name).transcribe(sound, language="en", beam_size=1)
    return " ".join(p.text.strip() for p in parts)


def phone_line(sound):
    """Keep 300 to 3400 Hz, the band of an old telephone line."""
    spectrum, hz = np.fft.rfft(sound), np.fft.rfftfreq(len(sound), 1 / RATE)
    spectrum[(hz < 300) | (hz > 3400)] = 0
    return np.fft.irfft(spectrum, len(sound)).astype(np.float32)


def add_noise(sound, snr_db, seed):
    """Pink noise. At 10 dB the voice has 10 times the power of the noise. At 0 dB the two are equal."""
    spectrum = np.fft.rfft(np.random.default_rng(seed).standard_normal(len(sound)))
    noise = np.fft.irfft(spectrum / np.sqrt(np.maximum(np.arange(len(spectrum)), 1)), len(sound))
    noise *= np.sqrt(np.mean(sound ** 2) / np.mean(noise ** 2) / 10 ** (snr_db / 10))
    return (sound + noise).astype(np.float32)


if __name__ == "__main__":
    said = " ".join(sys.argv[1:]) or "I want to pay forty-one dollars on bill one zero zero two."
    sound = speak(said)
    for line, heard in (("quiet room", sound), ("loud street", add_noise(phone_line(sound), 0, 1))):
        print(f"{line:12}{hear(heard)}")
