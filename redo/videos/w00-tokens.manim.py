"""3Blue1Brown-style twin of "How a model writes, one token at a time" (w00-tokens), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
render: TIMELINE=.../w00-tokens.timeline.json manim -r 2560,1440 --fps 30 w00-tokens.manim.py OneTokenAtATime"""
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
           ("“", "``"), ("”", "''"), ("’", "'"), ("→", r"$\rightarrow$"), ("·", r"$\cdot$"), ("≈", r"$\approx$"),
           ("¾", r"$\frac{3}{4}$"), ("✓", r"$\checkmark$"), ("✗", r"$\times$"), ("    ", r"\quad ")]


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


def words(ws, color=INK, size=36):  # a reply as separate words, so they can appear one by one
    return VGroup(*[T(w, size, color) for w in ws]).arrange(RIGHT, buff=0.18, aligned_edge=DOWN)


def bars(data, color=BLUE, unit=12.0, x0=0.0, step=1.5, base=-1.2, tags=None):  # data: [(label, p)], p in percent
    g = VGroup()
    for i, (lab, p) in enumerate(data):
        r = Rectangle(width=0.9, height=max(0.04, p / unit), stroke_color=color, fill_color=color, fill_opacity=0.35)
        r.move_to([x0 + i * step, base + max(0.04, p / unit) / 2, 0])
        t = T(tags[i] if tags else f"{p}%", 26, DIM).next_to(r, UP, buff=0.1)
        g.add(VGroup(r, T(lab, 28).next_to(r, DOWN, buff=0.15), t))
    return g


class OneTokenAtATime(Scene):
    def until(self, t):
        dt = t - self.renderer.time
        if dt > 1e-3:
            self.wait(dt)

    def line(self, sid, k):
        return SC[sid]["lines"][k]["start"]

    def at(self, sid, k, f):  # a moment inside line k: f of the way to the next line (or the scene end)
        L = SC[sid]["lines"]; a = L[k]["start"]; b = L[k + 1]["start"] if k + 1 < len(L) else SC[sid]["end"]
        return a + (b - a) * f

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

    def construct(self):
        # 1 · The question
        s = "ask"; self.title(1, "The question")
        q = T("``Your bill is due on the''", 40, VIOLET).shift(UP * 1.2)
        self.go(s, 0, Write(q), rt=1.0)
        r1 = words(["15th", "of", "each", "month."], GREEN).next_to(q, DOWN, buff=0.7)
        self.go(s, 1, LaggedStart(*[FadeIn(w, shift=UP * 0.1) for w in r1], lag_ratio=0.6), rt=1.8)
        lab = T("word by word", 28, DIM).next_to(r1, DOWN, buff=0.35)
        self.play(FadeIn(lab), run_time=0.4)
        r2 = words(["1st", "of", "the", "month."], GOLD).move_to(r1)
        self.until(self.at(s, 1, 0.5))
        self.play(FadeOut(r1), run_time=0.3)
        self.play(LaggedStart(*[FadeIn(w, shift=UP * 0.1) for w in r2], lag_ratio=0.6), run_time=1.8)
        diff = T("the same question, a different reply", 30, RED).move_to(lab)
        self.play(ReplacementTransform(lab, diff), run_time=0.5)
        why = T("Why word by word? Why a different reply?", 38).to_edge(DOWN, buff=0.9)
        self.go(s, 2, Write(why), rt=1.0)
        self.close(s)

        # 2 · Tokens, not words
        s = "tokens"; self.title(2, "Tokens, not words")
        hd = T("you read words; the model reads tokens", 36).to_edge(UP, buff=1.2)
        w1 = T("payment", 40, GOLD).shift(LEFT * 3.2 + UP * 0.6)
        self.go(s, 0, FadeIn(hd), FadeIn(w1))
        t1 = node("payment", VIOLET, w=2.4).shift(RIGHT * 2.2 + UP * 0.6)
        a1 = arrow(w1, t1)
        c1 = T("1 token", 28, DIM).next_to(t1, DOWN, buff=0.2)
        self.go(s, 1, GrowArrow(a1), FadeIn(t1), FadeIn(c1))
        w2 = T("autopayment", 40, GOLD).shift(LEFT * 3.2 + DOWN * 1.1)
        t2 = VGroup(node("auto", VIOLET, w=1.6), node("payment", VIOLET, w=2.4)).arrange(RIGHT, buff=0.12).shift(RIGHT * 2.6 + DOWN * 1.1)
        a2 = arrow(w2, t2)
        c2 = T("2 tokens", 28, DIM).next_to(t2, DOWN, buff=0.2)
        self.until(self.at(s, 1, 0.5))
        self.play(FadeIn(w2), GrowArrow(a2), FadeIn(t2), FadeIn(c2), run_time=0.9)
        rule = T("1 token ≈ 4 characters ≈ ¾ of a word", 34, GREEN).to_edge(DOWN, buff=1.1)
        self.go(s, 2, Write(rule), rt=1.2)
        hund = T("100 tokens ≈ 75 words", 30, DIM).next_to(rule, DOWN, buff=0.3)
        self.play(FadeIn(hund), run_time=0.6)
        self.close(s)

        # 3 · A small test
        s = "letters"; self.title(3, "A small test")
        q = T("``How many r's are in strawberry?''", 38, VIOLET).shift(UP * 1.6)
        self.go(s, 0, Write(q), rt=1.0)
        a = T("``Two.''    ✗", 38, RED).next_to(q, DOWN, buff=0.6)
        self.go(s, 1, FadeIn(a, shift=UP * 0.1))
        why = T("the model sees tokens, not letters", 32, GOLD).next_to(a, DOWN, buff=0.6)
        self.go(s, 2, FadeIn(why))
        code = T("<tt>word.count(\"r\")</tt>    →    3, every time    ✓", 34, GREEN).to_edge(DOWN, buff=1.0)
        self.go(s, 3, Write(code), rt=1.2)
        self.close(s)

        # 4 · One token per turn
        s = "loop"; self.title(4, "One token per turn")
        hd = T("a fixed math function, run in a loop", 36).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(hd))
        txt = T("Your bill is due on the", 36, VIOLET).shift(LEFT * 3.4 + UP * 0.2)
        steps = VGroup(*[T(x, 28, DIM) for x in ["1 · read the tokens so far", "2 · score every next token", "3 · pick one, add it, go again", "4 · stop at the stop token"]])
        steps.arrange(DOWN, aligned_edge=LEFT, buff=0.22).to_corner(DL, buff=0.7)
        self.go(s, 1, FadeIn(txt), FadeIn(steps), steps[0].animate.set_color(GREEN))
        bs = bars([("15th", 30), ("1st", 20), ("last", 8)], x0=1.6, base=-1.0)
        self.until(self.at(s, 1, 0.45))
        self.play(steps[0].animate.set_color(DIM), steps[1].animate.set_color(GREEN), LaggedStart(*[GrowFromEdge(b, DOWN) for b in bs], lag_ratio=0.3), run_time=1.2)
        self.go(s, 2, Indicate(bs, color=GOLD), rt=0.8)
        new = T("15th", 36, GREEN).next_to(txt, RIGHT, buff=0.18)
        self.go(s, 3, steps[1].animate.set_color(DIM), steps[2].animate.set_color(GREEN), bs[0][0].animate.set_fill(GREEN, 0.6).set_stroke(GREEN), TransformFromCopy(bs[0][1], new), rt=1.0)
        stop = node("stop", RED, w=1.3, h=0.7, size=26).next_to(new, RIGHT, buff=0.25)
        self.go(s, 4, steps[2].animate.set_color(DIM), steps[3].animate.set_color(RED), FadeIn(stop, shift=LEFT * 0.2))
        nm = T("This loop: next-token prediction.", 34, GREEN).to_edge(DOWN, buff=0.5).shift(RIGHT * 2.2)
        self.until(self.at(s, 4, 0.55))
        self.play(Write(nm), run_time=1.0)
        self.close(s)

        # 5 · A raffle for each token
        s = "draw"; self.title(5, "A raffle for each token")
        hd = T("the pick hides a choice: a raffle", 36).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(hd))
        tk = bars([("15th", 30), ("1st", 20), ("last", 8)], color=GOLD, x0=-2.6, base=-1.2, tags=["30 tickets", "20 tickets", "8 tickets"])
        self.go(s, 1, LaggedStart(*[GrowFromEdge(b, DOWN) for b in tk], lag_ratio=0.3), rt=1.4)
        draw = T("draw:", 32, DIM).shift(RIGHT * 2.6 + UP * 0.6)
        self.go(s, 2, FadeIn(draw))
        shown = None
        for i, p in enumerate([0, 0, 1, 0, 2, 0]):
            res = T(["15th", "1st", "last"][p], 36, GREEN if p == 0 else GOLD).next_to(draw, RIGHT, buff=0.3)
            ring = SurroundingRectangle(tk[p][0], color=GREEN, buff=0.08)
            self.play(*( [FadeOut(shown)] if shown else []), FadeIn(res), Create(ring), run_time=0.35)
            self.play(FadeOut(ring), run_time=0.3)
            shown = res
            if self.renderer.time > self.line(s, 3) - 1.0:
                break
        nw = T("likely tokens win more often, not always", 28, VIOLET).next_to(draw, DOWN, buff=0.5).shift(RIGHT * 0.8)
        self.play(FadeIn(nw), run_time=0.5)
        mp = VGroup(T("tickets = the probabilities", 30, VIOLET), T("the draw = the pick", 30, VIOLET)).arrange(DOWN, buff=0.25).move_to(nw).shift(DOWN * 0.2)
        self.go(s, 3, FadeOut(nw), LaggedStart(*[FadeIn(x, shift=UP * 0.1) for x in mp], lag_ratio=0.5), rt=1.2)
        sm = T("The draw has a name: sampling.", 36, GREEN).to_edge(DOWN, buff=0.55)
        self.until(min(self.at(s, 3, 0.62), SC[s]["end"] - 1.65 - 1.0))  # drawn by the end - 1.6 s
        self.play(Write(sm), run_time=1.0)
        self.close(s)

        # 6 · Temperature
        s = "temp"; self.title(6, "Temperature")
        hd = T("temperature: how adventurous the draw is", 36).to_edge(UP, buff=1.2)
        dial = NumberLine(x_range=[0, 1, 0.25], length=4.0, color=DIM, include_ticks=True).shift(LEFT * 3.6 + DOWN * 0.4)
        dl = VGroup(T("0", 24, DIM).next_to(dial.n2p(0), DOWN), T("high", 24, DIM).next_to(dial.n2p(1), DOWN), T("temperature", 28).next_to(dial, UP, buff=0.4))
        dot = Dot(dial.n2p(0.45), color=GOLD, radius=0.12)

        def shape(ps, keep=3):
            return bars([("15th", ps[0]), ("1st", ps[1]), ("last", ps[2])], x0=1.4, base=-1.4, tags=["", "", ""]).set_opacity(1)
        bs = shape([30, 20, 8])
        self.go(s, 0, Write(hd), Create(dial), FadeIn(dl), FadeIn(dot), FadeIn(bs), rt=1.0)
        lo = shape([62, 12, 3]); hi = shape([22, 19, 16])
        note = T("low: sticks to the likely tokens", 28, VIOLET).to_edge(DOWN, buff=0.7)
        self.go(s, 1, dot.animate.move_to(dial.n2p(0.12)), Transform(bs, lo), FadeIn(note), rt=0.9)
        note2 = T("high: more variety", 28, GOLD).move_to(note)
        self.until(self.at(s, 1, 0.5))
        self.play(dot.animate.move_to(dial.n2p(0.88)), Transform(bs, hi), ReplacementTransform(note, note2), run_time=0.9)
        zero = shape([30, 20, 8]); zero[1].set_opacity(0.25); zero[2].set_opacity(0.25); zero[0][0].set_fill(GREEN, 0.6).set_stroke(GREEN)
        note3 = T("temperature 0: always the top token", 28, GREEN).move_to(note2)
        self.go(s, 2, dot.animate.move_to(dial.n2p(0)), Transform(bs, zero), ReplacementTransform(note2, note3), rt=0.9)
        ill = T("bar heights: an illustration", 22, DIM).next_to(bs, UP, buff=0.3)
        self.add(ill)
        qq = T("So: the same answer every time?", 36).next_to(note3, UP, buff=0.35)
        self.go(s, 3, Write(qq))
        self.close(s)

        # 7 · Temperature 0, still not the same
        s = "batch"; self.title(7, "Temperature 0, still not the same")
        hd = T("one prompt, 1,000 runs, temperature 0", 36).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(hd))
        trunk = Line(LEFT * 5 + UP * 0.6, LEFT * 0.6 + UP * 0.6, color=VIOLET, stroke_width=8)
        tl = T("the first 102 tokens: the same", 26, VIOLET).next_to(trunk, UP, buff=0.2)
        branches = VGroup(*[Line(trunk.get_end(), trunk.get_end() + RIGHT * 3.4 + UP * dy, color=GOLD, stroke_width=4) for dy in (1.2, 0.6, 0.0, -0.6, -1.2)])
        bl = T("80 different completions", 30, RED).next_to(branches, RIGHT, buff=0.3)
        self.go(s, 1, Create(trunk), FadeIn(tl), rt=1.0)
        self.until(self.at(s, 1, 0.5))
        self.play(LaggedStart(*[Create(b) for b in branches], lag_ratio=0.15), FadeIn(bl), run_time=1.2)
        grp = VGroup(trunk, tl, branches, bl)
        sm = T("80 completions from 1 prompt; the same first 102 tokens", 26, DIM).next_to(hd, DOWN, buff=0.25)
        you, oth = node("your request", BLUE, w=2.7), node("other people", BLUE, w=2.7)
        srv = node("the server: one batch", GOLD, w=3.6)
        col = VGroup(you, oth).arrange(DOWN, buff=0.4).shift(LEFT * 3.4 + DOWN * 0.3)
        srv.shift(RIGHT * 1.6 + DOWN * 0.3)
        ar = VGroup(arrow(you, srv), arrow(oth, srv))
        self.go(s, 2, ReplacementTransform(grp, sm), FadeIn(col), GrowArrow(ar[0]), GrowArrow(ar[1]), FadeIn(srv), rt=1.2)
        m1 = T("a new group size: a new order of math", 28, GOLD).next_to(srv, DOWN, buff=0.5)
        self.go(s, 3, FadeIn(m1))
        m2 = T("one token flips; the rest follows", 28, RED).next_to(m1, DOWN, buff=0.25)
        self.until(self.at(s, 3, 0.55))
        self.play(FadeIn(m2), run_time=0.6)
        wt = T("Write tests that allow for variation.", 36, GREEN).to_edge(DOWN, buff=0.5)
        self.go(s, 4, Write(wt))
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        q = T("Back to our two questions.", 36).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(q))
        m1 = T("word by word: the model writes one token per turn", 32, GOLD).shift(UP * 0.5)
        self.go(s, 1, FadeIn(m1, shift=UP * 0.1))
        m2 = T("a new reply: the app draws each token", 32, VIOLET).next_to(m1, DOWN, buff=0.4)
        m3 = T("temperature 0: still not fully repeatable on a hosted model", 28, RED).next_to(m2, DOWN, buff=0.3)
        self.go(s, 2, FadeIn(m2, shift=UP * 0.1))
        self.until(self.at(s, 2, 0.5))
        self.play(FadeIn(m3, shift=UP * 0.1), run_time=0.6)
        m4 = T("One token per turn. One draw per token.", 40, GREEN).to_edge(DOWN, buff=0.7)
        self.go(s, 3, Write(m4))
        nx = T("Next: why the model forgets you.", 32, DIM).move_to(DOWN * 0.8)
        self.go(s, 4, FadeOut(VGroup(q, m1, m2, m3)), m4.animate.move_to(UP * 0.4), FadeIn(nx, shift=UP * 0.1), rt=1.0)
        self.close(s)
        self.until(TL["duration"])
