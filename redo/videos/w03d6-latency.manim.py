"""3Blue1Brown-style twin of "Where the time goes" (w03d6-latency), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
Latency = time to first token + output tokens one by one. OpenAI latency guide: half the output, about half the latency;
half the input, 1 to 5%. Levers: shorter output, a faster model (Haiku 5.5, effort low), stream, parallel and fewer calls, no model.
render: TIMELINE=.../w03d6-latency.timeline.json manim -r 2560,1440 --fps 30 w03d6-latency.manim.py WhereTimeGoes"""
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
           ("≈", r"$\approx$"), ("…", r"\dots{}"), ("    ", r"\quad ")]


def tex(s):
    s = "".join(TEX_ESC.get(c, c) for c in s)
    for a, b in TEX_SUB:
        s = s.replace(a, b)
    return s


def T(s, size=36, color=INK):
    return Tex(tex(s), font_size=size, color=color)


def node(label, color, w=2.3, h=0.9, size=28):
    box = RoundedRectangle(corner_radius=0.18, width=w, height=h, stroke_color=color, stroke_width=3, fill_color=color, fill_opacity=0.12)
    return VGroup(box, T(label, size)).arrange(ORIGIN)


def chain(labels, colors, w=2.6, buff=0.8):
    boxes = VGroup(*[node(t, c, w=w) for t, c in zip(labels, colors)]).arrange(RIGHT, buff=buff)
    arrows = VGroup(*[Arrow(boxes[i].get_right(), boxes[i + 1].get_left(), buff=0.06, stroke_width=3, color=DIM,
                            max_tip_length_to_length_ratio=0.3) for i in range(len(boxes) - 1)])
    return boxes, arrows

def arr(a, b, color=DIM, buff=0.1, sw=3):
    return Arrow(a.get_right(), b.get_left(), buff=buff, stroke_width=sw, color=color, max_tip_length_to_length_ratio=0.25)


def darr(a, b, color=DIM, buff=0.1, sw=3):
    return Arrow(a.get_bottom(), b.get_top(), buff=buff, stroke_width=sw, color=color, max_tip_length_to_length_ratio=0.25)


def card(head, lines, color, w=4.2, size=26, hsize=30):
    body = VGroup(T(f"<b>{head}</b>", hsize, color), *[T(l, size, INK) for l in lines]).arrange(DOWN, buff=0.16)
    box = RoundedRectangle(corner_radius=0.18, width=max(w, body.width + 0.5), height=body.height + 0.5, stroke_color=color,
                           stroke_width=3, fill_color=color, fill_opacity=0.10)
    return VGroup(box, body.move_to(box))


def numbered(items, size=30, buff=0.45, ncolor=GOLD):
    return VGroup(*[VGroup(T(f"<b>{n + 1}</b>", size + 2, ncolor), T(t, size, c)).arrange(RIGHT, buff=0.35)
                    for n, (t, c) in enumerate(items)]).arrange(DOWN, buff=buff, aligned_edge=LEFT)


def toks(pieces, color, size=26, h=0.6, pad=0.25, buff=0.08):
    out = VGroup()
    for p in pieces:
        t = Tex(p[1:], font_size=size, color=INK) if p.startswith("!") else (T(p, size) if p else T(" ", size))
        w = max(0.45, t.width + pad)
        box = Rectangle(width=w, height=h, stroke_color=color, stroke_width=2.5, fill_color=color, fill_opacity=0.18)
        out.add(VGroup(box, t.move_to(box)))
    return out.arrange(RIGHT, buff=buff)


def barchart(vals, labels, colors, unit=1.0, w=1.1, buff=0.9, size=26):
    bars = VGroup(*[Rectangle(width=w, height=max(0.02, v * unit), stroke_width=0, fill_color=c, fill_opacity=0.85)
                    for v, c in zip(vals, colors)]).arrange(RIGHT, buff=buff, aligned_edge=DOWN)
    labs = VGroup(*[T(l, size, INK).next_to(b, DOWN, buff=0.2) for l, b in zip(labels, bars)])
    return bars, labs


def strike(m, color=RED):
    return Line(m.get_left() + LEFT * 0.1, m.get_right() + RIGHT * 0.1, color=color, stroke_width=5)



def code(lines, size=22, w=None, color=DIM):
    """monospace lines in a box; a line is text or (text, color)"""
    ls = [(l, INK) if isinstance(l, str) else l for l in lines]
    body = VGroup(*[T(f"<tt>{t.lstrip(' ')}</tt>", size, c) for t, c in ls]).arrange(DOWN, aligned_edge=LEFT, buff=0.14)
    cw = T("<tt>" + "M" * 20 + "</tt>", size).width / 20  # monospace: one character
    for (t, _), m in zip(ls, body):
        m.shift(RIGHT * cw * (len(t) - len(t.lstrip(' '))))
    box = RoundedRectangle(corner_radius=0.12, width=max(w or 0, body.width + 0.5), height=body.height + 0.4, stroke_color=color,
                           stroke_width=2, fill_color=INK, fill_opacity=0.04)
    return VGroup(box, body.move_to(box))


def maprows(pairs, size=24, buff=0.6, ca=GOLD, cb=BLUE, cols=None):
    rows = VGroup(*[VGroup(T(x, size, ca), MathTex(r"\rightarrow", color=DIM), T(y, size, cb)).arrange(RIGHT, buff=0.22) for x, y in pairs])
    if cols:
        return rows.arrange_in_grid(cols=cols, buff=(buff, 0.25), col_alignments="l" * cols)
    return rows.arrange(RIGHT, buff=buff)
def timebar(ttft, out, unit=0.9, h=0.5):
    a = Rectangle(width=ttft * unit, height=h, stroke_width=0, fill_color=BLUE, fill_opacity=0.75)
    b = Rectangle(width=out * unit, height=h, stroke_width=0, fill_color=GOLD, fill_opacity=0.75)
    return VGroup(a, b).arrange(RIGHT, buff=0)


class WhereTimeGoes(Scene):
    def until(self, t):
        dt = t - self.renderer.time
        if dt > 1e-3:
            self.wait(dt)

    def line(self, sid, k):
        return SC[sid]["lines"][k]["start"]

    def go(self, sid, k, *anims, rt=0.8):
        self.until(self.line(sid, k))
        if anims:
            self.play(*anims, run_time=rt)

    def mid(self, sid, k, frac, *anims, rt=0.5):  # an animation part way through line k
        ln = SC[sid]["lines"][k]
        self.until(ln["start"] + frac * (ln["end"] - ln["start"]))
        self.play(*anims, run_time=rt)

    def close(self, sid):
        self.until(SC[sid]["end"] - 0.55)
        if self.mobjects:
            self.play(*[FadeOut(m) for m in self.mobjects], run_time=0.45)
        self.until(SC[sid]["end"])

    def title(self, n, text):
        self.add(T(f"<b>{n}</b>    {text}", 28, DIM).to_corner(UL, buff=0.45))

    def construct(self):
        # 1 · Which half to cut?
        s = "ask"; self.title(1, "Which half to cut?")
        a = VGroup(T("cut the input in half?", 28, BLUE), T("or cut the output in half?", 28, GOLD)).arrange(RIGHT, buff=1.2).shift(UP * 1.0)
        self.go(s, 0, FadeIn(a[0]), rt=0.4)
        self.mid(s, 0, 0.5, FadeIn(a[1]), rt=0.4)
        q = T("Which cut makes the answer arrive sooner? Pause, and make a guess.", 26, VIOLET).shift(DOWN * 1.0)
        self.go(s, 1, Write(q), rt=0.8)
        self.close(s)

        # 2 · Two parts of the wait
        s = "parts"; self.title(2, "Two parts of the wait")
        tb = timebar(1.2, 8.0).shift(UP * 0.6)
        l1 = VGroup(T("part 1: time to first token", 22, BLUE), T("reads the input, starts to write", 20, DIM)).arrange(DOWN, buff=0.08).next_to(tb[0], UP, buff=0.3).align_to(tb, LEFT)
        self.go(s, 0, GrowFromEdge(tb[0], LEFT), FadeIn(l1), rt=0.7)
        toks_ = VGroup(*[Line(UP * 0.25, DOWN * 0.25, color=INK, stroke_width=1.5).move_to(tb[1].get_left() + RIGHT * (0.3 + 0.36 * i)) for i in range(20)])
        l2 = VGroup(T("part 2: the output, one by one", 22, GOLD), T("usually most of the time", 20, GOLD)).arrange(DOWN, buff=0.08).next_to(tb[1], DOWN, buff=0.3)
        self.go(s, 1, GrowFromEdge(tb[1], LEFT), FadeIn(toks_), FadeIn(l2), rt=1.2)
        self.close(s)

        # 3 · Back to the agency
        s = "agency"; self.title(3, "Back to the agency")
        ch = VGroup(node("Your document", BLUE, w=3.0, size=24), node("The agency", INK, w=2.6, size=24), node("The translation", GOLD, w=3.2, size=24)).arrange(RIGHT, buff=0.8).shift(UP * 1.6)
        ar = VGroup(arr(ch[0], ch[1]), arr(ch[1], ch[2]))
        rl = VGroup(T("reads it all at once: quick", 20, BLUE).next_to(ar[0], DOWN, buff=0.55), T("writes word by word: slow", 20, GOLD).next_to(ar[1], DOWN, buff=0.55))
        self.go(s, 0, FadeIn(ch), Create(ar), rt=0.7)
        self.mid(s, 0, 0.4, FadeIn(rl[0]), rt=0.4)
        self.mid(s, 0, 0.7, FadeIn(rl[1]), rt=0.4)
        sv = VGroup(T("shorter document: a bit faster", 24, BLUE), T("shorter translation: most of it", 24, GOLD)).arrange(RIGHT, buff=1.0).shift(DOWN * 0.3)
        self.go(s, 1, FadeIn(sv[0]), rt=0.4)
        self.mid(s, 1, 0.5, FadeIn(sv[1]), rt=0.4)
        mp = maprows([("reading", "time to first token"), ("writing", "the output: it sets the wait")], size=22, buff=0.8).to_edge(DOWN, buff=0.7)
        self.go(s, 2, FadeIn(mp[0]), rt=0.4)
        self.mid(s, 2, 0.5, FadeIn(mp[1]), rt=0.4)
        self.close(s)

        # 4 · The numbers
        s = "numbers"; self.title(4, "The numbers")
        h = T("The latency guide of OpenAI", 26, DIM).shift(UP * 2.4)
        base = timebar(1.2, 8.0).shift(UP * 1.2)
        bl = T("now", 20, DIM).next_to(base, LEFT, buff=0.25)
        self.go(s, 0, FadeIn(h), FadeIn(base), FadeIn(bl), rt=0.6)
        ho = timebar(1.2, 4.0).align_to(base, LEFT).shift(DOWN * 0.2)
        hol = T("half the output", 20, GOLD).next_to(ho, LEFT, buff=0.25)
        hor = T("latency: about half", 22, GREEN).next_to(ho, RIGHT, buff=0.3)
        self.go(s, 1, FadeIn(hol), GrowFromEdge(ho, LEFT), rt=0.6)
        self.mid(s, 1, 0.55, FadeIn(hor), rt=0.4)
        hi = timebar(1.1, 8.0).align_to(base, LEFT).shift(DOWN * 1.4)
        hil = T("half the input", 20, BLUE).next_to(hi, LEFT, buff=0.25)
        hir = T("a gain of only 1 to 5%", 22, RED).next_to(hi, DOWN, buff=0.2)
        self.go(s, 2, FadeIn(hil), GrowFromEdge(hi, LEFT), FadeIn(hir), rt=0.7)
        self.close(s)

        # 5 · The levers, in order
        s = "levers"; self.title(5, "The levers, in order")
        rows = numbered([("shorter output: ask for sentences, not words", GOLD), ("a faster model for easy work: Haiku 5.5, effort low", BLUE),
                         ("stream: the user reads while the rest is written", GREEN), ("independent calls in parallel; fewer calls overall", VIOLET),
                         ("no model at all: a regex or an SQL query is faster", INK)], size=24, buff=0.32).shift(DOWN * 0.1)
        for i in range(5):
            self.go(s, i, FadeIn(rows[i], shift=RIGHT * 0.2), rt=0.5)
        self.close(s)

        # 6 · max_tokens is a blunt cap
        s = "cap"; self.title(6, "max_tokens is a blunt cap")
        c = code(["max_tokens=40"], size=28).shift(UP * 2.0)
        q = T("A short answer? Right?", 26, VIOLET).next_to(c, DOWN, buff=0.25)
        self.go(s, 0, FadeIn(c), rt=0.4)
        self.mid(s, 0, 0.6, FadeIn(q), rt=0.4)
        cut = VGroup(T("“Late fees can be removed when the acco”", 26, INK), T("[cut]", 22, RED)).arrange(RIGHT, buff=0.2).shift(DOWN * 0.1)
        cl = T("cut in the middle of a word", 22, RED).next_to(cut, DOWN, buff=0.2)
        self.go(s, 1, FadeIn(cut), FadeIn(cl), rt=0.6)
        g = VGroup(T("A guard against runaway output", 26, GOLD), T("Set the length that you want in the prompt", 26, GREEN)).arrange(DOWN, buff=0.2).shift(DOWN * 2.0)
        self.go(s, 2, FadeIn(g[0]), rt=0.4)
        self.mid(s, 2, 0.45, FadeIn(g[1]), rt=0.4)
        self.close(s)

        # 7 · Measure your own
        s = "measure"; self.title(7, "Measure your own")
        a = VGroup(T("no time to first token numbers for each model", 26, RED), T("from either provider", 24, RED)).arrange(DOWN, buff=0.12).shift(UP * 1.6)
        self.go(s, 0, FadeIn(a), rt=0.6)
        m = T("Measure with your own prompts", 28, INK).shift(DOWN * 0.1)
        lg = code([("log: time to first token", BLUE), ("log: total time", GOLD)], size=24).shift(DOWN * 1.5)
        self.go(s, 1, FadeIn(m), rt=0.4)
        self.mid(s, 1, 0.45, FadeIn(lg), rt=0.5)
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        a = T("Half the output: about half the wait", 30, GOLD).shift(UP * 1.0)
        tb = timebar(1.2, 4.0).next_to(a, DOWN, buff=0.4)
        self.go(s, 0, Write(a), FadeIn(tb), rt=0.7)
        b = VGroup(T("Output drives the wait.", 30, INK), T("Cut the output first, then reach for the other levers.", 26, GREEN)).arrange(DOWN, buff=0.2).shift(DOWN * 1.4)
        self.go(s, 1, FadeIn(b), rt=0.6)
        self.close(s)
