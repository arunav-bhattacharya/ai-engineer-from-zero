"""3Blue1Brown-style twin of "From experiment to service" (w04d7-service), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
render: TIMELINE=.../w04d7-service.timeline.json manim -r 2560,1440 --fps 30 w04d7-service.manim.py ToService"""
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


class ToService(Scene):
    def until(self, t):
        dt = t - self.renderer.time
        if dt > 1e-3:
            self.wait(dt)

    def line(self, sid, k):
        return SC[sid]["lines"][k]["start"]

    def go(self, sid, k, *anims, rt=0.8, tail=0.0):  # at the start of line k; this play and `tail` seconds of plays after it end by the scene end minus 2 s
        self.until(min(self.line(sid, k), SC[sid]["end"] - 2.0 - (rt if anims else 0) - tail))
        if anims:
            self.play(*anims, run_time=rt)

    def mid(self, sid, k, frac, *anims, rt=0.5):  # an animation part way through line k
        ln = SC[sid]["lines"][k]
        self.until(min(ln["start"] + frac * (ln["end"] - ln["start"]), SC[sid]["end"] - 2.0 - rt))
        self.play(*anims, run_time=rt)

    def close(self, sid):
        # Split the last wait at end - 2 s: x264 puts a keyframe every 250 frames inside one long still wait,
        # and a keyframe inside the last 1.6 s reads as a late change to latelines.py. The split moves it earlier.
        self.until(SC[sid]["end"] - 2.0)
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
        cl = node("classifier: scores well on 20 tickets", GREEN, w=6.0).shift(UP * 1.4)
        lq = node("the live queue, on Monday", GOLD, w=4.6).shift(DOWN * 0.4)
        self.go(s, 0, FadeIn(cl), GrowArrow(arrow(cl, lq)), FadeIn(lq), rt=0.9)
        q = T("Which pieces does it still need?", 38, VIOLET).to_edge(DOWN, buff=0.8)
        self.go(s, 1, Write(q))
        self.close(s)

        # 2 · A schema
        s = "schema"; self.title(2, "A schema")
        sc = card(['<tt>"category": {"enum": [7 labels]}</tt>', '<tt>"priority": {"enum": [...]}</tt>'], BLUE, 28).shift(LEFT * 3.0 + UP * 1.2)
        sl = T("structured output: the API enforces the label set", 26, BLUE).next_to(sc, UP, buff=0.25)
        self.go(s, 0, FadeIn(sc), FadeIn(sl))
        ol = VGroup(node("OpenAI-compatible endpoint: response_format", GOLD, w=6.2, h=0.7, size=24), node("Ollama chat endpoint: format", GOLD, w=6.2, h=0.7, size=24)).arrange(DOWN, buff=0.5).shift(RIGHT * 2.8 + DOWN * 0.6)
        oa = Arrow(ol[0].get_bottom(), ol[1].get_top(), buff=0.06, color=DIM, stroke_width=3)
        self.go(s, 1, FadeIn(ol[0]), GrowArrow(oa), FadeIn(ol[1]), rt=0.8)
        g = T("the shape is guaranteed; the label can still be wrong, so score it", 26, RED).to_edge(DOWN, buff=0.5)
        self.go(s, 2, FadeIn(g))
        self.close(s)

        # 3 · Effort
        s = "effort"; self.title(3, "Effort")
        hk = node("Haiku 5.5, low effort", GREEN, w=4.6).shift(UP * 1.4)
        hl = T("Anthropic guide: low effort keeps the thinking short", 26, DIM).next_to(hk, DOWN, buff=0.25)
        self.go(s, 0, FadeIn(hk), FadeIn(hl))
        hp = node("shared helper: defaults", DIM, w=4.0).shift(LEFT * 3.0 + DOWN * 1.0)
        sdk = node("call the SDK directly: set effort", GOLD, w=5.2).shift(RIGHT * 2.8 + DOWN * 1.0)
        self.go(s, 1, FadeIn(hp), GrowArrow(arrow(hp, sdk)), FadeIn(sdk))
        self.close(s)

        # 4 · The sorting room
        s = "sort"; self.title(4, "The sorting room")
        mc = node("sorting machine", BLUE, w=3.2).shift(LEFT * 4.2 + UP * 0.4)
        self.go(s, 0, FadeIn(mc))
        bins = VGroup(*[node(f"bin {i}", GREEN, w=1.4, h=0.7, size=22) for i in range(1, 6)]).arrange(RIGHT, buff=0.2).shift(RIGHT * 2.0 + UP * 1.2)
        desk = node("desk: a person reads it", GOLD, w=4.0).shift(RIGHT * 2.0 + DOWN * 0.6)
        fx = T("a fixed set: never a new bin", 24, GREEN).next_to(bins, UP, buff=0.2)
        self.go(s, 1, FadeIn(bins), FadeIn(fx), GrowArrow(arrow(mc, bins)), GrowArrow(arrow(mc, desk)), FadeIn(desk), rt=1.0)
        mp = T("machine = the classifier    bins = the label set    desk = the human queue", 26, VIOLET).to_edge(DOWN, buff=0.6)
        self.go(s, 2, FadeIn(mp))
        self.close(s)

        # 5 · A human queue
        s = "human"; self.title(5, "A human queue")
        st, ar = chain(["bad output", "retry once", "human queue"], [RED, GOLD, GREEN], w=2.8, buff=0.8)
        VGroup(st, ar).shift(UP * 1.4)
        gl = node("label “general”", DIM, w=2.8).next_to(st[2], DOWN, buff=0.7)
        self.go(s, 0, LaggedStart(*[FadeIn(x) for x in st], lag_ratio=0.3), Create(ar), FadeIn(gl), GrowArrow(Arrow(gl.get_top(), st[2].get_bottom(), buff=0.06, color=DIM, stroke_width=3)), rt=1.4)
        tp = card(["<b>a Temporal activity</b>", "retry policy for timeouts", "no parse → a human, instead of a guess"], VIOLET, 26).shift(LEFT * 3.0 + DOWN * 1.4)
        self.go(s, 1, FadeIn(tp))
        self.close(s)

        # 6 · Two levels
        s = "hier"; self.title(6, "Two levels")
        root = node("20+ categories: a broad group first", BLUE, w=5.6).shift(UP * 1.8)
        gs = VGroup(*[node(t, GOLD, w=2.4, h=0.7, size=24) for t in ["payments", "account", "cards"]]).arrange(RIGHT, buff=0.6).shift(UP * 0.3)
        sub = VGroup(*[node(t, GREEN, w=1.8, h=0.55, size=20) for t in ["late fee", "refund", "autopay"]]).arrange(RIGHT, buff=0.2).next_to(gs[0], DOWN, buff=0.5)
        self.go(s, 0, FadeIn(root), *[GrowArrow(Arrow(root.get_bottom(), g.get_top(), buff=0.06, color=DIM, stroke_width=3)) for g in gs], FadeIn(gs), FadeIn(sub), rt=1.0)
        tb = T("A ticket can fit two bins: the rules need a tie-break, such as “fraud wins”.", 28, RED).to_edge(DOWN, buff=0.6)
        self.go(s, 1, FadeIn(tb))
        self.close(s)

        # 7 · Grow the test set
        s = "grow"; self.title(7, "Grow the test set")
        bs, ls = bars([20, 300], [DIM, GREEN], ["20 tickets", "a few hundred"], maxh=2.6, w=1.2, buff=1.4)
        VGroup(bs, ls).shift(LEFT * 3.4 + DOWN * 0.3)
        tg = T("Anthropic sample target: 95\\% over 100 tests".replace("\\", ""), 26, GOLD).next_to(VGroup(bs, ls), UP, buff=0.3)
        self.go(s, 0, FadeIn(tg), GrowFromEdge(bs[0], DOWN), GrowFromEdge(bs[1], DOWN), FadeIn(ls), rt=0.9)
        cats = VGroup(*[VGroup(T(n, 22), Rectangle(width=3.0 * v, height=0.3, stroke_width=0, fill_color=GREEN if v > 0.8 else RED, fill_opacity=0.8)).arrange(RIGHT, buff=0.2)
                        for n, v in [("billing", 0.95), ("fraud", 0.6), ("login", 0.9), ("how-to", 0.92)]]).arrange(DOWN, aligned_edge=LEFT, buff=0.2).shift(RIGHT * 3.0 + DOWN * 0.2)
        cl = T("accuracy per category", 26, VIOLET).next_to(cats, UP, buff=0.3)
        self.go(s, 1, FadeIn(cats), FadeIn(cl))
        self.close(s)

        # 8 · A real example
        s = "real"; self.title(8, "A real example")
        h = T("A support classifier in production", 30, DIM).shift(UP * 2.3)
        f = T("ticket fields all correct at creation: less than half the time", 30, RED).shift(UP * 1.2)
        self.go(s, 0, FadeIn(h), FadeIn(f))
        d = VGroup(node("retrieve solved tickets as examples", BLUE, w=6.0), node("only valid label combinations", GREEN, w=6.0)).arrange(DOWN, buff=0.3).shift(DOWN * 0.8)
        dl = T("its final design", 26, DIM).next_to(d, UP, buff=0.2)
        self.go(s, 1, FadeIn(dl), FadeIn(d))
        self.close(s)

        # 9 · The moral
        s = "moral"; self.title(9, "The moral")
        need = VGroup(*[node(t, c, w=2.8) for t, c in [("a schema", BLUE), ("a retry", GOLD), ("a human queue", GREEN), ("a bigger test set", VIOLET)]]).arrange(RIGHT, buff=0.3).shift(UP * 1.4)
        self.go(s, 0, LaggedStart(*[FadeIn(n) for n in need], lag_ratio=0.3), rt=1.4)
        m = T("Enforce the labels. Send doubt to a human. Measure each category.", 32, GREEN).shift(DOWN * 0.3)
        self.go(s, 1, Write(m))
        nx = T("Next: why RAG exists, and when long context or fine-tuning fits", 28, DIM).to_edge(DOWN, buff=0.5)
        self.go(s, 2, FadeIn(nx))
        self.close(s)
        self.until(TL["duration"])
