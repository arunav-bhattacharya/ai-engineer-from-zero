"""3Blue1Brown-style twin of "Budgets, traces and three real systems" (w14d3-budgets), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
Numbers from w14/agent_budget.py: step s costs ((3,000 + 2,500 (s - 1)) x $2 + 200 x $10) per million tokens; a run costs
$0.09, $0.30, $1.11 and $4.22 for 5, 10, 20 and 40 steps ($1.35 for 40 with a summary of old steps). A $0.50 cap stops it
after step 13 ($0.49), a $0.25 cap after step 8 ($0.20). Cases from the lesson: Anthropic research, Spotify Honk, Shopify Sidekick.
render: TIMELINE=.../w14d3-budgets.timeline.json manim -r 2560,1440 --fps 30 w14d3-budgets.manim.py BudgetsTraces"""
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


def link(a, b, color=DIM, buff=0.1, dashed=False):
    """An arrow between the nearest sides of two mobjects."""
    dx, dy = b.get_x() - a.get_x(), b.get_y() - a.get_y()
    if abs(dx) > abs(dy) * 1.2:
        A, B = (a.get_right(), b.get_left()) if dx > 0 else (a.get_left(), b.get_right())
    else:
        A, B = (a.get_bottom(), b.get_top()) if dy < 0 else (a.get_top(), b.get_bottom())
    ar = Arrow(A, B, buff=buff, stroke_width=3, color=color, max_tip_length_to_length_ratio=0.25, max_stroke_width_to_length_ratio=8)
    return DashedVMobject(ar, num_dashes=12) if dashed else ar


def rows(items, size=30, buff=0.28):
    """A left-aligned list of (text, colour) rows."""
    return VGroup(*[T(t, size, c) for t, c in items]).arrange(DOWN, buff=buff, aligned_edge=LEFT)


def bars(vals, labels, colors, unit=1.0, w=0.9, buff=0.7, size=26, tops=None):
    """Bars on a common floor, a label under each and an optional value on top."""
    g = VGroup(*[Rectangle(width=w, height=max(0.02, v * unit), stroke_width=0, fill_color=c, fill_opacity=0.85) for v, c in zip(vals, colors)])
    g.arrange(RIGHT, buff=buff, aligned_edge=DOWN)
    ls = VGroup(*[T(l, size, DIM).next_to(b, DOWN, buff=0.18) for b, l in zip(g, labels)])
    ts = VGroup(*[T(t, size, c).next_to(b, UP, buff=0.12) for b, t, c in zip(g, tops, colors)]) if tops else VGroup()
    return g, ls, ts


def cost(s):
    return ((3000 + 2500 * (s - 1)) * 2 + 2000) / 1e6


def spent(s):
    return sum(cost(i) for i in range(1, s + 1))


class BudgetsTraces(Scene):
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

    def fin(self, sid, k, *anims, rt=0.6):  # the last line: drawn by the scene end minus 1.6 s
        self.until(min(self.line(sid, k), SC[sid]["end"] - 1.75 - rt))
        self.play(*anims, run_time=rt)

    def close(self, sid):
        self.until(SC[sid]["end"] - 0.55)
        if self.mobjects:
            self.play(*[FadeOut(m) for m in self.mobjects], run_time=0.45)
        self.until(SC[sid]["end"])

    def title(self, n, text):
        self.add(T(f"<b>{n}</b>    {text}", 28, DIM).to_corner(UL, buff=0.45))

    def construct(self):
        # 1 · The question
        s = "ask"; self.title(1, "The question")
        q = T("What stops a run that never ends?", 42, INK).shift(UP * 2.2)
        self.go(s, 0, Write(q), rt=1.0)
        ag, md, tl = node("agent", VIOLET, w=2.2), node("model", BLUE, w=2.2), node("tool", GREEN, w=2.0)
        ag.shift(LEFT * 3.5); md.shift(RIGHT * 1.0 + UP * 0.6); tl.shift(RIGHT * 1.0 + DOWN * 1.0)
        a1, a2 = link(ag, md), link(ag, tl)
        self.play(FadeIn(ag), FadeIn(md), FadeIn(tl), GrowArrow(a1), GrowArrow(a2), run_time=0.8)
        ans = T("first answer: the model decides when to stop", 30, GOLD).shift(DOWN * 2.3)
        self.go(s, 1, FadeIn(ans), rt=0.6)
        e = T("Is that enough?", 40, VIOLET).next_to(md, RIGHT, buff=1.0)
        self.go(s, 2, Write(e), rt=0.6)
        self.close(s)

        # 2 · What you know
        s = "familiar"; self.title(2, "What you know")
        h = T("a velocity limit on a payments platform", 34, INK).shift(UP * 2.3)
        self.go(s, 0, Write(h), rt=0.9)
        ax = Axes(x_range=[0, 10, 1], y_range=[0, 6, 1], x_length=7, y_length=3, tips=False, axis_config={"color": DIM}).shift(DOWN * 0.3 + LEFT * 1.5)
        lim = DashedLine(ax.c2p(0, 4), ax.c2p(10, 4), color=RED)
        ll = T("the limit", 26, RED).next_to(lim, RIGHT, buff=0.2)
        xl = T("payments in one time window", 24, DIM).next_to(ax, DOWN, buff=0.2)
        self.go(s, 1, Create(ax), Create(lim), FadeIn(ll), FadeIn(xl), rt=0.8)
        hs = [1, 2, 3, 4, 4, 4]
        bs = VGroup(*[Rectangle(width=0.5, height=ax.c2p(0, v)[1] - ax.c2p(0, 0)[1], stroke_width=0, fill_color=GREEN if v < 4 else GOLD, fill_opacity=0.8).move_to(ax.c2p(i + 1, 0), aligned_edge=DOWN) for i, v in enumerate(hs)])
        self.play(LaggedStart(*[GrowFromEdge(b, DOWN) for b in bs], lag_ratio=0.2), run_time=1.0)
        c = T("checked in code, before each payment", 30, GREEN).shift(DOWN * 2.6)
        self.go(s, 2, Write(c), rt=0.8)
        n = T("Nobody asks the customer to stop.", 30, VIOLET).move_to(RIGHT * 3.9 + DOWN * 0.9)
        self.mid(s, 2, 0.55, FadeIn(n), rt=0.5)
        self.close(s)

        # 3 · Let the model stop?
        s = "break"; self.title(3, "Let the model stop?")
        p = T("The obvious plan: the model decides, and the bill comes later", 30, GOLD).shift(UP * 2.5)
        self.go(s, 0, FadeIn(p), rt=0.6)
        calls = VGroup(*[node("same tool, same arguments", RED, w=4.6, h=0.55, size=22) for _ in range(4)]).arrange(DOWN, buff=0.12).shift(LEFT * 3.6 + UP * 0.3)
        self.go(s, 1, LaggedStart(*[FadeIn(c, shift=DOWN * 0.15) for c in calls], lag_ratio=0.5), rt=1.8)
        hist = T("every step sends the whole history again", 28, INK).shift(LEFT * 3.4 + DOWN * 1.8)
        self.go(s, 2, FadeIn(hist), rt=0.6)
        b, ls, ts = bars([0.09, 0.30, 1.11, 4.22], ["5", "10", "20", "40 steps"], [GREEN, GREEN, GOLD, RED], unit=0.85, w=0.8, buff=0.45, tops=["$0.09", "$0.30", "$1.11", "$4.22"])
        g = VGroup(b, ls, ts).shift(RIGHT * 3.4 + DOWN * 0.4)
        self.go(s, 3, LaggedStart(*[AnimationGroup(GrowFromEdge(x, DOWN), FadeIn(t), FadeIn(l)) for x, t, l in zip(b, ts, ls)], lag_ratio=0.4), rt=2.0)
        late = T("The bill comes too late to stop it.", 34, RED).to_edge(DOWN, buff=0.4)
        self.fin(s, 4, Write(late), rt=0.8)
        self.close(s)

        # 4 · A prepaid card
        s = "analogy"; self.title(4, "A prepaid card")
        h = T("A prepaid card on a city train", 36, INK).shift(UP * 2.5)
        self.go(s, 0, Write(h), rt=0.7)
        card, gate, train = node("card balance", GOLD, w=3.0), node("the gate", VIOLET, w=2.4), node("train", BLUE, w=2.0)
        VGroup(card, gate, train).arrange(RIGHT, buff=1.2).shift(UP * 0.9)
        a1, a2 = link(card, gate), link(gate, train)
        rd = T("reads the balance before each trip", 26, DIM).next_to(gate, DOWN, buff=0.25)
        self.go(s, 1, FadeIn(card), FadeIn(gate), FadeIn(train), GrowArrow(a1), GrowArrow(a2), FadeIn(rd), rt=1.0)
        shut = Cross(a2, stroke_color=RED, stroke_width=5).scale(0.5)
        self.mid(s, 1, 0.6, Create(shut), rt=0.5)
        rule = T("The rule lives in the gate.", 30, GREEN).shift(DOWN * 0.6)
        self.go(s, 2, FadeIn(rule), rt=0.5)
        mp = rows([("balance = the spend cap of one run", VIOLET), ("gate = your code, before every model call", VIOLET)], 30).shift(DOWN * 1.6)
        self.go(s, 3, FadeOut(rule), FadeIn(mp[0]), rt=0.6)
        self.mid(s, 3, 0.5, FadeIn(mp[1]), rt=0.5)
        brk = T("Where it breaks: each agent step costs more than the step before it.", 28, RED).to_edge(DOWN, buff=0.35)
        self.go(s, 4, FadeIn(brk), rt=0.6)
        self.close(s)

        # 5 · Budgets in code
        s = "name"; self.title(5, "Budgets in code")
        nm = T("A budget, checked in code", 44, VIOLET).shift(UP * 2.4)
        sub = T("It must not depend on the model.", 28, DIM).next_to(nm, DOWN, buff=0.2)
        self.go(s, 0, Write(nm), FadeIn(sub), rt=1.0)
        bud = VGroup(*[VGroup(T(f"<b>{i + 1}</b>", 30, GOLD), T(t, 30, c)).arrange(RIGHT, buff=0.35) for i, (t, c) in enumerate(
            [("a maximum number of steps", INK), ("a maximum spend per run, in dollars", INK), ("a time limit on the wall clock", INK), ("a kill switch", RED)])]).arrange(DOWN, buff=0.3, aligned_edge=LEFT).shift(LEFT * 2.6 + DOWN * 0.6)
        self.go(s, 1, FadeIn(bud[0]), rt=0.4)
        self.mid(s, 1, 0.3, FadeIn(bud[1]), rt=0.4)
        self.mid(s, 1, 0.7, FadeIn(bud[2]), rt=0.4)
        self.go(s, 2, FadeIn(bud[3]), rt=0.4)
        hb = rows([("tool errors: structured data", GOLD), ("summarize old steps", GOLD), ("40 tool calls: over 100,000 tokens", DIM)], 28).shift(RIGHT * 3.8 + DOWN * 0.6)
        self.go(s, 3, FadeIn(hb[0]), rt=0.5)
        self.go(s, 4, FadeIn(hb[1]), rt=0.5)
        self.mid(s, 4, 0.4, FadeIn(hb[2]), rt=0.5)
        self.close(s)

        # 6 · Make a guess
        s = "predict"; self.title(6, "Make a guess")
        ax = Axes(x_range=[0, 40, 5], y_range=[0, 4.5, 1], x_length=7.6, y_length=4.4, tips=False, axis_config={"color": DIM, "include_numbers": False}).shift(LEFT * 2.0 + DOWN * 0.4)
        xl = T("steps", 24, DIM).next_to(ax.x_axis, DOWN, buff=0.2)
        yl = T("dollars spent", 24, DIM).next_to(ax.y_axis, UP, buff=0.15)
        curve = VMobject(color=BLUE, stroke_width=4).set_points_as_corners([ax.c2p(k, spent(k)) for k in range(0, 41)])
        self.go(s, 0, Create(ax), FadeIn(xl), FadeIn(yl), Create(curve), rt=1.2)
        def cap(v, col, k, txt):
            ln = DashedLine(ax.c2p(0, v), ax.c2p(40, v), color=col)
            lb = T(txt, 24, col).next_to(ln, RIGHT, buff=0.15)
            dot = Dot(ax.c2p(k, spent(k)), color=col, radius=0.09)
            return ln, lb, dot
        c1 = cap(0.5, GOLD, 13, "cap $0.50")
        self.play(Create(c1[0]), FadeIn(c1[1]), run_time=0.6)
        r1 = T("stops after step 13, at $0.49", 30, GOLD).shift(RIGHT * 4.0 + UP * 2.2)
        self.go(s, 1, FadeIn(c1[2], scale=2), FadeIn(r1), rt=0.6)
        c2 = cap(0.25, GREEN, 8, "cap $0.25")
        c2[1].shift(DOWN * 0.15)
        self.go(s, 2, Create(c2[0]), FadeIn(c2[1]), rt=0.6)
        gq = T("Make a guess: after which step?", 30, VIOLET).shift(RIGHT * 4.0 + UP * 1.4)
        self.go(s, 3, Write(gq), rt=0.7)
        r2 = T("stops after step 8, at $0.20", 30, GREEN).move_to(gq)
        self.go(s, 4, FadeIn(c2[2], scale=2), ReplacementTransform(gq, r2), rt=0.6)
        e = rows([("early steps: cheap", INK), ("late steps: cost the most", GOLD)], 28).shift(RIGHT * 4.0 + UP * 0.4)
        self.mid(s, 4, 0.5, FadeIn(e), rt=0.5)
        comp = T("with a summary of old steps: 40 steps cost $1.35", 28, VIOLET).shift(RIGHT * 2.6 + DOWN * 3.0)
        self.go(s, 5, FadeIn(comp), rt=0.6)
        self.close(s)

        # 7 · Traces and evals
        s = "guard"; self.title(7, "Traces and evals")
        h = T("Two more points: traces and evals", 36, INK).shift(UP * 2.5)
        self.go(s, 0, Write(h), rt=0.8)
        sp = VGroup(node("span: model call", BLUE, w=3.6, h=0.6, size=24), node("span: tool call", GREEN, w=3.6, h=0.6, size=24), node("span: model call", BLUE, w=3.6, h=0.6, size=24))
        for i, x in enumerate(sp):
            x.move_to(LEFT * 3.4 + UP * (1.2 - 0.75 * i) + RIGHT * 0.5 * i)
        self.go(s, 1, LaggedStart(*[FadeIn(x, shift=RIGHT * 0.2) for x in sp], lag_ratio=0.4), rt=1.2)
        sd = T("a span: one timed step in the trace of a run", 26, DIM).shift(LEFT * 2.6 + DOWN * 1.0)
        self.mid(s, 1, 0.55, FadeIn(sd), rt=0.5)
        ot = T("OpenTelemetry GenAI names", 30, VIOLET).shift(RIGHT * 3.4 + UP * 1.2)
        self.go(s, 2, FadeIn(ot), rt=0.5)
        uses = rows([("replay of any run", INK), ("alerts on loops and budgets", INK), ("private: traces hold user data", GOLD)], 28).next_to(ot, DOWN, buff=0.4)
        self.go(s, 3, FadeIn(uses[0]), FadeIn(uses[1]), rt=0.5)
        self.mid(s, 3, 0.55, FadeIn(uses[2]), rt=0.5)
        ev = T("Evals: score each step, and the final answer", 30, GREEN).shift(DOWN * 2.0)
        self.go(s, 4, Write(ev), rt=0.8)
        pk = MathTex(r"\text{pass}^k:\ \text{every one of } k \text{ tries must pass}", font_size=36, color=GOLD).shift(DOWN * 2.9)
        self.go(s, 5, Write(pk), rt=0.9)
        self.close(s)

        # 8 · Three real systems
        s = "cases"; self.title(8, "Three real systems")
        h = T("Three published systems. Cite one for a design choice.", 32, INK).shift(UP * 2.5)
        self.go(s, 0, Write(h), rt=0.9)
        cols = VGroup(*[VGroup(T(a, 32, c), T(b, 24, DIM)).arrange(DOWN, buff=0.15) for a, b, c in
                        [("Anthropic", "research system", BLUE), ("Spotify", "Honk, a coding agent", GREEN), ("Shopify", "Sidekick, an assistant", VIOLET)]]).arrange(RIGHT, buff=1.4).shift(UP * 1.3)
        pts = [rows([("lead agent, plan in memory", INK), ("3 to 5 subagents in parallel", INK), ("pays for broad research", GOLD)], 22),
               rows([("a container, limited permissions", INK), ("over 1,500 merged pull requests", INK), ("checks in code, an LLM judge", INK), ("judge vetoes about 1 in 4", GOLD)], 22),
               rows([("past 50 tools: a tangle of rules", RED), ("each tool returns its guidance", GREEN), ("judges vs experts: 0.02, then 0.61", INK), ("human baseline: 0.69", GOLD)], 22)]
        for c, p_ in zip(cols, pts):
            p_.next_to(c, DOWN, buff=0.45)
        self.go(s, 1, FadeIn(cols[0]), FadeIn(pts[0][0]), FadeIn(pts[0][1]), rt=0.6)
        self.go(s, 2, FadeIn(pts[0][2]), rt=0.5)
        self.go(s, 3, FadeIn(cols[1]), FadeIn(pts[1][0]), rt=0.6)
        self.mid(s, 3, 0.6, FadeIn(pts[1][1]), rt=0.5)
        self.go(s, 4, FadeIn(pts[1][2]), rt=0.5)
        self.mid(s, 4, 0.55, FadeIn(pts[1][3]), rt=0.5)
        self.go(s, 5, FadeIn(cols[2]), FadeIn(pts[2][0]), rt=0.6)
        self.go(s, 6, FadeIn(pts[2][1]), rt=0.5)
        self.mid(s, 6, 0.5, FadeIn(pts[2][2]), FadeIn(pts[2][3]), rt=0.5)
        self.close(s)

        # 9 · The moral
        s = "moral"; self.title(9, "The moral")
        q = T("What stops a run that never ends?", 38, INK).shift(UP * 2.3)
        self.go(s, 0, Write(q), rt=0.8)
        cd = VGroup(node("code: steps, dollars, time", GREEN, w=4.8), node("a kill switch", RED, w=2.8)).arrange(RIGHT, buff=0.6).shift(UP * 0.8)
        self.go(s, 1, FadeIn(cd[0]), rt=0.5)
        self.mid(s, 1, 0.6, FadeIn(cd[1]), rt=0.5)
        te = T("traces replay each run, and evals score every step", 30, INK).shift(DOWN * 0.4)
        self.go(s, 2, FadeIn(te), rt=0.5)
        m = T("A cap is the only thing between a loop and the bill.", 36, GOLD).shift(DOWN * 1.5)
        self.go(s, 3, Write(m), rt=0.9)
        n = T("Next: Concept drill", 28, VIOLET).to_edge(DOWN, buff=0.5)
        self.fin(s, 4, FadeIn(n), rt=0.5)
        self.close(s)
