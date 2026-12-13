"""3Blue1Brown-style twin of "Effort is the dial now" (w04d3-effort), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
render: TIMELINE=.../w04d3-effort.timeline.json manim -r 2560,1440 --fps 30 w04d3-effort.manim.py EffortDial"""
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


class EffortDial(Scene):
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
        q, m = node("the bill question", BLUE, w=3.2), node("newer model", VIOLET, w=3.0)
        VGroup(q, m).arrange(RIGHT, buff=3.0).shift(UP * 1.6)
        a = arrow(q, m)
        clk = T("the reply takes longer", 26, GOLD).next_to(a, DOWN, buff=0.2)
        self.go(s, 0, FadeIn(q), GrowArrow(a), FadeIn(m), FadeIn(clk))
        bs, ls = bars([1, 6], [GREEN, RED], ["visible answer", "output tokens billed"], maxh=2.2, w=1.4, buff=2.0)
        VGroup(bs, ls).shift(DOWN * 1.2)
        self.go(s, 1, GrowFromEdge(bs[0], DOWN), GrowFromEdge(bs[1], DOWN), FadeIn(ls))
        g = T("Where did they go?", 36, VIOLET).next_to(bs, RIGHT, buff=1.2)
        self.go(s, 2, Write(g))
        self.close(s)

        # 2 · Thinking
        s = "think"; self.title(2, "Thinking")
        th = node("thinking", VIOLET, w=4.0, h=1.4); an = node("answer", GREEN, w=2.0, h=1.4)
        VGroup(th, an).arrange(RIGHT, buff=0.1).shift(UP * 1.6)
        lab = T("a reasoning model thinks before it answers, with no request from you", 26, DIM).next_to(VGroup(th, an), DOWN, buff=0.3)
        self.go(s, 0, FadeIn(th), FadeIn(an), FadeIn(lab))
        who = VGroup(node("current Claude", BLUE, w=2.8), node("OpenAI GPT-6", BLUE, w=2.8), node("your local Qwen", BLUE, w=2.8)).arrange(RIGHT, buff=0.5).shift(DOWN * 0.4)
        self.go(s, 1, LaggedStart(*[FadeIn(w) for w in who], lag_ratio=0.3), rt=1.0)
        ad = VGroup(T("adaptive thinking: per request, whether and how much", 28, GOLD), T("Opus 5.5: thinking is always on", 28, VIOLET)).arrange(DOWN, buff=0.2).to_edge(DOWN, buff=0.5)
        self.go(s, 2, FadeIn(ad[0]), rt=0.5, tail=0.5)
        self.play(FadeIn(ad[1]), run_time=0.5)
        self.close(s)

        # 3 · What you pay
        s = "pay"; self.title(3, "What you pay")
        p = T("You pay for all thinking tokens, even when the API hides them.", 30, GOLD).shift(UP * 2.3)
        self.go(s, 0, Write(p))
        th = Rectangle(width=6.0, height=0.8, color=VIOLET, fill_opacity=0.3); an = Rectangle(width=2.5, height=0.8, color=GREEN, fill_opacity=0.3)
        bar = VGroup(th, an).arrange(RIGHT, buff=0).shift(UP * 0.6)
        bl = VGroup(T("thinking", 24, VIOLET).move_to(th), T("answer", 24, GREEN).move_to(an))
        cap = DashedLine(UP * 1.3, DOWN * 0.1, color=RED).move_to(th.get_left() + RIGHT * 4.5 + UP * 0.0)
        cl = T("max tokens: a small cap", 24, RED).next_to(cap, UP, buff=0.1)
        cut = T("the reply stops before any text appears", 26, RED).next_to(bar, DOWN, buff=0.4)
        self.go(s, 1, FadeIn(bar), FadeIn(bl), rt=0.6, tail=0.6)
        self.play(Create(cap), FadeIn(cl), FadeIn(cut), run_time=0.6)
        fx = node("stop reason = max tokens: raise the cap, or lower the effort", GREEN, w=9.5, size=26).to_edge(DOWN, buff=0.6)
        self.go(s, 2, FadeIn(fx))
        self.close(s)

        # 4 · The analyst
        s = "analyst"; self.title(4, "The analyst")
        an = VGroup(person(GOLD), T("analyst", 24)).arrange(DOWN, buff=0.15).shift(UP * 1.0)
        t1 = node("routine ticket: a quick glance", BLUE, w=4.6).shift(LEFT * 3.6 + DOWN * 0.6)
        self.go(s, 0, FadeIn(an), FadeIn(t1))
        t2 = node("disputed charge, 5 transactions: a full look", RED, w=5.6).shift(RIGHT * 3.2 + DOWN * 0.6)
        self.go(s, 1, FadeIn(t2))
        p = T("pick the depth per type of task, never per mood", 28, GOLD).shift(DOWN * 1.7)
        self.go(s, 2, FadeIn(p))
        mp = T("analyst = the model    depth of the look = effort", 30, VIOLET).to_edge(DOWN, buff=0.4)
        self.go(s, 3, FadeIn(mp))
        self.close(s)

        # 5 · Five levels
        s = "levels"; self.title(5, "Five levels")
        lv = [("low", "simple, high volume: ticket labels", BLUE), ("medium", "balanced: many agent tasks", GREEN), ("high", "complex reasoning, agents", GOLD),
              ("extra high", "agent or coding tasks over 30 minutes", RED), ("max", "the deepest reasoning", VIOLET)]
        rws = VGroup(*[VGroup(node(a, c, w=2.4, h=0.6, size=24), T(b, 26)).arrange(RIGHT, buff=0.4) for a, b, c in lv]).arrange(DOWN, aligned_edge=LEFT, buff=0.2).shift(LEFT * 1.6 + UP * 0.4)
        self.go(s, 0, FadeIn(rws[0]), FadeIn(rws[1]))
        self.go(s, 1, LaggedStart(*[FadeIn(r) for r in rws[2:]], lag_ratio=0.4), rt=1.0)
        df = T("default: high on most Claude models; medium on Opus 5.5 and Haiku 5.5", 26, GOLD).to_edge(DOWN, buff=1.0)
        self.go(s, 2, FadeIn(df))
        oa = T("OpenAI GPT-6.1 Terra: none to max, medium by default", 26, DIM).to_edge(DOWN, buff=0.45)
        self.go(s, 3, FadeIn(oa))
        self.close(s)

        # 6 · A signal, not a budget
        s = "signal"; self.title(6, "A signal, not a budget")
        e = node("effort: a behavioral signal", VIOLET, w=5.0).shift(UP * 2.0)
        sh = T("shapes text and tool calls", 26, DIM).next_to(e, DOWN, buff=0.15)
        self.go(s, 0, FadeIn(e), FadeIn(sh))
        mt = node("hard cap: max tokens", RED, w=5.0).next_to(sh, DOWN, buff=0.35)
        self.go(s, 1, FadeIn(mt))
        old = VGroup(node("fixed thinking budget: 400 error (Claude 4.7+)", RED, w=8.0, size=26), node("temperature: rejected", RED, w=8.0, size=26)).arrange(DOWN, buff=0.2).shift(DOWN * 1.3)
        self.go(s, 2, FadeIn(old[0]))
        self.go(s, 3, FadeIn(old[1]), rt=0.5, tail=0.5)
        f = T("Lower the effort first, before you steer with words.", 28, GREEN).to_edge(DOWN, buff=0.3)
        self.play(FadeIn(f), run_time=0.5)
        self.close(s)

        # 7 · Three jobs
        s = "jobs"; self.title(7, "Three jobs")
        jb = [("labels, 50,000 tickets a day", "low", "extra thinking rarely changes a label", BLUE), ("balance question", "medium", "your code computes the final number", GREEN),
              ("failure investigator", "high", "lower effort: fewer tool calls, short of facts", GOLD)]
        rws = VGroup(*[VGroup(node(a, c, w=4.8, h=0.7, size=24), node(b, c, w=1.8, h=0.7, size=26), T(d, 24, DIM)).arrange(RIGHT, buff=0.3) for a, b, d, c in jb]).arrange(DOWN, aligned_edge=LEFT, buff=0.45)
        for k in range(3):
            self.go(s, k, FadeIn(rws[k], shift=RIGHT * 0.2), rt=0.6)
        self.close(s)

        # 8 · Make a guess
        s = "test"; self.title(8, "Make a guess")
        h = T("20 labeled balance questions: low vs. medium", 30, DIM).shift(UP * 2.4)
        g = T("Does medium earn its cost?", 32, VIOLET).shift(UP * 1.7)
        self.go(s, 0, FadeIn(h), Write(g))
        bs, ls = bars([15, 19], [BLUE, GREEN], ["low: 15/20", "medium: 19/20"], maxh=2.4, w=1.3, buff=1.2)
        VGroup(bs, ls).shift(LEFT * 3.2 + DOWN * 0.8)
        cost = VGroup(T("medium: about 4x the output tokens", 28, GOLD), T("and more than 2x the time", 28, GOLD)).arrange(DOWN, aligned_edge=LEFT, buff=0.15).shift(RIGHT * 2.8 + DOWN * 0.2)
        self.go(s, 1, FadeOut(g), GrowFromEdge(bs[0], DOWN), GrowFromEdge(bs[1], DOWN), FadeIn(ls), FadeIn(cost), rt=1.0)
        p = T("On this job, the extra tokens pay for themselves.", 28, GREEN).next_to(cost, DOWN, buff=0.5)
        self.go(s, 2, FadeIn(p))
        self.close(s)

        # 9 · The cache
        s = "cache"; self.title(9, "The cache")
        c = VGroup(node("request 1: high", GOLD, w=3.2), node("request 2: low", BLUE, w=3.2)).arrange(RIGHT, buff=2.0).shift(UP * 1.2)
        a = arrow(c[0], c[1], RED)
        br = T("cache miss", 30, RED).next_to(a, UP, buff=0.15)
        self.go(s, 0, FadeIn(c), GrowArrow(a), FadeIn(br))
        cfg = card(["<tt>effort:</tt>", "<tt>  labels: low</tt>", "<tt>  balance: medium</tt>", "<tt>  investigate: high</tt>"], GREEN, 26).shift(DOWN * 1.2 + LEFT * 2.5)
        n = VGroup(T("fixed within a conversation", 26, GREEN), T("test again when the model changes", 26, GREEN)).arrange(DOWN, aligned_edge=LEFT, buff=0.15).next_to(cfg, RIGHT, buff=0.8)
        self.go(s, 1, FadeIn(cfg), FadeIn(n))
        self.close(s)

        # 10 · The moral
        s = "moral"; self.title(10, "The moral")
        m = T("The hidden tokens are thinking. Effort sets how much.", 36, VIOLET).shift(UP * 1.6)
        self.go(s, 0, Write(m))
        r = T("Start at low. Raise it only where labeled cases show a gain.", 32, GREEN).shift(DOWN * 0.1)
        self.go(s, 1, FadeIn(r))
        nx = T("Next: when the model does not think on its own", 28, DIM).to_edge(DOWN, buff=0.5)
        self.go(s, 2, FadeIn(nx))
        self.close(s)
        self.until(TL["duration"])
