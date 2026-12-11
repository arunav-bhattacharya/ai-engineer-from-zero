"""3Blue1Brown-style twin of "Score each reply, and read the misses first" (w04d7-score), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
render: TIMELINE=.../w04d7-score.timeline.json manim -r 2560,1440 --fps 30 w04d7-score.manim.py ScoreReplies"""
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


class ScoreReplies(Scene):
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
        js = card(['<tt>{"category": "billing", "priority": "high"}</tt>'], GOLD, 30).shift(UP * 1.6)
        ok = T("valid JSON", 26, GREEN).next_to(js, UP, buff=0.2)
        labs = VGroup(*[node(f"label {i}", DIM, w=1.5, h=0.5, size=20) for i in range(1, 8)]).arrange(RIGHT, buff=0.15).shift(DOWN * 0.2)
        ll = T("the 7 allowed labels: no “billing”", 26, RED).next_to(labs, DOWN, buff=0.25)
        self.go(s, 0, FadeIn(js), FadeIn(ok), FadeIn(labs), FadeIn(ll), rt=0.9)
        q = T("Does the reply count as right?", 38, VIOLET).to_edge(DOWN, buff=0.7)
        self.go(s, 1, Write(q))
        self.close(s)

        # 2 · Parse defensively
        s = "parse"; self.title(2, "Parse defensively")
        h = T("No: a label outside the set counts as wrong.", 34, RED).shift(UP * 2.3)
        self.go(s, 0, Write(h))
        st, ar = chain(["drop the think block", "find the JSON", "both labels allowed?"], [DIM, BLUE, GREEN], w=3.4, buff=0.7)
        VGroup(st, ar).shift(UP * 0.5)
        self.go(s, 1, LaggedStart(*[FadeIn(x) for x in st], lag_ratio=0.4), Create(ar), rt=1.4)
        un = node("cannot parse: wrong", RED, w=3.6).shift(LEFT * 3.0 + DOWN * 1.4)
        pr = node("production: a retry, or a human queue", VIOLET, w=5.6).shift(RIGHT * 2.6 + DOWN * 1.4)
        self.go(s, 2, FadeIn(un), GrowArrow(arrow(un, pr)), FadeIn(pr))
        self.close(s)

        # 3 · Five by hand
        s = "hand"; self.title(3, "Five by hand")
        h = T("Before 60 calls, score 5 replies by hand.", 32).shift(UP * 2.3)
        self.go(s, 0, Write(h))
        hd = VGroup(T("ticket", 26, DIM), T("category", 26, DIM), T("priority", 26, DIM), T("both", 26, DIM))
        data = [("2", 1, 1), ("7", 1, 0), ("11", 0, 1), ("19", 0, 1), ("20", 1, 1)]
        tbl = VGroup(hd, *[VGroup(T(t, 26), T("✓" if c else "✗", 28, GREEN if c else RED), T("✓" if p else "✗", 28, GREEN if p else RED),
                                   T("✓" if c and p else "✗", 28, GREEN if c and p else RED)) for t, c, p in data])
        for r in tbl:
            for j, m in enumerate(r):
                m.move_to(RIGHT * (j * 2.0 - 3.0))
        tbl.arrange(DOWN, buff=0.2).shift(LEFT * 2.0 + DOWN * 0.3)
        for r in tbl:
            for j, m in enumerate(r):
                m.set_x(j * 2.0 - 5.0)
        self.go(s, 1, FadeIn(tbl), rt=0.8)
        sc = VGroup(T("category: 3 of 5", 28, GOLD), T("priority: 4 of 5", 28, GOLD), T("both: 2 of 5", 30, RED)).arrange(DOWN, aligned_edge=LEFT, buff=0.25).shift(RIGHT * 3.6 + DOWN * 0.3)
        self.play(FadeIn(sc), run_time=0.6)
        rq = T("a routing queue depends on “both”", 26, VIOLET).next_to(sc, DOWN, buff=0.35)
        self.go(s, 2, FadeIn(rq), Indicate(sc[2], color=RED))
        self.close(s)

        # 4 · The forecaster
        s = "forecast"; self.title(4, "The forecaster")
        days = VGroup(*[VGroup(Circle(0.28, color=GOLD, fill_opacity=0.5), T("sunny", 18, GOLD)).arrange(DOWN, buff=0.08) for _ in range(10)]).arrange(RIGHT, buff=0.3).shift(UP * 1.3)
        fl = T("“sunny” every day", 28, GOLD).next_to(days, UP, buff=0.3)
        self.go(s, 0, FadeIn(fl), LaggedStart(*[FadeIn(d) for d in days], lag_ratio=0.1), rt=1.2)
        storms = VGroup(*[T("storm", 22, RED).next_to(days[i], DOWN, buff=0.2) for i in (3, 8)])
        rr = T("right most days, and misses every storm", 28, RED).shift(DOWN * 0.3)
        self.go(s, 1, FadeIn(storms), FadeIn(rr))
        mp = T("forecast = the label    storm = a fraud ticket    share of storms called = recall", 26, VIOLET).shift(DOWN * 1.4)
        self.go(s, 2, FadeIn(mp))
        br = T("Real storms are rare; this test holds 3 fraud tickets in 20, on purpose.", 26, DIM).to_edge(DOWN, buff=0.5)
        self.go(s, 3, FadeIn(br))
        self.close(s)

        # 5 · Recall for fraud
        s = "fraud"; self.title(5, "Recall for fraud")
        nm = T("recall for fraud = fraud tickets caught / all real fraud tickets", 30, VIOLET).shift(UP * 2.3)
        self.go(s, 0, Write(nm))
        t11 = node("ticket 11: fraud, missed", RED, w=4.2); t20 = node("ticket 20: fraud, caught", GREEN, w=4.2)
        VGroup(t11, t20).arrange(RIGHT, buff=0.8).shift(UP * 0.9)
        rc = T("recall = 1 of 2 = 50\\%".replace("\\", ""), 34, GOLD).next_to(VGroup(t11, t20), DOWN, buff=0.35)
        self.go(s, 1, FadeIn(t11), FadeIn(t20), Write(rc))
        lq = card(["→ the login queue: someone else changed", "the customer's email; they wait behind resets"], RED, 24).shift(DOWN * 1.2 + LEFT * 2.2)
        self.go(s, 2, FadeIn(lq))
        cost = T("costs far more than a wrong label on a how-to", 26, GOLD).next_to(lq, RIGHT, buff=0.4)
        self.go(s, 3, FadeIn(cost))
        self.close(s)

        # 6 · Read each miss
        s = "misses"; self.title(6, "Read each miss")
        ms = [("ticket 7", "ignored the rule: a bill due today", "an example", BLUE), ("ticket 19", "a keyword beat the rule", "an example", BLUE), ("ticket 11", "the fraud tie-break did not land", "a clearer tie-break", GOLD)]
        rws = VGroup(*[VGroup(node(a, RED, w=2.2, h=0.6, size=24), T(b, 26), T("→", 28, DIM), T(c, 26, col)).arrange(RIGHT, buff=0.3) for a, b, c, col in ms]).arrange(DOWN, aligned_edge=LEFT, buff=0.5)
        self.go(s, 0, FadeIn(rws[0][:2]))
        self.go(s, 1, FadeIn(rws[1][:2]), FadeIn(rws[2][:2]))
        self.go(s, 2, *[FadeIn(r[2:]) for r in rws])
        self.close(s)

        # 7 · Read your results
        s = "read"; self.title(7, "Read your results")
        r = rows([("Read the misses before the score.", GREEN), ("Few-shot wins? See which tickets flipped: a boundary an example covers.", BLUE),
                  ("A tie? The rules may be clear enough. Zero-shot costs less.", GOLD), ("Gold label wrong? Fix it. Bad JSON? Fix it first.", VIOLET)], 28, 0.45)
        for k in range(4):
            self.go(s, k, FadeIn(r[k], shift=RIGHT * 0.2), rt=0.6)
        self.close(s)

        # 8 · A sense of scale
        s = "scale"; self.title(8, "A sense of scale")
        a = T("Anthropic guide: 10 categories, 68 tickets; 0.74 → 0.94 with retrieved examples", 26, DIM).shift(UP * 2.4)
        self.go(s, 0, FadeIn(a))
        f = T("5 tickets: each one is 20 points. Never ship on 5.", 30, RED).shift(UP * 1.5)
        self.go(s, 1, FadeIn(f))
        nl = NumberLine(x_range=[60, 100, 10], length=9.0, color=DIM, include_numbers=False).shift(DOWN * 1.6)
        nums = VGroup(*[T(f"{v}\\%".replace("\\", ""), 22, DIM).next_to(nl.n2p(v), DOWN, buff=0.15) for v in range(60, 101, 10)])
        def rng(lo, hi, y, c, lab):
            l = Line(nl.n2p(lo), nl.n2p(hi), color=c, stroke_width=8).shift(UP * y)
            return VGroup(l, T(lab, 22, c).next_to(l, LEFT, buff=0.2))
        r1, r2, r3 = rng(62, 98, 2.0, RED, "20 tickets"), rng(72, 88, 1.3, GOLD, "100 tickets"), rng(76, 84, 0.6, GREEN, "400 tickets")
        dot = Dot(nl.n2p(80), color=INK).shift(UP * 0.0)
        self.go(s, 2, Create(nl), FadeIn(nums), FadeIn(dot), FadeIn(r1), rt=0.6, tail=1.0)
        self.play(FadeIn(r2), run_time=0.5)
        self.play(FadeIn(r3), run_time=0.5)
        self.close(s)

        # 9 · The moral
        s = "moral"; self.title(9, "The moral")
        m = T("Valid JSON is not enough: a label outside the set is wrong.", 34, RED).shift(UP * 1.6)
        self.go(s, 0, Write(m))
        st, ar = chain(["parse with care", "count fraud alone", "misses before score"], [BLUE, RED, GREEN], w=3.2, buff=0.7)
        VGroup(st, ar).shift(DOWN * 0.2)
        self.go(s, 1, LaggedStart(*[FadeIn(x) for x in st], lag_ratio=0.3), Create(ar), rt=1.2)
        nx = T("Next: from experiment to service", 28, DIM).to_edge(DOWN, buff=0.5)
        self.go(s, 2, FadeIn(nx))
        self.close(s)
        self.until(TL["duration"])
