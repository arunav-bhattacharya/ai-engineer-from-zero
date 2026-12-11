"""3Blue1Brown-style twin of "Exact values from systems, and a count of wrong answers" (w04d6-count), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
render: TIMELINE=.../w04d6-count.timeline.json manim -r 2560,1440 --fps 30 w04d6-count.manim.py CountWrong"""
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
    m = Tex(r"\mbox{" + tex(s) + "}", font_size=size, color=color)  # one line: LaTeX never wraps it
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


class CountWrong(Scene):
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
        h = T("an OpenAI test: the same fact quiz", 28, DIM).shift(UP * 2.4)
        bs, ls = bars([22, 24], [BLUE, GOLD], ["model A: 22\\% right".replace("\\", ""), "model B: 24\\% right".replace("\\", "")], maxh=2.6, w=1.6, buff=2.4)
        VGroup(bs, ls).shift(DOWN * 0.2)
        self.go(s, 0, FadeIn(h), GrowFromEdge(bs[0], DOWN), GrowFromEdge(bs[1], DOWN), FadeIn(ls), rt=1.0)
        q = T("Which one do you ship?", 38, VIOLET).to_edge(DOWN, buff=0.6)
        self.go(s, 1, Write(q))
        self.close(s)

        # 2 · The whole picture
        s = "reveal"; self.title(2, "The whole picture")
        def stack(r, a, w, y):
            parts = [(r, GREEN, "right"), (a, DIM, "I do not know"), (w, RED, "wrong")]
            bar = VGroup(*[Rectangle(width=10.0 * v / 100, height=0.7, stroke_width=1, stroke_color=BG, fill_color=c, fill_opacity=0.85) for v, c, _ in parts]).arrange(RIGHT, buff=0)
            return bar.shift(UP * y)
        A = stack(22, 52, 26, 1.0); B = stack(24, 1, 75, -0.6)
        la, lb = T("A", 30, BLUE).next_to(A, LEFT, buff=0.3), T("B", 30, GOLD).next_to(B, LEFT, buff=0.3)
        ta = VGroup(T("22\\%".replace("\\", ""), 24, BG).move_to(A[0]), T("abstain 52\\%".replace("\\", ""), 24, INK).move_to(A[1]), T("wrong 26\\%".replace("\\", ""), 24, INK).move_to(A[2]))
        tb = VGroup(T("24\\%".replace("\\", ""), 24, BG).move_to(B[0]), T("wrong 75\\%".replace("\\", ""), 24, INK).move_to(B[2]))
        self.go(s, 0, FadeIn(A), FadeIn(la), FadeIn(ta))
        self.go(s, 1, FadeIn(B), FadeIn(lb), FadeIn(tb))
        n = T("Accuracy alone ranks B higher. B makes far more errors.", 30, RED).to_edge(DOWN, buff=0.9)
        self.go(s, 2, Write(n))
        self.close(s)

        # 3 · Three counts
        s = "three"; self.title(3, "Three counts")
        cs = VGroup(card(["<b>correct</b>", "the right answer, or an honest", "“I do not know” when sources are silent"], GREEN, 24),
                    card(["<b>abstained</b>", "“I do not know” when", "the sources do answer: safe, unhelpful"], GOLD, 24),
                    card(["<b>wrong</b>", "not supported by the sources:", "this costs money"], RED, 24)).arrange(RIGHT, buff=0.3, aligned_edge=UP).scale_to_fit_width(12.6).shift(UP * 0.6)
        for k in range(3):
            self.go(s, k, FadeIn(cs[k], shift=UP * 0.2), rt=0.6)
        d = T("Drive “wrong” down, and watch “abstained”: refusing everything is useless.", 28, VIOLET).to_edge(DOWN, buff=0.8)
        self.go(s, 3, FadeIn(d))
        self.close(s)

        # 4 · A test set
        s = "set"; self.title(4, "A test set")
        h = T("A few good chats tell you nothing. Build a set with known answers.", 30).shift(UP * 2.3)
        self.go(s, 0, FadeIn(h))
        mix = VGroup(node("answerable", GREEN, w=3.0), node("not in the sources", GOLD, w=3.4), node("near miss: $35 vs. $30", RED, w=4.0)).arrange(RIGHT, buff=0.4).shift(UP * 0.4)
        self.go(s, 1, LaggedStart(*[FadeIn(m) for m in mix], lag_ratio=0.4), rt=1.2)
        tr = VGroup(*[node(t, VIOLET, w=2.4, h=0.6, size=24) for t in ["prompt", "model", "sources"]]).arrange(RIGHT, buff=0.4).shift(DOWN * 1.4)
        tl = T("run it again when any of these change", 26, VIOLET).next_to(tr, DOWN, buff=0.25)
        self.go(s, 2, FadeIn(tr), FadeIn(tl))
        self.close(s)

        # 5 · The cashier
        s = "cashier"; self.title(5, "The cashier")
        h = T("Some wrong answers are exact values: an amount, a date.", 30, DIM).shift(UP * 2.3)
        c = VGroup(person(GOLD), T("cashier", 24)).arrange(DOWN, buff=0.15).shift(LEFT * 4.5 + UP * 0.3)
        self.go(s, 0, FadeIn(h), FadeIn(c))
        bc = VGroup(*[Rectangle(width=w, height=0.9, stroke_width=0, fill_color=INK, fill_opacity=1) for w in [0.05, 0.12, 0.04, 0.08, 0.04, 0.12, 0.05, 0.1, 0.04]]).arrange(RIGHT, buff=0.06).shift(LEFT * 1.4 + UP * 0.3)
        rg = node("register: $4.29", GREEN, w=3.4).shift(RIGHT * 3.0 + UP * 0.3)
        g = T("never guesses a price from memory", 26, RED).next_to(c, DOWN, buff=0.3)
        self.go(s, 1, FadeIn(g), FadeIn(bc), GrowArrow(arrow(bc, rg)), FadeIn(rg), rt=1.0)
        mp = VGroup(T("cashier = the model", 26, VIOLET), T("price = an exact value", 26, VIOLET), T("scanner and register = a tool and your code", 26, VIOLET)).arrange(RIGHT, buff=0.5).to_edge(DOWN, buff=0.6)
        self.go(s, 2, FadeIn(mp))
        self.close(s)

        # 6 · Exact values from systems
        s = "values"; self.title(6, "Exact values from systems")
        r = rows([("amounts and dates: fetch with a tool, or compute in code", GREEN), ("enums and schemas: an invented label fails validation", BLUE),
                  ("agents look before they speak:", GOLD)], 30, 0.5).shift(UP * 0.6)
        q = T("“Never speculate about code you have not opened.”", 28, GOLD).next_to(r, DOWN, buff=0.2).align_to(r, LEFT).shift(RIGHT * 0.5)
        for k in range(3):
            self.go(s, k, FadeIn(r[k], shift=RIGHT * 0.2), *([FadeIn(q)] if k == 2 else []), rt=0.6)
        self.close(s)

        # 7 · Two more checks
        s = "checks"; self.title(7, "Two more checks")
        q = node("same question", BLUE, w=2.8).shift(LEFT * 4.4 + UP * 1.4)
        ans = VGroup(*[node(t, c, w=1.6, h=0.55, size=22) for t, c in [("$30", GREEN), ("$35", RED), ("$30", GREEN)]]).arrange(DOWN, buff=0.12).shift(LEFT * 1.2 + UP * 1.4)
        un = T("disagree: unsure (best-of-N consistency)", 24, GOLD).next_to(ans, RIGHT, buff=0.4)
        self.go(s, 0, FadeIn(q), *[GrowArrow(arrow(q, a)) for a in ans], FadeIn(ans), FadeIn(un), rt=1.0)
        a2 = node("answer", INK, w=2.0).shift(LEFT * 4.4 + DOWN * 0.6)
        ch = node("second call: compare with sources", VIOLET, w=5.0).shift(RIGHT * 0.2 + DOWN * 0.6)
        vd = T("supported / not supported", 24, VIOLET).next_to(ch, DOWN, buff=0.15)
        self.go(s, 1, FadeIn(a2), GrowArrow(arrow(a2, ch)), FadeIn(ch), FadeIn(vd))
        b = T("Bigger is not automatically safer: small models can know their limits better.", 26, DIM).to_edge(DOWN, buff=0.5)
        self.go(s, 2, FadeIn(b))
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        m = T("Ship fewer wrong answers, and check it does not refuse everything.", 32, GREEN).shift(UP * 1.6)
        self.go(s, 0, Write(m))
        st = VGroup(node("exact values from your systems", BLUE, w=4.4), node("three separate counts", GOLD, w=4.4), node("a test set on every change", VIOLET, w=4.4)).arrange(DOWN, buff=0.2).shift(DOWN * 0.4)
        self.go(s, 1, LaggedStart(*[FadeIn(x) for x in st], lag_ratio=0.4), rt=1.4)
        nx = T("Next: a ticket classifier, and its score", 28, DIM).to_edge(DOWN, buff=0.4)
        self.go(s, 2, FadeIn(nx))
        self.close(s)
        self.until(TL["duration"])
