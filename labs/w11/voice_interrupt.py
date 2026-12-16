# w11/voice_interrupt.py: when did the caller stop, and when did the caller interrupt? Two rules on 20 ms pieces of sound.
# The times come from the sound and not from your computer, so a slow computer gives the same table.
#   uv run python w11/voice_interrupt.py
import numpy as np

from w11.voice_speech import FRAME, speak

LOUD = 0.01          # the sound level of a frame with a voice. Set it above the noise of the room.


def loud_frames(sound, level=LOUD):
    """One True or False for each 20 ms."""
    frames = sound[:len(sound) // FRAME * FRAME].reshape(-1, FRAME)
    return np.sqrt(np.mean(frames ** 2, axis=1)) > level


def end_of_turn(loud, pause_ms):
    """The time in ms when the agent decides that the caller is done: the first pause of this length after speech."""
    quiet = started = 0
    for i, voice in enumerate(loud):
        started, quiet = started or voice, 0 if voice else quiet + 20
        if started and quiet >= pause_ms:
            return (i + 1) * 20
    return None


def interruption(loud, min_ms):
    """The time in ms when the agent stops its own voice: a sound that goes on for min_ms. A short cough does not stop it."""
    run = 0
    for i, voice in enumerate(loud):
        run = run + 20 if voice else 0
        if run >= min_ms:
            return (i + 1) * 20
    return None


def played(phrases, stop_ms):
    """How many phrases the caller heard to the end. The history keeps these, and no other."""
    end, count = 0, 0
    for sound in phrases:
        end += len(sound) / FRAME * 20
        if stop_ms is not None and end > stop_ms:
            break
        count += 1
    return count


def silence(ms):
    return np.zeros(FRAME * ms // 20, np.float32)


def trim(sound):
    loud = np.flatnonzero(loud_frames(sound))
    return sound[loud[0] * FRAME:(loud[-1] + 1) * FRAME]


if __name__ == "__main__":
    start = trim(speak("I want to pay"))
    rest = trim(speak("forty-one dollars on bill one zero zero two."))
    said = np.concatenate([start, silence(700), rest, silence(1500)])
    full = len(said) / FRAME * 20 - 1500
    print("The caller stops for 700 ms to think, in the middle of the command.")
    for pause in (300, 500, 800, 1200):
        end = end_of_turn(loud_frames(said), pause)
        print(f"  wait {pause:4} ms: " + ("cut off after 'I want to pay'" if end < full else f"full command, answer starts {end - full:.0f} ms after the last word"))

    cough = (np.random.default_rng(1).standard_normal(FRAME * 8) * 0.1).astype(np.float32)        # 160 ms of noise
    word = trim(speak("No, wait."))
    print("\nThe agent speaks. The caller makes a sound after 1000 ms.")
    for least in (40, 200, 600):
        stops = [interruption(loud_frames(np.concatenate([silence(1000), s, silence(500)])), least) for s in (cough, word)]
        text = ["goes on" if s is None else f"stops after {s - 1000} ms" for s in stops]
        print(f"  needs {least:3} ms of sound: on a cough it {text[0]}, on 'No, wait' it {text[1]}")

    reply = ["You want to pay forty-one dollars and seventy-five cents,", "on bill one, zero, zero, two, to Metro Water.", "If so, say: yes, that is right."]
    sounds = [speak(p) for p in reply]
    stop = 1000 + len(sounds[0]) // FRAME * 20
    print(f"\nThe reply has {len(reply)} phrases and the caller stops it after {stop} ms. History: {reply[:played(sounds, stop)]}")
