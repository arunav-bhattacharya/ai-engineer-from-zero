#!/usr/bin/env python3
"""Guided tour audio: the stage narrates itself, one beat at a time.
  tour.py jobs TOUR.json JOBS.json                       one TTS job per sentence (feed JOBS.json to tts_run.py)
  tour.py build TOUR.json CLIPS_ROOT OUT_DIR TOUR_MEDIA.json [--voices=algieba,despina] [--timing=algieba]
Writes OUT_DIR/tour/<voice>/<lesson>-<step>.mp3 and TOUR_MEDIA.json:
  {"voices": [...], "steps": [{"dur": s, "beats": [{"t": start, "d": length, "text": caption}]}]}
The timing voice sets every beat's start; other voices fit its slots (sped up at most 8%).
Without sound the page uses the same timeline, so silent auto-play and narrated play look the same."""
import json, os, sys
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from voice import sentences, tts_text, gap_after_sentence

LEAD, BEAT_GAP, TAIL, SLACK = 0.5, 0.75, 1.3, 0.12


def jobs_of(T):
    out = []
    for si, st in enumerate(T["steps"]):
        for bi, b in enumerate(st["beats"]):
            for k, s in enumerate(sentences(b.get("say", b["text"]))):
                out.append({"id": f"T_{T['lesson']}_{si}_{bi}_{k}", "text": tts_text(s), "cap": s})
    return out


def main():
    cmd, args = sys.argv[1], [a for a in sys.argv[2:] if not a.startswith("--")]
    opt = dict(a[2:].split("=", 1) for a in sys.argv[2:] if a.startswith("--"))
    T = json.load(open(args[0]))
    if cmd == "jobs":
        J = jobs_of(T); json.dump(J, open(args[1], "w"), indent=1); print(len(J), "jobs ->", args[1]); return
    import assemble_lib as A  # clip(), write_mp3(), fit()
    clips, out, media_out = args[1], args[2], args[3]
    voices, timing = opt.get("voices", "algieba").split(","), opt.get("timing", "algieba")
    media = {"voices": voices, "steps": []}
    for si, st in enumerate(T["steps"]):
        C = {v: {} for v in voices}; t = LEAD; beats = []; plan = []
        for bi, b in enumerate(st["beats"]):
            ss = sentences(b.get("say", b["text"])); b0 = t
            for k, s in enumerate(ss):
                cid = f"T_{T['lesson']}_{si}_{bi}_{k}"
                for v in voices: C[v][cid] = A.clip(clips, v, cid)
                d = len(C[timing][cid]) / A.SR + SLACK
                plan.append((t, cid, d)); t += d
                if k < len(ss) - 1: t += gap_after_sentence(s, ss[k + 1])
            beats.append({"t": round(b0, 3), "d": round(t - b0, 3), "text": b["text"]})
            if bi < len(st["beats"]) - 1: t += BEAT_GAP
        t += TAIL
        for v in voices:
            buf = np.zeros(int((t + 0.5) * A.SR), np.float32)
            for start, cid, slot in plan:
                a = A.fit(C[v][cid], slot); i0 = int(start * A.SR); buf[i0:i0 + len(a)] += a[: len(buf) - i0]
            A.write_mp3(buf[: int(t * A.SR)], os.path.join(out, "tour", v, f"{T['lesson']}-{si}.mp3"))
        media["steps"].append({"dur": round(t, 3), "beats": beats})
        print(f"step {si}: {t:.1f}s, {len(beats)} beats")
    json.dump(media, open(media_out, "w"), indent=1, ensure_ascii=False)
    print("tour media ->", media_out)


if __name__ == "__main__":
    main()
