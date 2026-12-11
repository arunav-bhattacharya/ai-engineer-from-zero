"""3Blue1Brown-style twin of "What examples really teach" (w04d2-teach), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
render: TIMELINE=.../w04d2-teach.timeline.json manim -r 2560,1440 --fps 30 w04d2-teach.manim.py ExamplesTeach"""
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
           ("×", r"$\times$"), ("·", r"$\cdot$"), ("≈", r"$\approx$"), ("≤", r"$\leq$"), ("≥", r"$\geq$"), ("…", r"\dots{}"),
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


class ExamplesTeach(Scene):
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
        ex = [("“Charged after I cancelled.”", "cancelled", "overcharged"), ("“You billed me twice.”", "overcharged", "other"),
              ("“Stop my plan.”", "cancelled", "overcharged"), ("“Where is my card?”", "other", "cancelled")]
        rws = VGroup(*[VGroup(T(a, 28), T("→", 28, DIM), T(b, 28, GREEN)).arrange(RIGHT, buff=0.3) for a, b, _ in ex]).arrange(DOWN, aligned_edge=LEFT, buff=0.3).shift(UP * 0.5)
        self.go(s, 0, LaggedStart(*[FadeIn(r) for r in rws], lag_ratio=0.25), rt=1.2)
        wrong = [T(c, 28, RED).move_to(r[2], aligned_edge=LEFT) for r, (_, _, c) in zip(rws, ex)]
        self.play(*[Transform(r[2], w) for r, w in zip(rws, wrong)], run_time=0.8)
        q = T("Random labels: what happens to accuracy?", 38, VIOLET).to_edge(DOWN, buff=0.7)
        self.go(s, 1, Write(q))
        self.close(s)

        # 2 · Shape over answers
        s = "shape"; self.title(2, "Shape over answers")
        bs, ls = bars([1.0, 0.95], [GREEN, RED], ["right labels", "random labels"], maxh=2.2, w=1.4, buff=1.4)
        VGroup(bs, ls).shift(LEFT * 3.2 + DOWN * 0.3)
        st = T("Min and colleagues: accuracy barely drops", 28, DIM).next_to(VGroup(bs, ls), UP, buff=0.4)
        self.go(s, 0, FadeIn(st), GrowFromEdge(bs[0], DOWN), GrowFromEdge(bs[1], DOWN), FadeIn(ls), rt=1.0)
        sh = T("shape = the format + the set of labels", 30, GOLD).shift(RIGHT * 3.0 + UP * 1.6)
        self.go(s, 1, Write(sh))
        kn = T("“cancelled” is known from training", 28, BLUE).next_to(sh, DOWN, buff=0.4)
        self.go(s, 2, FadeIn(kn))
        three = VGroup(T("1. which task this is", 28, GREEN), T("2. which labels exist", 28, GREEN), T("3. what an answer looks like", 28, GREEN)).arrange(DOWN, aligned_edge=LEFT, buff=0.18).next_to(kn, DOWN, buff=0.5)
        self.go(s, 3, LaggedStart(*[FadeIn(t) for t in three], lag_ratio=0.5), rt=1.5)
        self.close(s)

        # 3 · Bias and order
        s = "bias"; self.title(3, "Bias and order")
        z = T("Zhao and colleagues: majority label bias", 28, DIM).shift(LEFT * 3.4 + UP * 2.2)
        self.go(s, 0, FadeIn(z))
        labs = VGroup(*[node(t, c, w=2.4, h=0.55, size=22) for t, c in [("overcharged", GOLD), ("overcharged", GOLD), ("cancelled", BLUE), ("overcharged", GOLD)]]).arrange(DOWN, buff=0.12).next_to(z, DOWN, buff=0.35)
        f1 = T("favors the most common label", 24, RED).next_to(labs, DOWN, buff=0.25)
        f2 = T("and labels near the end", 24, RED).next_to(f1, DOWN, buff=0.1)
        self.go(s, 1, FadeIn(labs), FadeIn(f1), FadeIn(f2), rt=0.8)
        l = T("Lu and colleagues: the same examples, a new order", 28, DIM).shift(RIGHT * 3.4 + UP * 2.2)
        ax = VGroup(Line(LEFT * 2.2, RIGHT * 2.2, color=DIM), T("random", 22, RED).shift(LEFT * 2.2 + DOWN * 0.35), T("best known", 22, GREEN).shift(RIGHT * 2.2 + DOWN * 0.35)).next_to(l, DOWN, buff=1.0)
        dots = VGroup(*[Dot(ax[0].point_from_proportion(p), color=GOLD, radius=0.1) for p in [0.05, 0.3, 0.55, 0.8, 0.97]])
        self.go(s, 2, FadeIn(l), FadeIn(ax), LaggedStart(*[FadeIn(d, scale=1.5) for d in dots], lag_ratio=0.3), rt=1.4)
        self.close(s)

        # 4 · The new agent copies
        s = "copy"; self.title(4, "The new agent copies")
        sr, nw = VGroup(person(GOLD), T("senior agent", 24)).arrange(DOWN, buff=0.15), VGroup(person(BLUE), T("new agent", 24)).arrange(DOWN, buff=0.15)
        VGroup(sr, nw).arrange(RIGHT, buff=6.5).shift(UP * 1.2)
        tk = VGroup(*[Rectangle(width=0.9, height=0.6, color=DIM, fill_opacity=0.15) for _ in range(5)]).arrange(RIGHT, buff=0.12).move_to(UP * 1.2)
        self.go(s, 0, FadeIn(sr), FadeIn(nw), FadeIn(tk))
        rep = card(["Your fee is waived.", "<i>Thanks, Sam</i>"], GOLD, 24).next_to(sr, DOWN, buff=0.4)
        cps = VGroup(*[card(["Your plan is closed.", "<i>Thanks, Sam</i>"], RED, 22) for _ in range(2)]).arrange(DOWN, buff=0.15).next_to(nw, DOWN, buff=0.3)
        self.go(s, 1, FadeIn(rep), rt=0.5, tail=0.7)
        self.play(FadeIn(cps, shift=LEFT * 0.3), run_time=0.7)
        b = T("bad habits included", 28, RED).next_to(tk, DOWN, buff=0.6)
        self.go(s, 2, FadeIn(b))
        mp = VGroup(T("new agent = the model", 26, BLUE), T("5 tickets = the examples", 26, INK), T("signature = a pattern you never meant to teach", 26, RED)).arrange(RIGHT, buff=0.5).to_edge(DOWN, buff=0.4)
        self.go(s, 3, LaggedStart(*[FadeIn(m) for m in mp], lag_ratio=0.5), rt=1.8)
        self.close(s)

        # 5 · Leaks in the outputs
        s = "leaks"; self.title(5, "Leaks in the outputs")
        items = [("every example has 2 lines", "every reply has 2 lines, even when it needs 5"), ("every example: electric bills", "unclear lines become “electric”"),
                 ("one example with a wrong label", "the mistake spreads to similar inputs"), ("real-looking names and amounts", "they leak into answers: use fake data")]
        rws = VGroup(*[VGroup(node(a, GOLD, w=5.0, h=0.65, size=24), T("→", 30, DIM), T(b, 26, RED)).arrange(RIGHT, buff=0.3) for a, b in items]).arrange(DOWN, aligned_edge=LEFT, buff=0.4).shift(DOWN * 0.2)
        for k in range(4):
            self.go(s, k, FadeIn(rws[k], shift=RIGHT * 0.2), rt=0.6)
        self.close(s)

        # 6 · Test fixtures
        s = "fixtures"; self.title(6, "Test fixtures")
        h = T("Choose examples like test fixtures.", 38, GREEN).shift(UP * 2.3)
        self.go(s, 0, Write(h))
        st = VGroup(*[Circle(0.42, color=c, fill_opacity=0.15) for c in [BLUE, BLUE, GOLD, RED, RED]]).arrange(RIGHT, buff=0.9).shift(UP * 0.4)
        nm = VGroup(*[T(t, 22, c).next_to(ci, DOWN, buff=0.15) for t, c, ci in zip(["created", "authorized", "settled", "failed", "refunded"], [BLUE, BLUE, GOLD, RED, RED], st)])
        ars = VGroup(*[Arrow(st[i].get_right(), st[i + 1].get_left(), buff=0.06, stroke_width=3, color=DIM, max_tip_length_to_length_ratio=0.3) for i in range(4)])
        hp = T("happy path: once", 26, BLUE).next_to(st[:2], UP, buff=0.3)
        ed = T("most effort: the edge transitions", 26, RED).next_to(st[3:], UP, buff=0.3)
        self.go(s, 1, FadeIn(st), FadeIn(nm), Create(ars), rt=1.0, tail=0.6)
        self.play(FadeIn(hp), FadeIn(ed), run_time=0.6)
        aim = T("Aim examples where the model goes wrong without them.", 32, GOLD).to_edge(DOWN, buff=0.7)
        self.go(s, 2, Write(aim))
        self.close(s)

        # 7 · How to pick them
        s = "pick"; self.title(7, "How to pick them")
        q = VGroup(node("relevant", GREEN, w=2.6), node("diverse", BLUE, w=2.6), node("structured", VIOLET, w=2.6)).arrange(RIGHT, buff=0.6).shift(UP * 1.9)
        d = VGroup(T("mirror real inputs", 24, GREEN), T("edge cases, no stray pattern", 24, BLUE), T("in clear tags", 24, VIOLET))
        for a, b in zip(d, q):
            a.next_to(b, DOWN, buff=0.2)
        self.go(s, 0, FadeIn(q[0]), FadeIn(d[0]))
        self.go(s, 1, FadeIn(q[1]), FadeIn(d[1]), FadeIn(q[2]), FadeIn(d[2]))
        more = rows([("hard boundaries: fraud vs. a failed payment", GOLD), ("vary the length and the wording", GOLD),
                     ("balance the labels, or match production", INK), ("one example with the fallback: “other”", INK)], 28, 0.22).shift(DOWN * 1.3)
        self.go(s, 2, FadeIn(more[0]), FadeIn(more[1]))
        self.go(s, 3, FadeIn(more[2]), FadeIn(more[3]))
        self.close(s)

        # 8 · Two warnings
        s = "guard"; self.title(8, "Two warnings")
        tst, pr = node("test set", RED, w=2.6), node("prompt examples", BLUE, w=3.2)
        VGroup(tst, pr).arrange(RIGHT, buff=2.5).shift(UP * 1.6)
        a = arrow(tst, pr, RED)
        x = T("✗", 64, RED).move_to(a)
        mem = T("then the score measures memory", 28, RED).next_to(VGroup(tst, pr), DOWN, buff=0.3)
        self.go(s, 0, FadeIn(tst), FadeIn(pr), GrowArrow(a), rt=0.6, tail=0.5)
        self.play(Create(x), FadeIn(mem), run_time=0.5)
        lst = VGroup(*[Rectangle(width=4.0, height=0.08, fill_color=DIM, fill_opacity=0.6, stroke_width=0) for _ in range(12)]).arrange(DOWN, buff=0.06).shift(LEFT * 3.2 + DOWN * 1.4)
        few = VGroup(*[node(t, GREEN, w=2.0, h=0.55, size=22) for t in ["typical A", "typical B", "typical C"]]).arrange(DOWN, buff=0.12).shift(RIGHT * 3.2 + DOWN * 1.4)
        l1 = T("a long list of edge cases", 24, RED).next_to(lst, UP, buff=0.2)
        l2 = T("a few canonical examples", 24, GREEN).next_to(few, UP, buff=0.2)
        self.go(s, 1, FadeIn(lst), FadeIn(l1), FadeIn(few), FadeIn(l2), rt=0.8)
        cd = T("canonical: clear, typical cases that show the pattern", 26, GREEN).to_edge(DOWN, buff=0.3)
        self.go(s, 2, FadeIn(cd))
        self.close(s)

        # 9 · The moral
        s = "moral"; self.title(9, "The moral")
        m = T("Examples teach shape, more than answers.", 40, GOLD).shift(UP * 1.6)
        self.go(s, 0, Write(m))
        st, ar = chain(["pick a few", "aim at real mistakes", "read for stray patterns"], [GREEN, RED, VIOLET], w=3.0, buff=0.8)
        VGroup(st, ar).shift(DOWN * 0.2)
        self.go(s, 1, LaggedStart(*[FadeIn(x) for x in st], lag_ratio=0.3), Create(ar), rt=1.2)
        nx = T("Next: how many examples? The experts disagree.", 28, DIM).to_edge(DOWN, buff=0.5)
        self.go(s, 2, FadeIn(nx))
        self.close(s)
        self.until(TL["duration"])
