import json, os
from manim import *

TL = json.load(open(os.environ["TIMELINE"]))
SC = {s["id"]: s for s in TL["scenes"]}
BG, INK, DIM = "#0f1013", "#ece6da", "#6b6f7a"
BLUE, GREEN, RED, GOLD, VIOLET = "#58c4dd", "#83c167", "#fc6255", "#f0c674", "#b294f0"
config.background_color = BG

# Scripts write plain text with a little markup; tex() turns it into LaTeX, so "$5,000" stays a price, not math.
TEX_ESC = {"\\": r"\textbackslash{}", "&": r"\&", "%": r"\%", "$": r"\$", "#": r"\#", "_": r"\_",
           "{": r"\{", "}": r"\}", "~": r"\textasciitilde{}", "^": r"\textasciicircum{}"}
TEX_SUB = [("<b>", r"\textbf{"), ("</b>", "}"), ("<i>", r"\emph{"), ("</i>", "}"), ("<tt>", r"\texttt{"), ("</tt>", "}"),
           ("“", "``"), ("”", "''"), ("’", "'"), ("→", r"$\rightarrow$"), ("←", r"$\leftarrow$"), ("⇒", r"$\Rightarrow$"), ("    ", r"\quad ")]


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


def hbar(label, p, color, unit=9.0, size=28, val=None):
    """One labelled horizontal bar: label | bar of length p * unit | value."""
    lab = T(label, size, INK)
    bar = Rectangle(width=max(0.04, p * unit), height=0.34, stroke_width=0, fill_color=color, fill_opacity=0.85)
    v = T(val if val is not None else f"{round(p * 100, 1)}%", size - 2, color)
    return lab, bar, v


class Workflow(Scene):
    def until(self, t):
        dt = t - self.renderer.time
        if dt > 1e-3:
            self.wait(dt)

    def line(self, sid, k):
        return SC[sid]["lines"][k]["start"]

    def go(self, sid, k, *anims, rt=0.8):
        t, lim = self.line(sid, k), SC[sid]["end"] - 1.65  # every line fully drawn by the scene end minus 1.6 s
        if anims:
            rt = min(rt, max(0.4, lim - t)); t = min(t, lim - rt)
        self.until(t)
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

    def rows(self, items, size=32, buff=0.28):
        return VGroup(*[T(t, size, c) for t, c in items]).arrange(DOWN, aligned_edge=LEFT, buff=buff)

    def chart(self, data, unit, x0=-2.2, top=1.6, step=0.62, size=28):
        """Bars that start at x0, one row per item: (label, p, color, shown value)."""
        labs, bars, vals = VGroup(), VGroup(), VGroup()
        for i, (label, p, col, val) in enumerate(data):
            lab, bar, v = hbar(label, p, col, unit, size, val)
            y = top - i * step
            lab.move_to([x0 - 0.3, y, 0], aligned_edge=RIGHT)
            bar.move_to([x0, y, 0], aligned_edge=LEFT)
            v.next_to(bar, RIGHT, buff=0.2)
            labs.add(lab); bars.add(bar); vals.add(v)
        return labs, bars, vals


    def arrow(self, a, b, color=INK):
        return Arrow(a.get_right(), b.get_left(), buff=0.12, color=color, stroke_width=3)

    def construct(self):
        # 1 · An agent for this?
        s = "ask"; self.title(1, "An agent for this?")
        q = T("“Why did payment P-1003 fail?”", 40, GOLD).to_edge(UP, buff=1.3)
        self.go(s, 0, Write(q))
        team = T("the team:  “Let us build an agent.”   It sounds modern.", 32, INK).next_to(q, DOWN, buff=0.7)
        self.go(s, 1, FadeIn(team))
        ask = T("Does the assistant need to choose its own steps?", 38, VIOLET).next_to(team, DOWN, buff=1.0)
        self.go(s, 2, Write(ask))
        self.close(s)

        # 2 · Errors compound
        s = "chain"; self.title(2, "Errors compound")
        h = T("A chain of calls: each step can fail", 34, INK).to_edge(UP, buff=1.3)
        steps = VGroup(*[node(f"step {i}", GREEN, w=1.7, h=0.7, size=26) for i in range(1, 6)]).arrange(RIGHT, buff=0.55).next_to(h, DOWN, buff=0.6)
        arr = VGroup(*[self.arrow(steps[i], steps[i + 1]) for i in range(4)])
        self.go(s, 0, Write(h), LaggedStart(*[FadeIn(x) for x in steps], lag_ratio=0.2), rt=1.2)
        self.play(LaggedStart(*[GrowArrow(a) for a in arr], lag_ratio=0.3), run_time=0.8)
        each = T("each step: right 90% of the time, and the steps fail independently", 28, DIM).next_to(steps, DOWN, buff=0.45)
        self.go(s, 1, FadeIn(each))
        data = [("1 step", 0.9, BLUE, "90%"), ("5 steps", 0.59, RED, "59%")]
        labs, bars, vals = self.chart(data, 6.0, x0=-2.0, top=-0.6, step=0.7, size=28)
        mth = T("0.9 × 0.9 × 0.9 × 0.9 × 0.9 = 0.59", 30, GOLD).next_to(bars, DOWN, buff=0.4).set_x(0)
        self.go(s, 2, FadeIn(labs), GrowFromEdge(bars[0], LEFT), GrowFromEdge(bars[1], LEFT), FadeIn(vals), steps[3].animate.set_color(RED), rt=1.0)
        self.wait(2.4); self.play(FadeIn(mth), run_time=0.5)
        wish = T("Errors compound.  The wish: fewer steps that can go wrong.", 32, VIOLET).to_edge(DOWN, buff=0.6)
        self.go(s, 3, Write(wish))
        self.close(s)

        # 3 · A train and a taxi
        s = "train"; self.title(3, "A train and a taxi")
        h = T("Two ways to cross a city", 38, INK).to_edge(UP, buff=1.3)
        self.go(s, 0, Write(h))
        stops = VGroup(*[Dot(radius=0.12, color=BLUE) for _ in range(4)]).arrange(RIGHT, buff=1.0)
        track = Line(stops[0].get_center(), stops[-1].get_center(), color=BLUE, stroke_width=6)
        train = VGroup(track, stops, T("train: tracks laid in advance, a timetable", 28, BLUE).next_to(stops, DOWN, buff=0.3)).shift(LEFT * 3.4 + UP * 0.6)
        self.go(s, 1, Create(track), FadeIn(stops), FadeIn(train[2]), rt=1.0)
        p0 = LEFT * 0.4 + UP * 1.0
        road = VMobject(color=GOLD, stroke_width=6).set_points_as_corners([p0, p0 + RIGHT * 1.2, p0 + RIGHT * 1.2 + DOWN * 0.8, p0 + RIGHT * 2.6 + DOWN * 0.8, p0 + RIGHT * 2.6 + UP * 0.2, p0 + RIGHT * 3.8 + UP * 0.2]).shift(RIGHT * 1.2)
        taxi = T("taxi: picks each turn from the road", 28, GOLD).next_to(road, DOWN, buff=0.5)
        self.go(s, 2, Create(road), FadeIn(taxi), rt=1.2)
        mp = self.rows([("the tracks = code paths that you wrote", VIOLET), ("the train = a workflow", VIOLET), ("the taxi driver = the model in an agent", VIOLET), ("each turn = a tool call that it chooses", VIOLET)], 28, 0.18).to_edge(DOWN, buff=0.6)
        self.go(s, 3, FadeIn(mp[0])); self.wait(1.6); self.play(FadeIn(mp[1]), run_time=0.4); self.wait(1.4); self.play(FadeIn(mp[2]), run_time=0.4); self.wait(1.4); self.play(FadeIn(mp[3]), run_time=0.4)
        self.close(s)

        # 4 · The bot on rails
        s = "rails"; self.title(4, "The assistant on rails")
        h = T("Now put the assistant on rails", 36, INK).to_edge(UP, buff=1.3)
        self.go(s, 0, Write(h))
        st = VGroup(node("find the ID (regex)", BLUE, w=3.4, h=0.8, size=26), node("look up the status", BLUE, w=3.4, h=0.8, size=26), node("one model call", VIOLET, w=3.4, h=0.8, size=26)).arrange(RIGHT, buff=0.6).next_to(h, DOWN, buff=0.8)
        ar = VGroup(self.arrow(st[0], st[1]), self.arrow(st[1], st[2]))
        cl_ = T("code", 26, DIM).next_to(VGroup(st[0], st[1]), UP, buff=0.2)
        self.go(s, 1, FadeIn(st[0]), FadeIn(cl_), GrowArrow(ar[0]), FadeIn(st[1]), rt=1.0)
        one = T("one sentence.  No loop, and the model guesses nothing.", 30, GREEN).next_to(st, DOWN, buff=0.6)
        self.go(s, 2, GrowArrow(ar[1]), FadeIn(st[2]), rt=0.8); self.play(FadeIn(one), run_time=0.5)
        no = T("no ID in the question:  <tt>no payment ID in the question</tt>", 28, RED).next_to(one, DOWN, buff=0.5)
        self.go(s, 3, FadeIn(no))
        self.close(s)

        # 5 · Make a guess
        s = "guess"; self.title(5, "Make a guess")
        g = T("Same question. Which run sends fewer input tokens?", 34, INK).to_edge(UP, buff=1.3)
        g2 = T("Pause, and make a guess.", 30, VIOLET).next_to(g, DOWN, buff=0.2)
        self.go(s, 0, Write(g)); self.wait(2.6); self.play(FadeIn(g2), run_time=0.5)
        wf = VGroup(T("workflow", 30, GREEN), Rectangle(width=1.0, height=0.5, stroke_width=0, fill_color=GREEN, fill_opacity=0.85), T("one call", 24, DIM)).arrange(DOWN, buff=0.25).shift(LEFT * 3.6 + DOWN * 0.6)
        turns = VGroup(*[Rectangle(width=1.0, height=0.5 * k, stroke_width=0, fill_color=GOLD, fill_opacity=0.85) for k in (1, 2, 3)]).arrange(RIGHT, buff=0.25, aligned_edge=DOWN)
        ag = VGroup(T("agent", 30, GOLD), turns, T("turn 1, 2, 3: the whole history again", 24, DIM)).arrange(DOWN, buff=0.25).shift(RIGHT * 2.6 + DOWN * 0.6)
        self.go(s, 1, FadeIn(wf), rt=0.6)
        self.go(s, 2, FadeIn(ag[0]), LaggedStart(*[GrowFromEdge(b, DOWN) for b in turns], lag_ratio=0.5), FadeIn(ag[2]), rt=1.6)
        more = T("each turn costs more than the last", 30, RED).to_edge(DOWN, buff=0.7)
        self.play(FadeIn(more), run_time=0.5)
        self.close(s)

        # 6 · Workflow and agent
        s = "name"; self.title(6, "Workflow and agent")
        h = T("Anthropic draws a line between two designs", 34, INK).to_edge(UP, buff=1.3)
        self.go(s, 0, Write(h))
        wf = VGroup(T("Workflow", 40, GREEN), T("model calls and tools run through", 26, INK), T("code paths that you wrote", 26, INK)).arrange(DOWN, buff=0.15)
        ag = VGroup(T("Agent", 40, GOLD), T("the model chooses", 26, INK), T("its own steps and tools", 26, INK)).arrange(DOWN, buff=0.15)
        cols = VGroup(wf, ag).arrange(RIGHT, buff=2.6).next_to(h, DOWN, buff=0.7)
        self.go(s, 1, FadeIn(wf)); self.wait(3.0); self.play(FadeIn(ag), run_time=0.6)
        e1 = T("classify the ticket, then send it to a queue", 26, GREEN).next_to(wf, DOWN, buff=0.6)
        e2 = T("why did this payment fail? five lookup tools", 26, GOLD).next_to(ag, DOWN, buff=0.6)
        self.go(s, 2, FadeIn(e1))
        self.go(s, 3, FadeIn(e2))
        self.close(s)

        # 7 · The flowchart test
        s = "test"; self.title(7, "The flowchart test")
        r = self.rows([("workflow: cheaper, faster, easier to test", GREEN), ("agent: more flexible, harder to predict", GOLD)], 30, 0.25).to_edge(UP, buff=1.3)
        self.go(s, 0, FadeIn(r))
        t = T("Can you draw the flowchart before the user asks?  Yes: write a workflow.", 30, VIOLET).next_to(r, DOWN, buff=0.6)
        self.go(s, 1, FadeIn(t))
        src = T("Menlo Ventures: 495 US enterprise decision makers", 26, DIM).next_to(t, DOWN, buff=0.6)
        self.go(s, 2, FadeIn(src))
        data = [("true agents", 0.16, GOLD, "16%")]
        labs, bars, vals = self.chart(data, 8.0, x0=-1.6, top=src.get_y() - 0.8, step=0.6, size=28)
        most = T("most: fixed workflows around one model call", 28, INK).next_to(bars, DOWN, buff=0.4).set_x(0)
        self.go(s, 3, FadeIn(labs), GrowFromEdge(bars[0], LEFT), FadeIn(vals), rt=0.8); self.wait(2.4); self.play(FadeIn(most), run_time=0.5)
        sm = T("Mostly workflow, with a small agent inside one step.", 32, VIOLET).to_edge(DOWN, buff=0.6)
        self.go(s, 4, Write(sm))
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        h = T("Does the assistant need an agent?", 36, INK).to_edge(UP, buff=1.3)
        a = T("No. You know every step before the customer asks.", 32, GREEN).next_to(h, DOWN, buff=0.4)
        self.go(s, 0, Write(h)); self.wait(2.2); self.play(FadeIn(a), run_time=0.5)
        m = self.rows([("If you know the steps, lay the tracks in code.", VIOLET), ("Let the model choose only where the path depends on what it finds.", VIOLET)], 30, 0.25).next_to(a, DOWN, buff=0.7)
        self.go(s, 1, FadeIn(m))
        nx = T("Next: guard the tools that move money.", 28, DIM).to_edge(DOWN, buff=0.6)
        self.go(s, 2, FadeIn(nx))
        self.close(s)
