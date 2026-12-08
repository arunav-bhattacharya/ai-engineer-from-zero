"""Join check: find words that align.py cut onto the wrong side of a pause.

align.py splits each voiced take into segments, and the builder puts a set pause between them. When a cut falls
inside a word (a stop closure, a short gap inside a word), part of the word moves across the pause: "a practice |
pile now and then", "the label with | thinking on", "the share of the G P | U on a Mac". In context, ASR still
hears the whole sentence, and the 80 ms loudness screen misses many of them, so this check hears each segment
on its own (small.en, 0.5 s of silence around it) and compares its first and last word with the script.

Numbers match any heard number ("seven" = "7"), and spelled names match as one word ("G P U" = "GPU").
A CHECK line can still be ASR noise: confirm it before a new take (listen, or hear both sides with base.en too).

usage (run in the checkout that holds .work/LID):
  python redo/pipeline/joincheck.py LID [LID...] [--only PREFIX ...]   (PREFIX: a segment id prefix, e.g. V_w02d1-counts)
needs: faster_whisper and soundfile (the ASR venv); HF_HUB_OFFLINE=1 when the model is in the cache."""
import difflib, json, os, re, sys
import numpy as np, soundfile as sf
from faster_whisper import WhisperModel

NUMW = set("zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen "
           "seventeen eighteen nineteen twenty thirty forty fifty sixty seventy eighty ninety hundred thousand "
           "million billion point percent dollars dollar cents".split())


UNITS = {"gigabytes": "gb", "gigabyte": "gb", "megabytes": "mb", "terabytes": "tb", "kilobytes": "kb"}


def toks(s):
    return re.sub(r"[^a-z0-9 ]", " ", s.lower().replace("-", " ").replace("'", "")).split()


def unit(ts, end):
    """The script's word at one edge; a run of spelled letters ('g p u') becomes one word ('gpu')."""
    seq = ts[::-1] if end else ts
    run = []
    for t in seq:
        if len(t) == 1 and t.isalpha():
            run.append(t)
        else:
            break
    if len(run) >= 2:
        return "".join(run[::-1] if end else run)
    return seq[0]


def same(script, heard, end):
    if not heard:
        return False
    h = heard[-1] if end else heard[0]
    num = lambda t: t in NUMW or any(c.isdigit() for c in t)
    if num(script):
        return num(h)
    if script == h or (script in UNITS and h.endswith(UNITS[script])):
        return True
    if len(script) >= 6 and not (h.startswith(script) or script.startswith(h)) and \
            difflib.SequenceMatcher(None, script, h).ratio() >= 0.85:  # a spelling ("olama"), not a cut ("limit")
        return True
    if len(script) >= 2 and len(script) <= 5:  # a spelled name: heard as one word or as letters
        joined = "".join(heard[-3:]) if end else "".join(heard[:3])
        return joined.endswith(script) if end else joined.startswith(script)
    return False


def main():
    a = sys.argv[1:]
    only = [a[i + 1] for i, x in enumerate(a) if x == "--only"]
    lids = [x for i, x in enumerate(a) if x != "--only" and (i == 0 or a[i - 1] != "--only")]
    m = WhisperModel("small.en", device="cpu", compute_type="int8", cpu_threads=int(os.environ.get("JC_THREADS", "4")))
    pad = np.zeros(8000, np.float32)

    def hear(L, sid):
        x, sr = sf.read(f".work/{L}/segs/algieba/{sid}.wav", dtype="float32")
        x = x if x.ndim == 1 else x.mean(1)
        if sr != 16000:
            x = np.interp(np.arange(0, len(x), sr / 16000), np.arange(len(x)), x).astype(np.float32)
        segs, _ = m.transcribe(np.concatenate([pad, x, pad]), language="en", beam_size=5)
        return " ".join(s.text.strip() for s in segs)

    n = bad = 0
    for L in lids:
        for t in json.load(open(f".work/{L}/jobs.json")):
            segs = [s for s in t["segs"] if not only or any(s["id"].startswith(p) for p in only)]
            cache = {}
            for x, y in zip(segs, segs[1:]):
                for s in (x, y):
                    if s["id"] not in cache:
                        cache[s["id"]] = toks(hear(L, s["id"]))
                sa, sb, ha, hb = toks(x["text"]), toks(y["text"]), cache[x["id"]], cache[y["id"]]
                ok = same(unit(sa, True), ha, True) and same(unit(sb, False), hb, False)
                n += 1
                if not ok:
                    bad += 1
                    print(f'CHECK {L} {x["id"]} -> {y["id"]} | end "{" ".join(sa[-3:])}" heard "{" ".join(ha[-3:])}"'
                          f' || start "{" ".join(sb[:3])}" heard "{" ".join(hb[:3])}"', flush=True)
    print(f"{bad} of {n} joins to check")


if __name__ == "__main__":
    main()
