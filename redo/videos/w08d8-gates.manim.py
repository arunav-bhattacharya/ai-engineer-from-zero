"""3Blue1Brown-style twin of "Evidence, limits and citations" (w08d8-gates), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
Google Research sufficient context: one model's wrong answers 10.2 percent with no context, 66.1 percent with insufficient context. Limits: 6 Claude calls, 4 doc searches, 30,000 run tokens.
render: TIMELINE=.../w08d8-gates.timeline.json manim -r 2560,1440 --fps 30 w08d8-gates.manim.py EvidenceGates"""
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


def arr(a, b, color=DIM, buff=0.1):  # left to right, a box edge to a box edge
    return Arrow(a.get_right(), b.get_left(), buff=buff, stroke_width=3, color=color, max_tip_length_to_length_ratio=0.25)


def chain(labels, colors, w=2.6, buff=0.8, h=0.9, size=28):
    boxes = VGroup(*[node(t, c, w=w, h=h, size=size) for t, c in zip(labels, colors)]).arrange(RIGHT, buff=buff)
    arrows = VGroup(*[arr(boxes[i], boxes[i + 1]) for i in range(len(boxes) - 1)])
    return boxes, arrows


def code(lines, size=24, color=INK, w=None):  # a code card: <tt> lines in a dark box, leading spaces kept as indents
    cw = T("<tt>mmmmmmmmmm</tt>", size).width / 10
    body = VGroup(*[T(f"<tt>{l.strip()}</tt>" if l.strip() else "<tt>.</tt>", size, color) for l in lines]).arrange(DOWN, buff=0.14, aligned_edge=LEFT)
    for m, l in zip(body, lines):
        if not l.strip():
            m.set_opacity(0)
        m.shift(RIGHT * cw * (len(l) - len(l.lstrip())))
    box = RoundedRectangle(corner_radius=0.15, width=(w or body.width + 0.6), height=body.height + 0.5, stroke_color=DIM, stroke_width=2, fill_color="#1a1c22", fill_opacity=1)
    return VGroup(box, body.move_to(box))


def rows(items, size=30, buff=0.35):  # [(text, color)] as a left aligned list
    return VGroup(*[T(t, size, c) for t, c in items]).arrange(DOWN, buff=buff, aligned_edge=LEFT)


def bar_chart(vals, labels, colors, unit=0.22, w=1.1, buff=0.9, size=26):  # bars grow from one base line
    bars = VGroup(*[Rectangle(width=w, height=max(0.02, unit * v), stroke_width=0, fill_color=c, fill_opacity=0.85) for v, c in zip(vals, colors)])
    bars.arrange(RIGHT, buff=buff, aligned_edge=DOWN)
    labs = VGroup(*[T(l, size, c).next_to(b, DOWN, buff=0.2) for l, b, c in zip(labels, bars, colors)])
    return bars, labs


def strike(m, color=RED):  # a line through a word: it stays readable
    return Line(m.get_left() + LEFT * 0.1, m.get_right() + RIGHT * 0.1, color=color, stroke_width=5)


class EvidenceGates(Scene):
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

    def travel(self, a, color=GOLD, rt=0.9):  # a dot along an arrow
        d = Dot(a.get_start(), radius=0.09, color=color)
        self.add(d)
        self.play(MoveAlongPath(d, Line(a.get_start(), a.get_end())), run_time=rt)
        self.remove(d)

    def construct(self):
        # 1 · Enough evidence?
        s = "pickup"; self.title(1, "Enough evidence?")
        a = node("agent: “I am done”", VIOLET, w=4.0).shift(LEFT * 3.4 + UP * 1.0)
        early = T("can be too early", 28, RED).next_to(a, DOWN, buff=0.25)
        self.go(s, 0, FadeIn(a), rt=0.5)
        self.mid(s, 0, 0.6, FadeIn(early), rt=0.4)
        ck = node("checker", GOLD, w=2.4).shift(RIGHT * 3.2 + UP * 1.0)
        q = T("Does the evidence hold everything needed to answer?", 30, GOLD).shift(DOWN * 0.8)
        sc = T("sufficient context", 34, GREEN).next_to(q, DOWN, buff=0.4)
        self.go(s, 1, GrowArrow(arr(a, ck)), FadeIn(ck), rt=0.6)
        self.mid(s, 1, 0.3, FadeIn(q), rt=0.6)
        self.mid(s, 1, 0.75, FadeIn(sc), rt=0.5)
        self.close(s)

        # 2 · Short context, more guessing
        s = "google"; self.title(2, "Short context, more guessing")
        h = T("Google Research: models rarely admit that they do not know", 28, DIM).shift(UP * 2.2)
        self.go(s, 0, FadeIn(h), rt=0.6)
        bars, labs = bar_chart([10.2, 66.1], ["no context: 10.2%", "insufficient context: 66.1%"], [GOLD, RED], unit=0.045, w=1.6, buff=3.0, size=28)
        VGroup(bars, labs).shift(DOWN * 0.8)
        wl = T("wrong answers, one model", 26, DIM).next_to(bars, UP, buff=0.4).shift(UP * 0.0)
        self.go(s, 1, FadeIn(wl), GrowFromEdge(bars[0], DOWN), FadeIn(labs[0]), rt=0.6)
        self.mid(s, 1, 0.5, GrowFromEdge(bars[1], DOWN), FadeIn(labs[1]), rt=0.8)
        self.close(s)

        # 3 · A colleague checks the books
        s = "colleague"; self.title(3, "A colleague checks the books")
        lb = node("librarian", BLUE, w=2.4).shift(LEFT * 4.2 + UP * 0.8)
        bk = VGroup(*[Rectangle(width=0.5, height=1.4, stroke_color=INK, stroke_width=2, fill_color=c, fill_opacity=0.4) for c in [BLUE, GREEN, GOLD]]).arrange(RIGHT, buff=0.1).shift(LEFT * 0.6 + UP * 0.8)
        cl = node("colleague", GOLD, w=2.4).shift(RIGHT * 3.2 + UP * 0.8)
        self.go(s, 0, FadeIn(lb), FadeIn(bk), rt=0.6)
        qq = T("“Do these books answer all of it?”", 28, GOLD).next_to(cl, DOWN, buff=0.3)
        self.mid(s, 0, 0.5, FadeIn(cl), FadeIn(qq), rt=0.6)
        mp = rows([("colleague = the checker", VIOLET), ("open books = the evidence", VIOLET)], 28, 0.2).to_edge(DOWN, buff=0.6)
        self.go(s, 1, FadeIn(mp), rt=0.6)
        self.close(s)

        # 4 · YES, or NO plus what is missing
        s = "verdict"; self.title(4, "YES, or NO plus what is missing")
        ck = node("checker", GOLD, w=2.4).shift(LEFT * 4.2)
        y = node("YES: the reply leaves", GREEN, w=4.0).shift(RIGHT * 1.6 + UP * 1.2)
        n1 = node("NO + what is missing: one more round", GOLD, w=6.0, h=0.8, size=24).shift(RIGHT * 2.6)
        n2 = node("second NO: refuse", RED, w=3.6).shift(RIGHT * 1.4 + DOWN * 1.3)
        self.go(s, 0, FadeIn(ck), GrowArrow(Arrow(ck.get_right(), y.get_left(), buff=0.1, color=DIM, stroke_width=3)), FadeIn(y), rt=0.7)
        self.go(s, 1, GrowArrow(arr(ck, n1)), FadeIn(n1), rt=0.6)
        self.mid(s, 1, 0.55, GrowArrow(Arrow(ck.get_right(), n2.get_left(), buff=0.1, color=DIM, stroke_width=3)), FadeIn(n2), rt=0.6)
        self.close(s)

        # 5 · The checker can be wrong
        s = "wrong"; self.title(5, "The checker can be wrong")
        m = T("The checker is a model too.", 34, INK).shift(UP * 1.0)
        r = rows([("one retry only", GOLD), ("count its calls in your cost", GOLD)], 30, 0.3).shift(DOWN * 0.6)
        self.go(s, 0, FadeIn(m), rt=0.5)
        self.mid(s, 0, 0.45, FadeIn(r), rt=0.6)
        self.close(s)

        # 6 · Three hard limits
        s = "limits"; self.title(6, "Three hard limits")
        lm = VGroup(*[VGroup(T(a_, 30, GOLD), T(b_, 28, INK)).arrange(DOWN, buff=0.2) for a_, b_ in
                      [("max steps", "6 Claude calls"), ("max searches", "4 doc searches"), ("max run tokens", "30,000 per question")]]).arrange(RIGHT, buff=1.2).shift(UP * 0.6)
        self.go(s, 0, FadeIn(lm[0]), rt=0.5)
        self.mid(s, 0, 0.55, FadeIn(lm[1]), rt=0.5)
        self.go(s, 1, FadeIn(lm[2]), rt=0.5)
        hit = T("a limit is hit: sorry, and a pointer to a person", 30, RED).shift(DOWN * 1.3)
        self.mid(s, 1, 0.55, FadeIn(hit), rt=0.5)
        self.close(s)

        # 7 · Citations that work
        s = "ids"; self.title(7, "Citations that work")
        r = code(["failed_payments.md#1", "fees.md#3", "retries.md#2"], 26).shift(LEFT * 3.4 + UP * 0.8)
        rl = T("every result carries its chunk ID", 26, DIM).next_to(r, DOWN, buff=0.3)
        seen = node("seen: every chunk the agent saw", BLUE, w=5.0).shift(RIGHT * 2.8 + UP * 0.8)
        self.go(s, 0, FadeIn(r), FadeIn(rl), rt=0.6)
        self.mid(s, 0, 0.65, GrowArrow(arr(r, seen)), FadeIn(seen), rt=0.6)
        g = T("citation gate: each cited ID must be one that the agent saw", 30, GREEN).shift(DOWN * 1.5)
        self.go(s, 1, FadeIn(g), rt=0.6)
        self.close(s)

        # 8 · A citation it never saw
        s = "refuse"; self.title(8, "A citation it never saw")
        d = code(["draft cites: late_fees.md#9"], 28).shift(LEFT * 3.0 + UP * 1.0)
        ns = T("never seen", 28, RED).next_to(d, DOWN, buff=0.25)
        rf = node("the refusal sentence", RED, w=4.0).shift(RIGHT * 3.2 + UP * 1.0)
        self.go(s, 0, FadeIn(d), rt=0.5)
        self.mid(s, 0, 0.4, FadeIn(ns), rt=0.4)
        self.mid(s, 0, 0.6, GrowArrow(arr(d, rf)), FadeIn(rf), rt=0.6)
        nc = T("no checker call", 26, DIM).next_to(rf, DOWN, buff=0.25)
        self.mid(s, 0, 0.8, FadeIn(nc), rt=0.4)
        same = T("no citation and no account lookup: the same refusal", 28, GOLD).shift(DOWN * 1.4)
        self.go(s, 1, FadeIn(same), rt=0.6)
        self.close(s)

        # 9 · The same shape as before
        s = "evals"; self.title(9, "The same shape as before")
        c = code(["ask_agent(q) -> text, hits, steps"], 30).shift(UP * 0.8)
        e = T("hits keep their shape: your existing evals still work", 30, GREEN).shift(DOWN * 0.7)
        self.go(s, 0, FadeIn(c), rt=0.6)
        self.mid(s, 0, 0.5, FadeIn(e), rt=0.6)
        self.close(s)

        # 10 · The moral
        s = "moral"; self.title(10, "The moral")
        it = rows([("check for enough evidence before a reply leaves", GREEN), ("bound every run with three limits", GOLD), ("accept only citations that the agent saw", BLUE)], 32, 0.4).shift(UP * 0.5)
        self.go(s, 0, LaggedStart(*[FadeIn(x, shift=RIGHT * 0.2) for x in it], lag_ratio=0.7), rt=2.4)
        n = T("Next: does the agent beat the pipeline?", 28, GOLD).to_edge(DOWN, buff=0.6)
        self.go(s, 1, FadeIn(n), rt=0.5)
        self.close(s)
