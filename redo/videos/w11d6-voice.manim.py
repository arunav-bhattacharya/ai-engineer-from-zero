"""3Blue1Brown-style twin of "Speech to text, voice agents, and card data" (w11d6-voice), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
Facts from the lesson: Whisper turns each 30 s piece of sound into a spectrogram, an encoder makes vectors, a decoder
writes text; whisper-1 and the gpt-4o transcribe models are deprecated, shutdown February 2027, gpt-transcribe recommended;
files up to 25 MB, prompt, keywords, languages (never with language), speaker labels on a deprecated model only;
Whisper open weights, MIT license, tiny about 1 GB to large about 10 GB, turbo about 6 GB and about 8x faster than large;
a chain of three often adds 2 to 4 s, LiveKit says a stream can get under 1 s; speech to speech under 0.5 s.
render: TIMELINE=.../w11d6-voice.timeline.json manim -r 2560,1440 --fps 30 w11d6-voice.manim.py VoiceIn"""
import json, os
from manim import *

TL = json.load(open(os.environ["TIMELINE"]))
SC = {s["id"]: s for s in TL["scenes"]}
BG, INK, DIM = "#0f1013", "#ece6da", "#6b6f7a"
BLUE, GREEN, RED, GOLD, VIOLET = "#58c4dd", "#83c167", "#fc6255", "#f0c674", "#b294f0"
config.background_color = BG

TEX_ESC = {"\\": r"\textbackslash{}", "&": r"\&", "%": r"\%", "$": r"\$", "#": r"\#", "_": r"\_",
           "{": r"\{", "}": r"\}", "~": r"\textasciitilde{}", "^": r"\textasciicircum{}"}
TEX_SUB = [("<b>", r"\textbf{"), ("</b>", "}"), ("<i>", r"\emph{"), ("</i>", "}"), ("<tt>", r"\texttt{"), ("</tt>", "}"),
           ("“", "``"), ("”", "''"), ("’", "'"), ("→", r"$\rightarrow$"), ("×", r"$\times$"), ("·", r"$\cdot$"),
           ("≈", r"$\approx$"), ("…", r"\dots{}"), ("    ", r"\quad "), ("≤", r"$\leq$"), ("≥", r"$\geq$")]


def tex(s):
    s = "".join(TEX_ESC.get(c, c) for c in s)
    for a, b in TEX_SUB:
        s = s.replace(a, b)
    return s


def T(s, size=36, color=INK):
    m = Tex(tex(s), font_size=size, color=color)
    if m.width > 13.0:  # never wider than the frame
        m.scale_to_fit_width(13.0)
    return m


def node(label, color, w=2.3, h=0.9, size=28):
    box = RoundedRectangle(corner_radius=0.18, width=w, height=h, stroke_color=color, stroke_width=3, fill_color=color, fill_opacity=0.12)
    t = T(label, size)
    if t.width > w - 0.25:
        t.scale_to_fit_width(w - 0.25)
    return VGroup(box, t).arrange(ORIGIN)


def arrow(a, b, color=DIM, buff=0.1):
    return Arrow(a, b, buff=buff, stroke_width=3, color=color, max_tip_length_to_length_ratio=0.15)


def chain(labels, colors, w=2.6, buff=0.8, h=0.9, size=28):
    boxes = VGroup(*[node(t, c, w=w, h=h, size=size) for t, c in zip(labels, colors)]).arrange(RIGHT, buff=buff)
    arrows = VGroup(*[Arrow(boxes[i].get_right(), boxes[i + 1].get_left(), buff=0.06, stroke_width=3, color=DIM,
                            max_tip_length_to_length_ratio=0.3) for i in range(len(boxes) - 1)])
    return boxes, arrows


def rows(items, size=30, buff=0.3):  # items: (text, color)
    return VGroup(*[T(t, size, c) for t, c in items]).arrange(DOWN, buff=buff, aligned_edge=LEFT)


def code(lines, size=24, color=INK):
    return VGroup(*[T("<tt>" + l + "</tt>", size, color) for l in lines]).arrange(DOWN, buff=0.14, aligned_edge=LEFT)


def bars(vals, colors, labels, unit=1.0, w=1.1, buff=0.9, size=26):  # bars standing on one base line
    bs = VGroup(*[Rectangle(width=w, height=max(0.02, v * unit), stroke_width=0, fill_color=c, fill_opacity=0.85) for v, c in zip(vals, colors)])
    bs.arrange(RIGHT, buff=buff, aligned_edge=DOWN)
    ls = VGroup(*[T(l, size, c).next_to(b, DOWN, buff=0.2) for l, c, b in zip(labels, colors, bs)])
    return bs, ls


def person(color, r=0.28):
    h = Circle(radius=r, color=color, fill_opacity=0.3, stroke_width=3)
    b = Arc(radius=r * 1.6, start_angle=PI * 0.1, angle=PI * 0.8, color=color, stroke_width=3).next_to(h, DOWN, buff=0.08)
    return VGroup(h, b)


def wave(w=3.0, c=BLUE):
    return FunctionGraph(lambda x: 0.4 * np.sin(7 * x) * np.exp(-((x) ** 2) / 1.2) * (1 + 0.4 * np.sin(23 * x)), x_range=[-w / 2, w / 2], color=c)




class VoiceIn(Scene):
    def until(self, t):
        dt = t - self.renderer.time
        if dt > 1e-3:
            self.wait(dt)

    def line(self, sid, k):
        return SC[sid]["lines"][k]["start"]

    def go(self, sid, k, *anims, rt=0.8):
        t = min(self.line(sid, k), SC[sid]["end"] - 1.75 - rt)  # every line fully drawn by the scene end minus 1.6 s
        self.until(t)
        if anims:
            self.play(*anims, run_time=rt)

    def mid(self, sid, k, frac, *anims, rt=0.5):  # an animation part way through line k
        ln = SC[sid]["lines"][k]
        self.until(min(ln["start"] + frac * (ln["end"] - ln["start"]), SC[sid]["end"] - 1.75 - rt))
        self.play(*anims, run_time=rt)

    def close(self, sid):
        self.until(SC[sid]["end"] - 1.9)  # a new movie part here: no forced keyframe in the last still seconds
        self.until(SC[sid]["end"] - 0.55)
        if self.mobjects:
            self.play(*[FadeOut(m) for m in self.mobjects], run_time=0.45)
        self.until(SC[sid]["end"])

    def title(self, n, text):
        self.add(T(f"<b>{n}</b>    {text}", 28, DIM).to_corner(UL, buff=0.45))

    def construct(self):
        # 1 · How does a call get in?
        s = "pickup"; self.title(1, "How does a call get in?")
        p = person(BLUE, 0.32).shift(LEFT * 5.0 + UP * 0.6)
        pl = T("a caller", 24, BLUE).next_to(p, DOWN, buff=0.2)
        m = node("the model: reads only tokens", VIOLET, w=4.6).shift(RIGHT * 3.0 + UP * 0.6)
        im = T("images: patches", 26, GREEN).shift(RIGHT * 3.0 + UP * 2.0)
        ph = T("a phone call: ?", 26, GOLD).shift(LEFT * 0.9 + UP * 1.2)
        cd = T("a card number, read aloud", 26, RED).shift(DOWN * 1.6)
        self.go(s, 0, FadeIn(p), FadeIn(pl), FadeIn(m), FadeIn(im), rt=0.7)
        self.mid(s, 0, 0.3, Create(arrow(p.get_right() + RIGHT * 0.2, m.get_left())), FadeIn(ph), rt=0.6)
        self.mid(s, 0, 0.7, FadeIn(cd), rt=0.5)
        self.close(s)

        # 2 · Speech to text
        s = "stt"; self.title(2, "Speech to text")
        wv = wave(2.6).shift(LEFT * 4.6 + UP * 1.4)
        wl = T("the recording", 24, BLUE).next_to(wv, DOWN, buff=0.2)
        st = node("speech to text", GOLD, w=3.0).shift(UP * 1.4)
        tx = node("text: your normal pipeline", GREEN, w=4.2).shift(RIGHT * 4.4 + UP * 1.4)
        self.go(s, 0, Create(wv), FadeIn(wl), FadeIn(st), Create(arrow(wv.get_right(), st.get_left())), rt=0.8)
        self.mid(s, 0, 0.6, FadeIn(tx), Create(arrow(st.get_right(), tx.get_left())), rt=0.5)
        sp = VGroup(*[Rectangle(width=0.2, height=0.14, stroke_width=0, fill_color=GOLD, fill_opacity=0.15 + 0.8 * abs(np.sin(i * 0.7) * np.cos(j * 0.9 + i * 0.2))) for j in range(8) for i in range(20)]).arrange_in_grid(rows=8, cols=20, buff=0.01).shift(LEFT * 3.4 + DOWN * 1.4)
        sl = T("30 s of sound: a spectrogram", 24, GOLD).next_to(sp, DOWN, buff=0.2)
        self.go(s, 1, FadeIn(sp), FadeIn(sl), rt=0.7)
        en = T("encoder: vectors; decoder: text", 26, INK).shift(RIGHT * 3.4 + DOWN * 1.4)
        self.go(s, 2, Create(arrow(sp.get_right(), en.get_left())), FadeIn(en), rt=0.6)
        self.close(s)

        # 3 · Copy an old tutorial?
        s = "names"; self.title(3, "Copy an old tutorial?")
        h = T("The obvious move: copy the old code", 30, GOLD).shift(UP * 2.3)
        c = code(['client.audio.transcriptions.create(', '    model="whisper-1", file=f)'], 26).shift(UP * 0.9)
        self.go(s, 0, Write(h), FadeIn(c), rt=0.8)
        n = T("OpenAI gave its speech models new names", 26, INK).shift(DOWN * 0.3)
        self.mid(s, 0, 0.6, FadeIn(n), rt=0.5)
        d = T("deprecated: whisper-1, the gpt-4o transcribe models; shutdown February 2027", 24, RED).shift(DOWN * 1.2)
        r = T("recommended now: gpt-transcribe", 28, GREEN).shift(DOWN * 2.2)
        self.go(s, 1, FadeIn(d), rt=0.5)
        self.mid(s, 1, 0.7, FadeIn(r), rt=0.5)
        self.close(s)

        # 4 · The request options
        s = "options"; self.title(4, "The request options")
        rq = node("a transcription request", BLUE, w=4.4).shift(UP * 2.0)
        self.go(s, 0, FadeIn(rq), rt=0.5)
        r = rows([("files up to 25 MB", INK), ("prompt: context", INK), ("keywords: terms you expect to hear", INK)], 26, 0.22).shift(LEFT * 2.6 + DOWN * 0.2)
        self.mid(s, 0, 0.2, FadeIn(r[0]), rt=0.4)
        self.mid(s, 0, 0.45, FadeIn(r[1]), rt=0.4)
        self.mid(s, 0, 0.7, FadeIn(r[2]), rt=0.4)
        r2 = rows([("languages, never with language", GOLD), ("speaker labels: a deprecated model only", RED)], 26, 0.22).shift(RIGHT * 3.4 + DOWN * 0.2)
        self.go(s, 1, FadeIn(r2[0]), rt=0.4)
        self.mid(s, 1, 0.55, FadeIn(r2[1]), rt=0.4)
        self.close(s)

        # 5 · Transcribe locally
        s = "local"; self.title(5, "Transcribe locally")
        h = T("Whisper: open weights, MIT license", 28, GOLD).shift(UP * 2.4)
        bs, ls = bars([0.4, 2.4, 4.0], [DIM, GREEN, BLUE], ["tiny", "turbo", "large"], unit=0.4 * 0 + 1.0, w=1.2, buff=1.4, size=24)
        VGroup(bs, ls).shift(LEFT * 3.5 + DOWN * 0.6)
        vs = VGroup(*[T(v, 24, INK).next_to(bs[i], UP, buff=0.12) for i, v in enumerate(["1 GB", "6 GB", "10 GB"])])
        ml = T("memory, by size", 22, DIM).next_to(VGroup(bs, ls), DOWN, buff=0.2)
        self.go(s, 0, Write(h), FadeIn(ls), FadeIn(ml), rt=0.7)
        self.mid(s, 0, 0.55, GrowFromEdge(bs[0], DOWN), FadeIn(vs[0]), GrowFromEdge(bs[2], DOWN), FadeIn(vs[2]), rt=0.6)
        tb = T("turbo: about 8 × faster than large", 26, GREEN).shift(RIGHT * 3.9 + UP * 0.8)
        self.go(s, 1, GrowFromEdge(bs[1], DOWN), FadeIn(vs[1]), FadeIn(tb), rt=0.6)
        mx = T("MLX Whisper: the Apple GPU; the audio stays home", 24, VIOLET).shift(RIGHT * 3.9 + DOWN * 0.6)
        mx.scale_to_fit_width(min(mx.width, 5.0))
        self.mid(s, 1, 0.55, FadeIn(mx), rt=0.5)
        self.close(s)

        # 6 · Three people on the line
        s = "analogy"; self.title(6, "Three people on the line")
        cols = [BLUE, GOLD, VIOLET, GREEN]; names = ["the caller", "a typist", "a clerk", "a reader"]
        ps = VGroup(*[VGroup(person(cols[i], 0.3), T(names[i], 24, cols[i])).arrange(DOWN, buff=0.2) for i in range(4)]).arrange(RIGHT, buff=1.6).shift(UP * 1.0)
        ars = VGroup(*[arrow(ps[i].get_right(), ps[i + 1].get_left()) for i in range(3)])
        self.go(s, 0, FadeIn(ps[0]), rt=0.4)
        self.mid(s, 0, 0.45, FadeIn(ps[1]), Create(ars[0]), rt=0.4)
        self.mid(s, 0, 0.65, FadeIn(ps[2]), Create(ars[1]), rt=0.4)
        self.mid(s, 0, 0.85, FadeIn(ps[3]), Create(ars[2]), rt=0.4)
        mp = VGroup(T("= speech to text", 22, GOLD).next_to(ps[1], DOWN, buff=0.3), T("= the language model", 22, VIOLET).next_to(ps[2], DOWN, buff=0.3), T("= text to speech", 22, GREEN).next_to(ps[3], DOWN, buff=0.3))
        tg = T("Together: a voice agent", 32, INK).shift(DOWN * 1.8)
        self.go(s, 1, LaggedStart(*[FadeIn(x) for x in mp], lag_ratio=0.6), rt=1.6)
        self.mid(s, 1, 0.75, Write(tg), rt=0.6)
        self.close(s)

        # 7 · Make a guess
        s = "predict"; self.title(7, "Make a guess")
        b, ar = chain(["speech to text", "LLM", "text to speech"], [GOLD, VIOLET, GREEN], w=3.0, buff=0.6, size=24)
        VGroup(b, ar).shift(UP * 1.4)
        e = T("one after another: each waits for the one before", 26, INK).next_to(VGroup(b), DOWN, buff=0.4)
        g = T("Pause and guess: how much delay?", 30, VIOLET).shift(DOWN * 0.6)
        self.go(s, 0, LaggedStart(*[FadeIn(x) for x in b], lag_ratio=0.4), Create(ar), FadeIn(e), rt=1.0)
        self.mid(s, 0, 0.6, Write(g), rt=0.7)
        a = T("often 2 to 4 s", 32, RED).shift(DOWN * 1.6)
        l = T("LiveKit, a vendor: a stream under 1 second", 26, GREEN).next_to(a, DOWN, buff=0.3)
        self.go(s, 1, FadeOut(g), FadeIn(a), rt=0.5)
        self.mid(s, 1, 0.5, FadeIn(l), rt=0.5)
        self.close(s)

        # 8 · Speech to speech
        s = "name"; self.title(8, "Speech to speech")
        h = T("Speech to speech: audio in, audio out", 30, GOLD).shift(UP * 2.4)
        self.go(s, 0, Write(h), rt=0.8)
        nl = NumberLine(x_range=[0, 4, 1], length=9, color=DIM, include_numbers=True, font_size=24).shift(DOWN * 0.4)
        un = T("seconds of delay", 22, DIM).next_to(nl, DOWN, buff=0.45)
        b1 = Line(nl.n2p(2), nl.n2p(4), color=RED, stroke_width=12).shift(UP * 1.2)
        b2 = Line(nl.n2p(0), nl.n2p(1), color=GOLD, stroke_width=12).shift(UP * 0.7)
        b3 = Line(nl.n2p(0), nl.n2p(0.5), color=GREEN, stroke_width=12).shift(UP * 0.2)
        t1 = T("one after another", 22, RED).next_to(b1, UP, buff=0.12); t2 = T("streamed: under 1 s", 22, GOLD).next_to(b2, RIGHT, buff=0.2); t3 = T("speech to speech: under 0.5 s", 22, GREEN).next_to(b3, RIGHT, buff=0.2)
        self.mid(s, 0, 0.3, Create(nl), FadeIn(un), Create(b1), FadeIn(t1), Create(b2), FadeIn(t2), rt=0.8)
        self.mid(s, 0, 0.55, Create(b3), FadeIn(t3), rt=0.5)
        ex = T("OpenAI Realtime, Gemini Live: no text step between", 24, INK).shift(DOWN * 2.0)
        self.mid(s, 0, 0.8, FadeIn(ex), rt=0.5)
        lc = T("less control over each step", 26, RED).to_edge(DOWN, buff=0.35)
        self.go(s, 1, FadeIn(lc), rt=0.5)
        self.close(s)

        # 9 · Card data in sound and pictures
        s = "guard"; self.title(9, "Card data in sound and pictures")
        a = node("a caller reads the number", BLUE, w=4.2, size=24).shift(LEFT * 4.0 + UP * 1.6)
        b = node("a photo of a statement", BLUE, w=4.2, size=24).shift(LEFT * 4.0 + UP * 0.2)
        cd = node("card data", RED, w=2.6).shift(UP * 0.9)
        self.go(s, 0, FadeIn(a), FadeIn(b), rt=0.6)
        self.mid(s, 0, 0.5, FadeIn(cd), Create(arrow(a.get_right(), cd.get_left())), Create(arrow(b.get_right(), cd.get_left())), rt=0.6)
        mk = node("mask first: only the last 4 digits", GREEN, w=4.4, size=24).shift(RIGHT * 4.3 + UP * 0.9)
        ex = T("**** **** **** 3456", 26, GREEN).next_to(mk, DOWN, buff=0.25)
        lg = node("then the log", DIM, w=2.6).shift(RIGHT * 4.3 + DOWN * 1.2)
        self.go(s, 1, FadeIn(mk), Create(arrow(cd.get_right(), mk.get_left())), rt=0.6)
        self.mid(s, 1, 0.5, FadeIn(ex), FadeIn(lg), Create(arrow(ex.get_bottom(), lg.get_top())), rt=0.6)
        lo = T("must stay inside: a local model", 28, GOLD).to_edge(DOWN, buff=0.6)
        self.go(s, 2, FadeIn(lo), rt=0.5)
        self.close(s)

        # 10 · The moral
        s = "moral"; self.title(10, "The moral")
        r = rows([("1. audio becomes text", BLUE), ("2. each step adds delay", GOLD), ("3. mask card numbers before any log", GREEN)], 32, 0.4).shift(UP * 0.8)
        self.go(s, 0, LaggedStart(*[FadeIn(x) for x in r], lag_ratio=0.6), rt=2.0)
        n = T("Next: Inference optimization", 30, VIOLET).to_edge(DOWN, buff=0.9)
        self.go(s, 1, FadeIn(n), rt=0.5)
        self.close(s)
