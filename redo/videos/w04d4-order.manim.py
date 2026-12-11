"""3Blue1Brown-style twin of "Order matters, for the answer and the bill" (w04d4-order), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
render: TIMELINE=.../w04d4-order.timeline.json manim -r 2560,1440 --fps 30 w04d4-order.manim.py OrderMatters"""
import json, os
from manim import *

TL = json.load(open(os.environ["TIMELINE"]))
SC = {s["id"]: s for s in TL["scenes"]}
BG, INK, DIM = "#0f1013", "#ece6da", "#6b6f7a"
BLUE, GREEN, RED, GOLD, VIOLET = "#58c4dd", "#83c167", "#fc6255", "#f0c674", "#b294f0"
config.background_color = BG

# Scripts write plain text with a little markup; tex() turns it into LaTeX, so "$142.50" stays a price, not math.
TEX_ESC = {"\\": r"\textbackslash{}", "&": r"\&", "%": r"\%", "$": r"\$", "#": r"\#", "_": r"\_",
           "{": r"\{", "}": r"\}", "~": r"\textasciitilde{}", "^": r"\textasciicircum{}"}
TEX_SUB = [("<b>", r"\textbf{"), ("</b>", "}"), ("<i>", r"\emph{"), ("</i>", "}"), ("<tt>", r"\texttt{"), ("</tt>", "}"),
           ("“", "``"), ("”", "''"), ("’", "'"), ("→", r"$\rightarrow$"), ("←", r"$\leftarrow$"), ("⇒", r"$\Rightarrow$"),
           ("×", r"$\times$"), ("·", r"$\cdot$"), ("≈", r"$\approx$"), ("≠", r"$\neq$"), ("≤", r"$\leq$"), ("≥", r"$\geq$"), ("…", r"\dots{}"),
           ("✓", r"$\checkmark$"), ("✗", r"$\times$"), ("    ", r"\quad "), ("\x01", r"\textless{}"), ("\x02", r"\textgreater{}")]
MAXW = 13.0  # the frame is 14.2 wide: a long line shrinks to fit


def tex(s):
    s = s.replace("&lt;", "\x01").replace("&gt;", "\x02")  # angle brackets as text, after the escapes
    s = "".join(TEX_ESC.get(c, c) for c in s)
    for a, b in TEX_SUB:
        s = s.replace(a, b)
    return s


def T(s, size=36, color=INK):
    m = Tex(tex(s), font_size=size, color=color)
    if m.width > MAXW:
        m.scale_to_fit_width(MAXW)
    return m


def node(label, color, w=2.3, h=0.9, size=28):
    t = T(label, size)
    w = max(w, t.width + 0.4)
    box = RoundedRectangle(corner_radius=0.18, width=w, height=h, stroke_color=color, stroke_width=3, fill_color=color, fill_opacity=0.12)
    return VGroup(box, t).arrange(ORIGIN)


def arrow(a, b, color=DIM, buff=0.12, sw=3):
    if abs(a.get_x() - b.get_x()) >= abs(a.get_y() - b.get_y()):
        p, q = (a.get_right(), b.get_left()) if a.get_x() < b.get_x() else (a.get_left(), b.get_right())
    else:
        p, q = (a.get_bottom(), b.get_top()) if a.get_y() > b.get_y() else (a.get_top(), b.get_bottom())
    return Arrow(p, q, buff=buff, stroke_width=sw, color=color, max_tip_length_to_length_ratio=0.15)


def chain(labels, colors, w=2.4, buff=0.9, size=28):
    boxes = VGroup(*[node(t, c, w=w, size=size) for t, c in zip(labels, colors)]).arrange(RIGHT, buff=buff)
    arrows = VGroup(*[arrow(boxes[i], boxes[i + 1]) for i in range(len(boxes) - 1)])
    return boxes, arrows


def person(color, r=0.3):
    return VGroup(Circle(r, color=color, fill_opacity=0.3), RoundedRectangle(corner_radius=0.2, width=r * 2.8, height=r * 2.6, color=color, fill_opacity=0.15)).arrange(DOWN, buff=0.08)


def card(lines, color=DIM, size=26, buff=0.25, tcolor=INK):  # a framed block of text lines
    body = VGroup(*[T(l, size, tcolor) if isinstance(l, str) else l for l in lines]).arrange(DOWN, aligned_edge=LEFT, buff=0.16)
    return VGroup(SurroundingRectangle(body, color=color, buff=buff, corner_radius=0.12, stroke_width=2.5), body)


def rows(items, size=30, buff=0.4):  # [(text, color)] as a left-aligned list
    return VGroup(*[T(t, size, c) for t, c in items]).arrange(DOWN, aligned_edge=LEFT, buff=buff)


def bars(vals, colors, labels, maxh=3.0, w=1.0, buff=0.8, size=26):  # a bar chart on a base line, labels below
    top = max(vals)
    bs = VGroup(*[Rectangle(width=w, height=max(0.04, maxh * v / top), stroke_width=0, fill_color=c, fill_opacity=0.85) for v, c in zip(vals, colors)])
    bs.arrange(RIGHT, buff=buff, aligned_edge=DOWN)
    ls = VGroup(*[T(l, size).next_to(b, DOWN, buff=0.2) for l, b in zip(labels, bs)])
    return bs, ls


class OrderMatters(Scene):
    def until(self, t):
        dt = t - self.renderer.time
        if dt > 1e-3:
            self.wait(dt)

    def line(self, sid, k):
        return SC[sid]["lines"][k]["start"]

    def go(self, sid, k, *anims, rt=0.8, tail=0.0):  # at the start of line k; this play and `tail` seconds of plays after it end by the scene end minus 1.7 s
        self.until(min(self.line(sid, k), SC[sid]["end"] - 1.7 - (rt if anims else 0) - tail))
        if anims:
            self.play(*anims, run_time=rt)

    def mid(self, sid, k, frac, *anims, rt=0.5):  # an animation part way through line k
        ln = SC[sid]["lines"][k]
        self.until(min(ln["start"] + frac * (ln["end"] - ln["start"]), SC[sid]["end"] - 1.7 - rt))
        self.play(*anims, run_time=rt)

    def close(self, sid):
        self.until(SC[sid]["end"] - 0.55)
        if self.mobjects:
            self.play(*[FadeOut(m) for m in self.mobjects], run_time=0.45)
        self.until(SC[sid]["end"])

    def title(self, n, text):
        self.add(T(f"<b>{n}</b>    {text}", 28, DIM).to_corner(UL, buff=0.45))

    def travel(self, a, color=GOLD, rt=0.9):  # a dot along an arrow
        d = Dot(color=color, radius=0.1).move_to(a.get_start())
        self.add(d)
        self.play(MoveAlongPath(d, Line(a.get_start(), a.get_end())), run_time=rt)
        self.remove(d)

    def construct(self):
        # 1 · The question
        s = "ask"; self.title(1, "The question")
        parts = VGroup(*[node(t, c, w=2.4, h=0.7, size=24) for t, c in [("rules", GREEN), ("3 sections", BLUE), ("summary", GOLD), ("recent turns", VIOLET), ("question", RED)]])
        parts.arrange(RIGHT, buff=0.25).shift(UP * 0.8)
        self.go(s, 0, LaggedStart(*[FadeIn(p, shift=UP * 0.2) for p in parts], lag_ratio=0.25), rt=1.4)
        self.go(s, 1, Wiggle(parts), rt=0.8, tail=0.7)
        q = T("Does the order matter?", 40, VIOLET).to_edge(DOWN, buff=1.0)
        self.play(Write(q), run_time=0.7)
        self.close(s)

        # 2 · The judge's packet
        s = "judge"; self.title(2, "The judge's packet")
        j = VGroup(person(GOLD), T("judge", 24)).arrange(DOWN, buff=0.15).shift(LEFT * 5.0 + UP * 0.5)
        self.go(s, 0, FadeIn(j))
        pk = VGroup(node("standing rules", GREEN, w=3.6, h=0.6, size=24), node("exhibit A (tab)", BLUE, w=3.6, h=0.6, size=24), node("exhibit B (tab)", BLUE, w=3.6, h=0.6, size=24),
                    node("last page: the question", RED, w=3.6, h=0.6, size=24)).arrange(DOWN, buff=0.12).shift(LEFT * 1.0 + UP * 0.5)
        self.go(s, 1, LaggedStart(*[FadeIn(p, shift=DOWN * 0.15) for p in pk], lag_ratio=0.4), rt=1.6)
        mp = VGroup(T("= system rules", 26, GREEN), T("= a tagged block, with an id", 26, BLUE), T("", 26), T("= the user's question", 26, RED))
        for m, p in zip(mp, pk):
            m.next_to(p, RIGHT, buff=0.4)
        self.go(s, 2, LaggedStart(*[FadeIn(m) for m in mp], lag_ratio=0.4), rt=1.4)
        self.close(s)

        # 3 · The order
        s = "order"; self.title(3, "The order")
        ls = [("system rules + output format", GREEN), ("tool definitions", GREEN), ("fixed examples", GREEN), ("reference documents, each tagged", BLUE),
              ("summary of the older chat", GOLD), ("recent turns, word for word", VIOLET), ("the current question", RED)]
        stk = VGroup(*[node(t, c, w=6.6, h=0.55, size=24) for t, c in ls]).arrange(DOWN, buff=0.1).shift(DOWN * 0.2)
        top = T("top", 24, DIM).next_to(stk, LEFT, buff=0.3).align_to(stk, UP)
        self.go(s, 0, FadeIn(top), LaggedStart(*[FadeIn(x) for x in stk[:3]], lag_ratio=0.3), rt=1.0)
        self.go(s, 1, LaggedStart(*[FadeIn(x) for x in stk[3:6]], lag_ratio=0.3), rt=1.0)
        self.go(s, 2, FadeIn(stk[6], shift=UP * 0.2), rt=0.6)
        self.close(s)

        # 4 · Two sources
        s = "sources"; self.title(4, "Two sources")
        a = VGroup(T("OpenAI guide:", 30, BLUE), T("static content first, dynamic content later", 30)).arrange(DOWN, buff=0.2).shift(UP * 1.2)
        self.go(s, 0, FadeIn(a))
        b = VGroup(T("Anthropic:", 30, GOLD), T("a question after long documents: up to 30\\% better".replace("\\", ""), 30)).arrange(DOWN, buff=0.2).shift(DOWN * 0.9)
        self.go(s, 1, FadeIn(b))
        self.close(s)

        # 5 · Make a guess
        s = "cache"; self.title(5, "Make a guess")
        def call(qc, n):
            blk = VGroup(*[Rectangle(width=0.5, height=0.6, stroke_width=1, stroke_color=BG, fill_color=GREEN, fill_opacity=0.7) for _ in range(n)]).arrange(RIGHT, buff=0)
            return VGroup(blk, Rectangle(width=0.9, height=0.6, stroke_width=0, fill_color=qc, fill_opacity=0.9)).arrange(RIGHT, buff=0)
        c1, c2 = call(RED, 14), call(GOLD, 14)
        VGroup(c1, c2).arrange(DOWN, buff=0.4, aligned_edge=LEFT).shift(UP * 1.2)
        l1 = T("call 1", 24, DIM).next_to(c1, LEFT, buff=0.3); l2 = T("call 2", 24, DIM).next_to(c2, LEFT, buff=0.3)
        pf = T("an identical prefix: the same first tokens", 26, GREEN).next_to(c1, UP, buff=0.25)
        self.go(s, 0, FadeIn(c1), FadeIn(l1), FadeIn(pf))
        hit = T("cache hit: pays less", 26, GREEN).next_to(c2, DOWN, buff=0.2)
        self.go(s, 1, FadeIn(c2), FadeIn(l2), FadeIn(hit))
        c3 = call(BLUE, 14).next_to(c2, DOWN, buff=1.0, aligned_edge=LEFT)
        l3 = T("call 3", 24, DIM).next_to(c3, LEFT, buff=0.3)
        c3[0][2].set_fill(RED, 1)
        g = T("One token changed near the top. The cache?", 30, VIOLET).to_edge(DOWN, buff=0.4)
        self.go(s, 2, FadeIn(c3), FadeIn(l3), Write(g))
        self.go(s, 3, FadeOut(g), *[c3[0][i].animate.set_fill(DIM, 0.4) for i in range(3, 14)], rt=0.8, tail=0.5)
        miss = T("only the part above the change still hits", 26, RED).next_to(c3, DOWN, buff=0.25)
        self.play(FadeIn(miss), run_time=0.5)
        self.close(s)

        # 6 · A timestamp on top
        s = "stamp"; self.title(6, "A timestamp on top")
        rows_ = VGroup(*[VGroup(node(t, RED, w=3.4, h=0.6, size=22), node("same rules, docs ...", GREEN, w=5.0, h=0.6, size=22)).arrange(RIGHT, buff=0.08)
                         for t in ["user: Ana, 09:14:02", "user: Raj, 09:14:05", "user: Lee, 09:14:09"]]).arrange(DOWN, buff=0.2).shift(UP * 0.6)
        self.go(s, 0, LaggedStart(*[FadeIn(r) for r in rows_], lag_ratio=0.3), rt=1.2)
        k = T("the first tokens differ every time: no cache hit at all", 30, RED).to_edge(DOWN, buff=0.9)
        self.go(s, 1, *[r[1][0].animate.set_stroke(DIM).set_fill(DIM, 0.1) for r in rows_], FadeIn(k))
        self.close(s)

        # 7 · Append only
        s = "append"; self.title(7, "Append only")
        hist = VGroup(*[node(t, c, w=4.6, h=0.55, size=22) for t, c in [("turn 1", INK), ("thinking block", VIOLET), ("turn 2", INK), ("thinking block", VIOLET)]]).arrange(DOWN, buff=0.1).shift(LEFT * 3.0 + UP * 0.3)
        ed = T("edit earlier context: 400 error", 28, RED).next_to(hist, RIGHT, buff=0.6).shift(UP * 0.6)
        self.go(s, 0, FadeIn(hist), FadeIn(ed), hist[0][0].animate.set_stroke(RED))
        tb = T("thinking blocks: the hidden reasoning from earlier turns", 26, VIOLET).to_edge(DOWN, buff=1.3)
        self.go(s, 1, FadeIn(tb), Indicate(hist[1], color=VIOLET), Indicate(hist[3], color=VIOLET))
        new = node("new fact, appended", GREEN, w=4.6, h=0.55, size=22).next_to(hist, DOWN, buff=0.1)
        ok = T("leave the top alone", 28, GREEN).next_to(new, RIGHT, buff=0.6)
        self.go(s, 2, hist[0][0].animate.set_stroke(INK), FadeIn(new, shift=UP * 0.2), FadeIn(ok))
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        m = T("Order matters: for the answer, and for the bill.", 38, GOLD).shift(UP * 1.8)
        self.go(s, 0, Write(m))
        st = VGroup(node("stable parts on top", GREEN, w=5.2), node("new facts appended below", BLUE, w=5.2), node("the question, last", RED, w=5.2)).arrange(DOWN, buff=0.2).shift(DOWN * 0.3)
        self.go(s, 1, LaggedStart(*[FadeIn(x, shift=DOWN * 0.1) for x in st], lag_ratio=0.4), rt=1.4)
        nx = T("Next: the parts must still fit a budget", 28, DIM).to_edge(DOWN, buff=0.4)
        self.go(s, 2, FadeIn(nx))
        self.close(s)
        self.until(TL["duration"])
