"""segaudit.py LID [TAKE...] : hear every sentence clip alone and report what a whole-take check misses.
Run it from the checkout that holds .work/LID (after align), with the speech-to-text venv:
    ~/.cache/afz-redo/asr-venv/bin/python redo/pipeline/segaudit.py w06d8
It reports three kinds of fault, each confirmed a second time by small.en (with the script as a hint for MOVED and
TIGHT, with no hint for CLIPPED, because a hint makes the model hear the script). Read the line, then voice the TAKE again: delete .work/LID/clips/algieba/TAKE.wav and .txt,
then run lesson.py LID jobs tts align audio stills, plus render build if the take id starts with V_):
  MOVED    a word heard at the start of the next sentence, or at the end of the one before (a cut one word off)
  CLIPPED  a script word that is heard only in part ("fast" for "faster") or not at all, inside one sentence
  TIGHT    a cut with under 100 ms of silence that is louder than -55 dB (it can sit inside a word: "Re|funds").
           "TIGHT SPLIT 'word'" means the whole take, transcribed with word times, has that word across the cut:
           voice the take again. A plain TIGHT with whole words on both sides is usually fine.
  EDGE     the last word before a cut, or the first word after it, is not heard at that edge, whatever its length
           ("You cooked" heard as "Cooked", or "three. A cosine" cut after the "A"). Only cuts louder than -50 dB
           within 30 ms count; small.en with no hint confirms. Numbers are left out; spelled letters are matched
           against the run-together transcript ("R R F" is "rrf").
Numbers, spelled letters and words of three letters or fewer are left out of CLIPPED, because the transcript writes
them differently ("25" for "twenty-five", "BM25" for "B M"). Whisper also mishears ("chuck" for "chunk"), so read
each line before you voice a take again."""
import json, re, subprocess, sys, numpy as np, soundfile as sf
from difflib import SequenceMatcher
from faster_whisper import WhisperModel
L = sys.argv[1]; only = set(sys.argv[2:])
fast, slow = WhisperModel('base.en', device='cpu', compute_type='int8'), None
NUM = set('zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty thirty forty fifty sixty seventy eighty ninety hundred thousand million point percent first second third fourth fifth sixth seventh eighth ninth tenth dollars cents'.split())  # the transcript writes these as digits or symbols
jobs = json.load(open(f'.work/{L}/jobs.json')); jobs = jobs['jobs'] if isinstance(jobs, dict) else jobs
W = lambda s: re.findall(r"[a-z]+", s.lower())
def pcm(c):
    return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', f'.work/{L}/segs/algieba/{c}.wav', '-f', 's16le', '-ac', '1', '-ar', '16000', '-'],
                                        capture_output=True).stdout, np.int16).astype(np.float32) / 32768
def hear(c, hint=None, big=False):
    # base.en alone for the first pass; small.en to confirm. The script as a hint keeps names spelled right for MOVED
    # and TIGHT, but it also pulls the model toward the script, so CLIPPED is confirmed by small.en with no hint.
    global slow
    if hint is None and not big: s, _ = fast.transcribe(pcm(c), language='en')
    else:
        if slow is None: slow = WhisperModel('small.en', device='cpu', compute_type='int8')
        s, _ = slow.transcribe(pcm(c), language='en', initial_prompt=hint)
    return W(' '.join(x.text for x in s))
def clipped(text, heard):
    out = []
    for w in W(text):
        if len(w) < 4 or w in NUM or w in heard: continue
        part = [h for h in heard if len(h) >= 3 and w.startswith(h)]
        out.append(f'{w}->{part[0]}' if part else f'{w}->?')
    return out
counts = {'MOVED': 0, 'CLIPPED': 0, 'TIGHT': 0, 'EDGE': 0}
whole = {}
def split_at(T, c):
    # a word of the whole take (small.en, no hint, word times) that starts before the cut and ends after it
    global slow
    if T not in whole:
        if slow is None: slow = WhisperModel('small.en', device='cpu', compute_type='int8')
        a = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', f'.work/{L}/clips/algieba/{T}.wav', '-f', 's16le', '-ac', '1', '-ar', '16000', '-'],
                                         capture_output=True).stdout, np.int16).astype(np.float32) / 32768
        s, _ = slow.transcribe(a, language='en', word_timestamps=True); whole[T] = [w for x in s for w in x.words]
    return [w.word.strip() for w in whole[T] if w.start < c - .02 and w.end > c + .02 and w.end - w.start < 1]
def at_edge(w, heard, end):
    # loose on purpose, so only a word that is gone is reported
    win = heard[-2:] if end else heard[:2]; j = ''.join(win)
    if len(w) == 1: return j.endswith(w) if end else j.startswith(w)   # spelled letters run together: "R R F" -> "rrf"
    if any(h[:2] == w[:2] for h in win): return True                     # "ideas" for "ids"
    return SequenceMatcher(None, w, j[-len(w) - 2:] if end else j[:len(w) + 2]).ratio() >= .6   # "ray rank" for "rerank"
def loud(c, end):
    # loudest 10 ms frame in the 30 ms next to the cut; a cut in deep silence cannot cut a word
    a, sr = sf.read(f'.work/{L}/segs/algieba/{c}.wav'); a = a.mean(1) if a.ndim > 1 else a; h = int(sr * .01)
    x = a[-3 * h:] if end else a[:3 * h]
    return max(20 * np.log10(np.sqrt(np.mean(x[k * h:(k + 1) * h] ** 2)) + 1e-9) for k in range(3))
for t in jobs:
    ss = t.get('segs') or []
    if not ss or (only and t['id'] not in only): continue
    heard = [hear(s['id']) for s in ss]
    for i, s in enumerate(ss):
        c = clipped(s['text'], heard[i])
        if c:
            h2 = hear(s['id'], big=True); c2 = clipped(s['text'], h2)
            if any(not x.endswith('?') for x in c2) or len(c2) >= 2:
                counts['CLIPPED'] += 1; print(f"CLIPPED {s['id']}: {', '.join(c2)} | heard: {' '.join(h2)}", flush=True)
        if i + 1 < len(ss):
            last, first = W(s['text'])[-1:], W(ss[i + 1]['text'])[:1]
            a, b = heard[i], heard[i + 1]
            if (last and len(last[0]) > 1 and last[0] not in a[-3:] and last[0] in b[:3]) or (first and len(first[0]) > 1 and first[0] not in b[:3] and first[0] in a[-3:]):
                a2, b2 = hear(s['id'], s['text']), hear(ss[i + 1]['id'], ss[i + 1]['text'])
                if (last and last[0] not in a2[-3:]) or (first and first[0] not in b2[:3]):
                    counts['MOVED'] += 1; print(f"MOVED {s['id']}: ...{' '.join(a2[-4:])} || {' '.join(b2[:4])}...  script ...{s['text'][-24:]} || {ss[i + 1]['text'][:24]}", flush=True)
                    continue
            for j, end, w in ((i, True, last), (i + 1, False, first)):
                if not w or w[0] in NUM or at_edge(w[0], heard[j], end): continue
                lv = max(loud(ss[i]['id'], True), loud(ss[i + 1]['id'], False))
                if lv < -50: continue   # clean cut: the model misheard, nothing was cut
                h2 = hear(ss[j]['id'], big=True)
                if not at_edge(w[0], h2, end):
                    counts['EDGE'] += 1; print(f"EDGE {ss[j]['id']}: '{w[0]}' not heard at the {'end' if end else 'start'}, cut at {lv:.0f} dB | heard: {' '.join(h2[-5:] if end else h2[:5])}  script: {ss[j]['text'][-30:] if end else ss[j]['text'][:30]}", flush=True)
    try: cuts = json.load(open(f'.work/{L}/segs/algieba/{t["id"]}.json'))['cuts']; a, sr = sf.read(f'.work/{L}/clips/algieba/{t["id"]}.wav')
    except Exception: continue
    if a.ndim > 1: a = a.mean(1)
    hop = int(sr * .01); fr = len(a) // hop
    db = np.array([20 * np.log10(np.sqrt(np.mean(a[k * hop:(k + 2) * hop] ** 2)) + 1e-9) for k in range(fr)])
    for i, c in enumerate(cuts):
        k = min(int(c * sr / hop), fr - 1); l = r = k
        while l > 0 and db[l - 1] < -40: l -= 1
        while r < fr - 1 and db[r + 1] < -40: r += 1
        run = (r - l + 1) * .01 if db[k] < -40 else 0
        if run < .1 and db[k] > -55:
            x, y = hear(ss[i]['id'], ss[i]['text']), hear(ss[i + 1]['id'], ss[i + 1]['text'])
            sp = split_at(t['id'], c); sp = f" SPLIT '{' '.join(sp)}'" if sp else ''
            counts['TIGHT'] += 1; print(f"TIGHT{sp} {ss[i]['id']} ({run * 1000:.0f} ms, {db[k]:.0f} dB): ...{' '.join(x[-3:])} || {' '.join(y[:3])}...  script ...{ss[i]['text'][-22:]} || {ss[i + 1]['text'][:22]}", flush=True)
print(f"{L}: {counts['MOVED']} moved, {counts['CLIPPED']} clipped, {counts['EDGE']} edge, {counts['TIGHT']} tight cuts to read")
