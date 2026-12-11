"""3Blue1Brown-style twin of "Top-k and a threshold: two knobs" (w05d5-topk), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
render: TIMELINE=.../w05d5-topk.timeline.json manim -r 2560,1440 --fps 30 w05d5-topk.manim.py TwoKnobs"""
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


class TwoKnobs(Scene):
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

    def scale(self, y=-0.6, lo=0.0, hi=1.0, step=0.1, length=11.0):
        return NumberLine(x_range=[lo, hi, step], length=length, color=DIM, include_numbers=True, font_size=22,
                          decimal_number_config={"num_decimal_places": 1, "color": DIM}).shift(UP * y)

    def construct(self):
        # 1 · The weather in Paris
        s = "ask"; self.title(1, "The weather in Paris")
        rt_ = node("retriever: keep the top 4", BLUE, w=4.0).shift(LEFT * 3.2 + UP * 1.2)
        p = VGroup(person(GOLD), T("“What is the weather in Paris?”", 26, GOLD)).arrange(DOWN, buff=0.2).shift(RIGHT * 3.2 + UP * 0.9)
        self.go(s, 0, FadeIn(rt_), FadeIn(p))
        hc = T("the help center: bill payments only", 26, DIM).shift(DOWN * 1.2)
        q = T("What comes back?", 32, VIOLET).next_to(hc, DOWN, buff=0.35)
        self.go(s, 1, FadeIn(hc), FadeIn(q))
        self.close(s)

        # 2 · Knob one: top-k
        s = "k"; self.title(2, "Knob one: top-k")
        a = T("top-k: keep the k best chunks", 32, BLUE).shift(UP * 2.3)
        self.go(s, 0, Write(a))
        l = node("risk: miss the answer", RED, w=4.0, size=26).shift(LEFT * 3.3 + UP * 1.0)
        r = node("risk: drown the model in noise", RED, w=4.0, size=26).shift(RIGHT * 3.3 + UP * 1.0)
        ar = DoubleArrow(l.get_right(), r.get_left(), buff=0.2, color=DIM)
        self.go(s, 1, FadeIn(l), FadeIn(r), GrowFromCenter(ar))
        k1 = card(["<b>k = 1</b>", "one miss, and the answer is gone", "a fee + a cutoff time: two chunks, two docs"], GOLD, 24).shift(LEFT * 3.3 + DOWN * 1.2)
        self.go(s, 2, FadeIn(k1))
        k20 = card(["<b>k = 20</b>", "longer prompts: each reply costs more, takes longer", "a wrong chunk that sounds right"], GOLD, 24).shift(RIGHT * 3.3 + DOWN * 1.2)
        self.go(s, 3, FadeIn(k20))
        self.close(s)

        # 3 · Defaults disagree
        s = "defaults"; self.title(3, "Defaults disagree")
        fw = VGroup(*[node(t, BLUE, w=3.2, size=26) for t in ["LangChain4j: 3", "Spring AI: 4", "Quarkus Easy RAG: 5"]]).arrange(RIGHT, buff=0.4).shift(UP * 1.8)
        self.go(s, 0, LaggedStart(*[FadeIn(f) for f in fw], lag_ratio=0.3), rt=1.0)
        an = T("Anthropic: the top 20 beat the top 5 in their setup, after a rerank of 150", 26, VIOLET).shift(UP * 0.3)
        self.go(s, 1, FadeIn(an))
        st = T("a study on bank reports: one top chunk often beat larger contexts", 26, VIOLET).next_to(an, DOWN, buff=0.35)
        self.go(s, 2, FadeIn(st))
        go_ = node("start with 3 to 5 for short chunks, and measure", GREEN, h=0.8, size=28).shift(DOWN * 2.0)
        self.go(s, 3, FadeIn(go_))
        self.close(s)

        # 4 · Back to Paris
        s = "paris"; self.title(4, "Back to Paris")
        vals = [0.24, 0.22, 0.21, 0.19]
        bs = VGroup(*[Rectangle(width=1.0, height=v * 8, stroke_width=0, fill_color=RED, fill_opacity=0.75) for v in vals]).arrange(RIGHT, buff=0.5, aligned_edge=DOWN).shift(LEFT * 3.0 + DOWN * 1.0)
        tk = T("top-k always returns k chunks", 26, RED).next_to(bs, DOWN, buff=0.3)
        self.go(s, 0, GrowFromEdge(bs, DOWN), FadeIn(tk), rt=0.9)
        an = T("no threshold: the model can answer from them", 26, RED).move_to([3.4, 1.8, 0])
        self.go(s, 1, FadeIn(an))
        df = VGroup(T("LangChain4j minScore: 0", 24, GOLD), T("Spring AI threshold: 0.0", 24, GOLD), T("both: accept everything", 24, GOLD)).arrange(DOWN, aligned_edge=LEFT, buff=0.15).move_to([3.4, 0.6, 0])
        self.go(s, 2, FadeIn(df))
        base = bs.get_bottom()[1]
        th = DashedLine([bs.get_left()[0] - 0.3, base + 0.5 * 8, 0], [bs.get_right()[0] + 0.3, base + 0.5 * 8, 0], color=GREEN)
        thl = T("a threshold", 22, GREEN).next_to(th, UP, buff=0.1)
        idk = T("“I do not know.”", 32, GREEN).move_to([3.4, -1.0, 0])
        self.go(s, 3, Create(th), FadeIn(thl), bs.animate.set_opacity(0.15), FadeIn(idk), rt=1.0)
        self.close(s)

        # 5 · Two teachers
        s = "grades"; self.title(5, "Two teachers")
        ta = VGroup(person(BLUE), T("teacher A", 24, BLUE)).arrange(DOWN, buff=0.15).shift(LEFT * 5.4 + UP * 1.4)
        tb = VGroup(person(VIOLET), T("teacher B", 24, VIOLET)).arrange(DOWN, buff=0.15).shift(LEFT * 5.4 + DOWN * 0.6)
        self.go(s, 0, FadeIn(ta), FadeIn(tb))
        nl = NumberLine(x_range=[0, 100, 10], length=9.0, color=DIM, include_numbers=True, font_size=22).shift(RIGHT * 0.9 + DOWN * 2.0)
        ga = VGroup(*[Dot(nl.n2p(x) + UP * (2.9 + 0.12 * (i % 3)), radius=0.08, color=BLUE) for i, x in enumerate([78, 81, 83, 85, 88, 80, 90, 84])])
        gb = VGroup(*[Dot(nl.n2p(x) + UP * (0.9 + 0.12 * (i % 3)), radius=0.08, color=VIOLET) for i, x in enumerate([38, 42, 45, 47, 50, 44, 41, 52])])
        self.go(s, 1, Create(nl), FadeIn(ga), FadeIn(gb))
        pm = DashedLine(nl.n2p(80) + UP * 3.4, nl.n2p(80), color=GOLD)
        pml = T("pass mark 80", 22, GOLD).next_to(pm, UP, buff=0.1)
        self.go(s, 2, Create(pm), FadeIn(pml), gb.animate.set_color(RED))
        mp = T("teacher = embedding model    grade = similarity score    pass mark = threshold", 24, VIOLET).to_edge(DOWN, buff=0.35)
        self.go(s, 3, FadeIn(mp), nl.animate.shift(UP * 0.25))
        br = T("It breaks: 0.45 does not mean 45% relevant.", 26, RED).move_to([2.6, 2.6, 0])
        self.go(s, 4, FadeIn(br))
        self.close(s)

        # 6 · Each model, its own range
        s = "scales"; self.title(6, "Each model, its own range")
        sc = self.scale(-0.4)
        def mark(x, color, txt, up=True):
            d = Triangle(color=color, fill_opacity=1).scale(0.12).rotate(PI if up else 0).move_to(sc.n2p(x) + (UP if up else DOWN) * 0.35)
            t = T(txt, 22, color).next_to(d, UP if up else DOWN, buff=0.12)
            return VGroup(d, t)
        m1 = mark(0.45, BLUE, "OpenAI v3, related: 0.45")
        self.go(s, 0, FadeIn(sc), FadeIn(m1))
        m2 = mark(0.20, BLUE, "unrelated: 0.20")
        m3 = mark(0.85, VIOLET, "ada-002: 0.85", up=False)
        self.go(s, 1, FadeIn(m2), FadeIn(m3))
        cut = DashedLine(sc.n2p(0.8) + UP * 1.8, sc.n2p(0.8) + DOWN * 0.2, color=RED)
        cl = T("a cut at 0.8 drops almost everything on v3", 26, RED).shift(DOWN * 2.2)
        self.go(s, 2, Create(cut), FadeIn(cl), m1.animate.set_opacity(0.55), m2.animate.set_opacity(0.55))
        self.close(s)

        # 7 · Pick it from your questions
        s = "pick"; self.title(7, "Pick it from your questions")
        a = VGroup(node("20 to 50 questions your docs answer", GREEN, size=24, h=0.7), node("10 they do not", RED, size=24, h=0.7)).arrange(RIGHT, buff=0.5).shift(UP * 2.3)
        self.go(s, 0, FadeIn(a))
        b = T("record the best score of each; set the cut between the groups", 26, INK).shift(UP * 1.3)
        self.go(s, 1, FadeIn(b))
        sc2 = self.scale(-0.4, 0.2, 1.0, 0.1, 10.0)
        rg = Line(sc2.n2p(0.62), sc2.n2p(0.81), color=GREEN, stroke_width=14).shift(UP * 0.4)
        rr = Line(sc2.n2p(0.31), sc2.n2p(0.48), color=RED, stroke_width=14).shift(UP * 0.4)
        cut = DashedLine(sc2.n2p(0.55) + UP * 0.9, sc2.n2p(0.55) + DOWN * 0.2, color=GOLD)
        ctl = T("cut near 0.55", 22, GOLD).next_to(cut, UP, buff=0.08)
        self.go(s, 2, FadeIn(sc2), Create(rg), Create(rr), Create(cut), FadeIn(ctl), rt=1.0)
        ag = T("again with every new embedding model", 26, GOLD).shift(DOWN * 1.7)
        self.go(s, 3, FadeIn(ag))
        ov = T("Groups overlap? Rely on top-k, and a firm “I do not know” rule in the prompt.", 24, VIOLET).to_edge(DOWN, buff=0.4)
        self.go(s, 4, FadeIn(ov))
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        a = T("Paris, with no threshold: four chunks anyway.", 32, RED).shift(UP * 1.8)
        self.go(s, 0, FadeIn(a))
        k = VGroup(node("k: how many", BLUE, w=3.6), node("threshold: how weak is too weak", GREEN, w=3.6)).arrange(RIGHT, buff=0.6)
        sb = T("Set both from your own questions.", 30, GOLD).next_to(k, DOWN, buff=0.45)
        self.go(s, 1, FadeIn(k), FadeIn(sb))
        nx = T("Next: Build: first RAG bot, part 1", 26, DIM).to_edge(DOWN, buff=0.6)
        self.go(s, 2, FadeIn(nx))
        self.close(s)
        self.until(TL["duration"])
