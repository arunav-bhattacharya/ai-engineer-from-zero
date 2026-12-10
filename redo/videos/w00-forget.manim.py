"""3Blue1Brown-style twin of "Why the model forgets you" (w00-forget), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
render: TIMELINE=.../w00-forget.timeline.json manim -r 2560,1440 --fps 30 w00-forget.manim.py WhyItForgets"""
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
           ("“", "``"), ("”", "''"), ("’", "'"), ("→", r"$\rightarrow$"), ("·", r"$\cdot$"), ("    ", r"\quad "), (" > ", r" \textgreater{} ")]


def tex(s):
    s = "".join(TEX_ESC.get(c, c) for c in s)
    for a, b in TEX_SUB:
        s = s.replace(a, b)
    return s


def T(s, size=36, color=INK):
    return Tex(tex(s), font_size=size, color=color)


def node(label, color, w=2.3, h=0.9, size=30):
    box = RoundedRectangle(corner_radius=0.18, width=w, height=h, stroke_color=color, stroke_width=3, fill_color=color, fill_opacity=0.12)
    return VGroup(box, T(label, size)).arrange(ORIGIN)


def arrow(a, b, color=INK, buff=0.12):
    return Arrow(a.get_right() if a.get_x() < b.get_x() else a.get_left(), b.get_left() if a.get_x() < b.get_x() else b.get_right(),
                 buff=buff, stroke_width=4, color=color, max_tip_length_to_length_ratio=0.12)


def window(parts, width=6.0):  # a context window: a tray with labelled parts, left to right
    tray = RoundedRectangle(corner_radius=0.12, width=width, height=0.9, stroke_color=VIOLET, stroke_width=3, fill_opacity=0)
    cells, x = VGroup(), tray.get_left()[0] + 0.12
    for label, color, w in parts:
        r = RoundedRectangle(corner_radius=0.08, width=w, height=0.62, stroke_color=color, stroke_width=2, fill_color=color, fill_opacity=0.25)
        r.move_to([x + w / 2, tray.get_y(), 0])
        cells.add(VGroup(r, T(label, 22).move_to(r)))
        x += w + 0.08
    return VGroup(tray, cells)


class WhyItForgets(Scene):
    def until(self, t):
        dt = t - self.renderer.time
        if dt > 1e-3:
            self.wait(dt)

    def line(self, sid, k):
        return SC[sid]["lines"][k]["start"]

    def go(self, sid, k, *anims, rt=0.8, t=None):
        self.until(self.line(sid, k) if t is None else t)
        if anims:
            self.play(*anims, run_time=rt)

    def close(self, sid):
        self.until(SC[sid]["end"] - 0.55)
        if self.mobjects:
            self.play(*[FadeOut(m) for m in self.mobjects], run_time=0.45)
        self.until(SC[sid]["end"])

    def title(self, n, text):
        self.add(T(f"<b>{n}</b>    {text}", 28, DIM).to_corner(UL, buff=0.45))

    def call(self):  # your code -> the model
        a, m = node("your code", BLUE, w=2.4), node("the model", VIOLET, w=2.4)
        VGroup(a, m).arrange(RIGHT, buff=3.6).shift(UP * 0.3)
        return a, m, arrow(a, m)

    def construct(self):
        # 1 · The question
        s = "ask"; self.title(1, "The question")
        a, m, ar = self.call()
        c1 = T("call 1: ``My name is Sam.''", 34, GOLD).next_to(ar, UP, buff=0.5)
        self.go(s, 0, FadeIn(a), FadeIn(m), GrowArrow(ar), FadeIn(c1, shift=UP * 0.1), rt=1.0)
        c2 = T("call 2: ``What is my name?''", 34, VIOLET).move_to(c1)
        self.go(s, 1, ReplacementTransform(c1, c2))
        q = T("Does the model know?", 40).to_edge(DOWN, buff=0.9)
        self.go(s, 2, Write(q), m[0].animate.set_stroke(GOLD))
        self.close(s)

        # 2 · A call you know
        s = "call"; self.title(2, "A call you know")
        a, m, ar = self.call()
        hd = T("a model call = an HTTP call", 36).to_edge(UP, buff=1.2)
        self.go(s, 0, FadeIn(hd), FadeIn(a), FadeIn(m), GrowArrow(ar))
        out = T("out: system prompt + messages, as JSON", 30, VIOLET).next_to(ar, UP, buff=0.4)
        self.go(s, 1, FadeIn(out, shift=RIGHT * 0.2))
        back = T("back: text · stop reason · token counts", 30, GREEN).next_to(ar, DOWN, buff=0.4)
        self.go(s, 2, FadeIn(back, shift=LEFT * 0.2))
        same = T("the same shape as any outside service", 34, GOLD).to_edge(DOWN, buff=0.9)
        self.go(s, 3, Write(same))
        self.close(s)

        # 3 · One token at a time
        s = "loop"; self.title(3, "One token at a time")
        hd = T("a fixed math function: text in, odds out", 36).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(hd))
        txt = T("Your bill is due on the", 36, VIOLET).shift(LEFT * 3.2 + UP * 0.4)
        bars = VGroup()
        for i, (lab, p) in enumerate([("15th", 30), ("1st", 20), ("last", 8)]):
            r = Rectangle(width=0.9, height=p / 10, stroke_color=BLUE, fill_color=BLUE, fill_opacity=0.35)
            r.move_to([1.6 + i * 1.5, -1.2 + p / 20, 0])
            bars.add(VGroup(r, T(lab, 28).next_to(r, DOWN, buff=0.15), T(f"{p}%", 26, DIM).next_to(r, UP, buff=0.1)))
        self.go(s, 1, FadeIn(txt), LaggedStart(*[GrowFromEdge(b, DOWN) for b in bars], lag_ratio=0.3), rt=1.4)
        new = T("15th", 36, GREEN).next_to(txt, RIGHT, buff=0.18)
        self.go(s, 2, bars[0][0].animate.set_fill(GREEN, 0.6).set_stroke(GREEN), TransformFromCopy(bars[0][1], new), rt=1.0)
        self.play(Indicate(VGroup(txt, new), color=GOLD), run_time=0.8)
        wl = T("This loop: the reply appears word by word.", 34, GREEN).to_edge(DOWN, buff=0.8)
        self.go(s, 3, Write(wl))
        self.close(s)

        # 4 · Fixed weights
        s = "weights"; self.title(4, "Fixed weights")
        q = T("Where does your name go?", 38).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(q))
        row = VGroup(node("training text", GOLD, w=2.6), node("training", BLUE, w=2.2), node("weights", VIOLET, w=2.2)).arrange(RIGHT, buff=1.3).shift(UP * 0.4)
        ra = VGroup(arrow(row[0], row[1]), arrow(row[1], row[2]))
        self.go(s, 1, FadeIn(row[0]), GrowArrow(ra[0]), FadeIn(row[1]), GrowArrow(ra[1]), FadeIn(row[2]), rt=1.4)
        fx = T("fixed after training", 30, GOLD).next_to(row[2], DOWN, buff=0.35)
        ch = T("a chat does not change them", 32, RED).next_to(fx, DOWN, buff=0.35)
        self.go(s, 2, FadeIn(fx), FadeIn(ch, shift=UP * 0.1))
        nv = T("Your name never goes into the model.", 36, GREEN).to_edge(DOWN, buff=0.8)
        self.go(s, 3, Write(nv))
        self.close(s)

        # 5 · Each call starts from zero
        s = "zero"; self.title(5, "Each call starts from zero")
        hd = T("the context window: all the model sees in one call", 32, VIOLET).to_edge(UP, buff=1.2)
        w0 = window([], 6.0).shift(UP * 0.3)
        self.go(s, 0, FadeIn(hd), Create(w0[0]))
        w1 = window([("system", BLUE, 1.6), ("my name is Sam", GOLD, 3.0)], 6.0).shift(UP * 0.3)
        r1 = T("``Nice to meet you, Sam.''", 32, BLUE).next_to(w1, DOWN, buff=0.5)
        self.go(s, 1, FadeIn(w1[1]), FadeIn(r1, shift=UP * 0.1), rt=1.0)
        w2 = window([("system", BLUE, 1.6), ("what is my name?", GOLD, 3.0)], 6.0).shift(UP * 0.3)
        r2 = T("``I cannot know that.''", 32, RED).move_to(r1)
        self.go(s, 2, ReplacementTransform(w1[1], w2[1]), ReplacementTransform(r1, r2), rt=1.0)
        z = T("Each call starts from zero.", 40).to_edge(DOWN, buff=0.8)
        self.go(s, 3, FadeOut(w2[1]), Write(z), t=min(self.line(s, 3), SC[s]["end"] - 1.65 - 0.8))  # drawn by the end - 1.6 s
        self.close(s)

        # 6 · A new hire with no memory
        s = "hire"; self.title(6, "A new hire with no memory")
        hd = T("a brilliant new hire with no memory", 36, GOLD).to_edge(UP, buff=1.2)
        gone = T("every morning: the day before is gone", 30, RED).next_to(hd, DOWN, buff=0.4)
        self.go(s, 0, Write(hd))
        self.play(FadeIn(gone), run_time=0.6)
        you, note, hire = node("you", BLUE, w=1.6), node("a note", GOLD, w=1.8), node("new hire", VIOLET, w=2.2)
        row = VGroup(you, note, hire).arrange(RIGHT, buff=1.5).shift(DOWN * 0.2)
        ra = VGroup(arrow(you, note), arrow(note, hire))
        self.go(s, 1, FadeIn(row), GrowArrow(ra[0]), GrowArrow(ra[1]), rt=1.0)
        mp = VGroup(T("new hire = the model", 30, VIOLET), T("the note = the context window, its only memory", 30, VIOLET)).arrange(DOWN, buff=0.25).next_to(row, DOWN, buff=0.5)
        self.go(s, 2, FadeOut(gone), LaggedStart(*[FadeIn(x, shift=UP * 0.1) for x in mp], lag_ratio=0.5), rt=1.4)
        ap = T("A chat app sends the whole conversation again, on every call.", 32, GREEN).to_edge(DOWN, buff=0.6)
        self.go(s, 3, Write(ap), rt=1.2)
        self.close(s)

        # 7 · Memory has a price
        s = "cost"; self.title(7, "Memory has a price")
        hd = T("memory has a price", 38, GOLD).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(hd))
        turns = VGroup()
        for k in range(3):
            w = window([("system", BLUE, 1.2)] + [("q", GOLD, 0.5), ("a", GREEN, 0.5)] * k + [("q", GOLD, 0.5)], 6.6)
            turns.add(VGroup(T(f"turn {k + 1}", 26, DIM), w).arrange(RIGHT, buff=0.3))
        turns.arrange(DOWN, buff=0.25, aligned_edge=LEFT).shift(UP * 0.1)
        self.go(s, 1, LaggedStart(*[FadeIn(t, shift=RIGHT * 0.2) for t in turns], lag_ratio=0.6), rt=2.4)
        lc = T("a long chat costs more with each message", 30, GOLD).next_to(turns, DOWN, buff=0.35)
        self.go(s, 2, FadeIn(lc))
        acc = T("a bigger input: lower accuracy", 32, RED).move_to(lc)
        self.go(s, 3, ReplacementTransform(lc, acc))
        bud = T("A budget: send only what helps.", 36, GREEN).to_edge(DOWN, buff=0.7)
        self.go(s, 4, Write(bud))
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        q = T("Call 2 knows only what your code sends.", 36).to_edge(UP, buff=1.2)
        w = window([("system", BLUE, 1.4), ("my name is Sam", GOLD, 2.6), ("nice to meet you", GREEN, 2.6), ("what is my name?", GOLD, 2.6)], 9.8).shift(UP * 0.5)
        self.go(s, 0, Write(q), FadeIn(w), rt=1.0)
        m1 = T("the model: fixed, forgets every call", 32, GOLD).next_to(w, DOWN, buff=0.5)
        self.go(s, 1, FadeIn(m1, shift=UP * 0.1))
        m2 = T("your app: holds the memory, pays in tokens", 32, VIOLET).next_to(m1, DOWN, buff=0.35)
        self.go(s, 2, FadeIn(m2, shift=UP * 0.1))
        m3 = T("The model writes. Your code remembers.", 40, GREEN).to_edge(DOWN, buff=0.7)
        self.go(s, 3, Write(m3))
        nx = T("Next: RAG. Look it up first, then answer.", 32, DIM).move_to(DOWN * 0.8)
        self.go(s, 4, FadeOut(VGroup(q, w, m1, m2)), m3.animate.move_to(UP * 0.4), FadeIn(nx, shift=UP * 0.1), rt=1.0)
        self.close(s)
        self.until(TL["duration"])
