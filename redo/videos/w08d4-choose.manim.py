"""3Blue1Brown-style twin of "Three requests, three decisions" (w08d4-choose), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
Razorpay merchant-risk agent: workflow, branch explosion at up to 40 nodes, single agent, planner with parallel fetchers. tau-bench: best GPT-4o agent under 50 percent; retail pass on all 8 tries about 25 percent.
render: TIMELINE=.../w08d4-choose.timeline.json manim -r 2560,1440 --fps 30 w08d4-choose.manim.py ThreeRequests"""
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


class ThreeRequests(Scene):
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
        # 1 · When does a workflow win?
        s = "pickup"; self.title(1, "When does a workflow win?")
        a = T("Anthropic: start simple", 38, GREEN).shift(UP * 1.6)
        self.go(s, 0, Write(a), rt=0.8)
        sc = VGroup(T("latency, cost", 30, RED), T("better results", 30, GREEN)).arrange(RIGHT, buff=2.6).shift(DOWN * 0.2)
        tr = DoubleArrow(sc[0].get_right(), sc[1].get_left(), buff=0.3, color=DIM, stroke_width=3)
        tl = T("an agentic system trades", 26, DIM).next_to(tr, UP, buff=0.2)
        self.go(s, 1, FadeIn(sc), GrowFromCenter(tr), FadeIn(tl), rt=0.8)
        wo = T("Use one only when the gain is worth it.", 30, GOLD).to_edge(DOWN, buff=0.8)
        self.mid(s, 1, 0.55, FadeIn(wo), rt=0.5)
        self.close(s)

        # 2 · The workflow test
        s = "test"; self.title(2, "The workflow test")
        it = VGroup(*[VGroup(Text("✓", color=GREEN, font_size=32), T(x, 30, INK)).arrange(RIGHT, buff=0.35) for x in
                      ["You can write the steps down in advance.", "A rule decides the outcome.", "The same input must give the same path.",
                       "Cost and time matter.", "You want to test each step alone."]]).arrange(DOWN, buff=0.35, aligned_edge=LEFT)
        self.go(s, 0, FadeIn(it[0], shift=RIGHT * 0.2), rt=0.5)
        self.mid(s, 0, 0.6, FadeIn(it[1], shift=RIGHT * 0.2), rt=0.5)
        self.go(s, 1, FadeIn(it[2], shift=RIGHT * 0.2), rt=0.5)
        self.mid(s, 1, 0.45, FadeIn(it[3], shift=RIGHT * 0.2), rt=0.5)
        self.mid(s, 1, 0.7, FadeIn(it[4], shift=RIGHT * 0.2), rt=0.5)
        self.close(s)

        # 3 · Steps known: a workflow
        s = "rule"; self.title(3, "Steps known: a workflow")
        r = VGroup(node("steps written down?", GOLD, w=4.0), node("workflow", GREEN, w=2.6)).arrange(RIGHT, buff=1.4).shift(UP * 0.5)
        ra = arr(r[0], r[1]); yl = T("yes", 26, GREEN).next_to(ra, UP, buff=0.1)
        self.go(s, 0, FadeIn(r[0]), GrowArrow(ra), FadeIn(yl), FadeIn(r[1]), rt=0.8)
        mb = T("most bill-payment features pass", 30, INK).shift(DOWN * 1.2)
        self.mid(s, 0, 0.55, FadeIn(mb), rt=0.5)
        self.close(s)

        # 4 · Request one: a reminder
        s = "r1"; self.title(4, "Request one: a reminder")
        q = T("“Send a reminder 3 days before each due date.”", 32, INK).shift(UP * 1.8)
        self.go(s, 0, FadeIn(q), rt=0.6)
        bx, ar = chain(["query the bills", "compare dates", "send a message"], [GREEN, GREEN, GREEN], w=3.0, buff=0.6)
        VGroup(bx, ar).shift(DOWN * 0.1)
        self.go(s, 1, LaggedStart(*[FadeIn(b_) for b_ in bx], lag_ratio=0.4), Create(ar), rt=1.2)
        v = T("a template: no agent, perhaps no model", 30, GREEN).shift(DOWN * 1.7)
        self.mid(s, 1, 0.6, FadeIn(v), rt=0.5)
        self.close(s)

        # 5 · Request two: a fee question
        s = "r2"; self.title(5, "Request two: a fee question")
        q = T("“Answer questions about fees from the policy docs.”", 32, INK).shift(UP * 1.8)
        self.go(s, 0, FadeIn(q), rt=0.6)
        bx, ar = chain(["search", "answer with citations"], [BLUE, BLUE], w=3.8, buff=1.0)
        VGroup(bx, ar).shift(DOWN * 0.1)
        self.mid(s, 0, 0.6, FadeIn(bx), Create(ar), rt=0.8)
        v = T("your RAG bot: a workflow. The model writes, your code fixes the path.", 28, GREEN).shift(DOWN * 1.7)
        self.go(s, 1, FadeIn(v), rt=0.6)
        self.close(s)

        # 6 · Request three: a failed AutoPay
        s = "r3"; self.title(6, "Request three: a failed AutoPay")
        q = T("“Why did AutoPay fail 3 months in a row? Suggest a fix.”", 30, INK).shift(UP * 2.3)
        self.go(s, 0, FadeIn(q), rt=0.6)
        root = node("failed AutoPay", RED, w=3.0).shift(LEFT * 4.2 + DOWN * 0.1)
        cs = VGroup(node("closed bank account", GOLD, w=3.6, h=0.7, size=24), node("new due date", GOLD, w=3.6, h=0.7, size=24), node("card limit", GOLD, w=3.6, h=0.7, size=24)).arrange(DOWN, buff=0.35).shift(DOWN * 0.1 + RIGHT * 0.2)
        ca = VGroup(*[Arrow(root.get_right(), c_.get_left(), buff=0.1, color=DIM, stroke_width=3, max_tip_length_to_length_ratio=0.12) for c_ in cs])
        nx = VGroup(*[T("next lookup " + k, 24, DIM).next_to(c_, RIGHT, buff=0.4) for k, c_ in zip("ABC", cs)])
        self.go(s, 1, FadeIn(root), LaggedStart(*[AnimationGroup(GrowArrow(a_), FadeIn(c_)) for a_, c_ in zip(ca, cs)], lag_ratio=0.3), rt=1.2)
        self.mid(s, 1, 0.6, FadeIn(nx), rt=0.6)
        br = T("Every branch by hand: slow to build, easy to break.", 30, RED).to_edge(DOWN, buff=0.5)
        self.go(s, 2, FadeIn(br), rt=0.5)
        self.close(s)

        # 7 · A track or a search party
        s = "party"; self.title(7, "A track or a search party")
        trk = VGroup(Line(LEFT * 2.6, RIGHT * 2.6, color=DIM, stroke_width=4).shift(UP * 0.08), Line(LEFT * 2.6, RIGHT * 2.6, color=DIM, stroke_width=4).shift(DOWN * 0.08))
        trk.add(*[Line(UP * 0.18, DOWN * 0.18, color=DIM, stroke_width=3).shift(RIGHT * x) for x in np.arange(-2.4, 2.6, 0.4)])
        trk.shift(LEFT * 3.3 + UP * 0.8)
        tr = Dot(trk.get_left(), radius=0.13, color=GREEN)
        tl = T("train: a track laid in advance", 26, GREEN).next_to(trk, DOWN, buff=0.35)
        pts = [RIGHT * 1.2 + DOWN * 0.2, RIGHT * 2.2 + UP * 1.2, RIGHT * 3.4 + UP * 0.2, RIGHT * 4.4 + UP * 1.4, RIGHT * 5.4 + UP * 0.6]
        path = VMobject(color=GOLD, stroke_width=3).set_points_smoothly(pts)
        clues = VGroup(*[Dot(p, radius=0.08, color=GOLD) for p in pts])
        pl = T("search party: where each clue leads", 26, GOLD).next_to(path, DOWN, buff=0.4)
        self.go(s, 0, Create(trk), FadeIn(tr), FadeIn(tl), rt=0.7)
        self.play(tr.animate.move_to(trk.get_right()), run_time=1.0)
        self.mid(s, 0, 0.6, FadeIn(clues), Create(path), FadeIn(pl), rt=1.2)
        mp = T("track = workflow    search party = agent    request three needs a search party", 26, VIOLET).to_edge(DOWN, buff=0.6)
        self.go(s, 1, FadeIn(mp), rt=0.6)
        self.close(s)

        # 8 · Signs of an agent task
        s = "signs"; self.title(8, "Signs of an agent task")
        g = T("OpenAI guide: signs of an agent task", 28, DIM).shift(UP * 2.0)
        sg = VGroup(node("decisions that need judgment", VIOLET, w=4.2, h=0.85, size=24), node("rules too tangled to maintain", VIOLET, w=4.2, h=0.85, size=24), node("a lot of unstructured data", VIOLET, w=4.2, h=0.85, size=24)).arrange(DOWN, buff=0.35).shift(DOWN * 0.2)
        self.go(s, 0, FadeIn(g), rt=0.4)
        self.mid(s, 0, 0.3, LaggedStart(*[FadeIn(x) for x in sg], lag_ratio=0.5), rt=2.0)
        self.close(s)

        # 9 · Bound the agent
        s = "bound"; self.title(9, "Bound the agent")
        ag = node("agent", VIOLET, w=2.4, h=1.0).shift(UP * 0.4 + LEFT * 3.2)
        lim = VGroup(T("read tools only", 26, INK), T("a tool that sends the case to a person", 26, INK), T("8 steps at most", 26, INK), T("a person approves the fix", 26, INK)).arrange(DOWN, buff=0.18, aligned_edge=LEFT).next_to(ag, RIGHT, buff=0.8)
        self.go(s, 0, FadeIn(ag), rt=0.4)
        self.mid(s, 0, 0.2, LaggedStart(*[FadeIn(x) for x in lim], lag_ratio=0.6), rt=2.4)
        wf = RoundedRectangle(corner_radius=0.3, width=12.6, height=3.6, stroke_color=GREEN, stroke_width=3).shift(UP * 0.4)
        wl = T("workflow", 26, GREEN).next_to(wf, UP, buff=0.1).align_to(wf, LEFT).shift(RIGHT * 0.3)
        q = T("timeouts, runs that hit the cap: to the support queue", 26, GOLD).next_to(wf, DOWN, buff=0.3)
        self.go(s, 1, Create(wf), FadeIn(wl), rt=0.8)
        self.mid(s, 1, 0.5, FadeIn(q), rt=0.5)
        self.close(s)

        # 10 · Real systems mix both
        s = "razorpay"; self.title(10, "Real systems mix both")
        h = T("Razorpay merchant-risk agent", 30, DIM).shift(UP * 2.2)
        st = VGroup(node("workflow", GREEN, w=2.4, h=0.8, size=24), node("single agent", VIOLET, w=2.6, h=0.8, size=24), node("planner + parallel fetchers", VIOLET, w=4.4, h=0.8, size=24)).arrange(RIGHT, buff=0.7).shift(UP * 0.6)
        sa = VGroup(arr(st[0], st[1]), arr(st[1], st[2]))
        be = T("branch explosion: up to 40 nodes", 26, RED).next_to(st[0], DOWN, buff=0.35)
        self.go(s, 0, FadeIn(h), FadeIn(st[0]), rt=0.6)
        self.mid(s, 0, 0.6, FadeIn(be), rt=0.5)
        self.go(s, 1, GrowArrow(sa[0]), FadeIn(st[1]), rt=0.6)
        self.mid(s, 1, 0.3, GrowArrow(sa[1]), FadeIn(st[2]), rt=0.6)
        fr = T("Fixed rules in code still run before any model call.", 30, GREEN).to_edge(DOWN, buff=0.8)
        self.mid(s, 1, 0.6, FadeIn(fr), rt=0.5)
        self.close(s)

        # 11 · Cost and reliability
        s = "tau"; self.title(11, "Cost and reliability")
        c = T("agents: about 4x the tokens of a chat, and paths that change", 28, INK).shift(UP * 2.2)
        self.go(s, 0, FadeIn(c), rt=0.6)
        tb = T("Sierra tau-bench", 28, DIM).shift(UP * 1.3)
        self.mid(s, 0, 0.7, FadeIn(tb), rt=0.4)
        bars, labs = bar_chart([50, 25], ["best GPT-4o agent: under 50%", "retail, all 8 tries pass: about 25%"], [GOLD, RED], unit=0.045, w=1.4, buff=3.4, size=26)
        VGroup(bars, labs).shift(DOWN * 1.0)
        self.go(s, 1, GrowFromEdge(bars[0], DOWN), FadeIn(labs[0]), rt=0.7)
        self.mid(s, 1, 0.55, GrowFromEdge(bars[1], DOWN), FadeIn(labs[1]), rt=0.7)
        self.close(s)

        # 12 · The moral
        s = "moral"; self.title(12, "The moral")
        wf = RoundedRectangle(corner_radius=0.3, width=9.0, height=2.4, stroke_color=GREEN, stroke_width=3).shift(UP * 0.3)
        wl = T("workflow: the steps you can write down", 28, GREEN).next_to(wf, UP, buff=0.15)
        ag = node("agent: the part whose path depends on what it finds", VIOLET, w=7.4, h=0.9, size=26).move_to(wf)
        self.go(s, 0, Create(wf), FadeIn(wl), rt=0.8)
        self.mid(s, 0, 0.5, FadeIn(ag), rt=0.6)
        n = T("Next: Agent patterns", 30, GOLD).to_edge(DOWN, buff=0.6)
        self.go(s, 1, FadeIn(n), rt=0.5)
        self.close(s)
