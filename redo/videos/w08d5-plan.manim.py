"""3Blue1Brown-style twin of "Plan first, check the plan, then run" (w08d5-plan), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
plan_check.py check_plan: tool names, argument types, amount under the 500 limit, step limit, no repeats; after 3 plans a person takes over. Kambhampati et al.: LLMs cannot plan or check plans alone.
render: TIMELINE=.../w08d5-plan.timeline.json manim -r 2560,1440 --fps 30 w08d5-plan.manim.py PlanCheckRun"""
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


class PlanCheckRun(Scene):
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
        # 1 · Plan first, then run
        s = "pickup"; self.title(1, "Plan first, then run")
        lp = VGroup(T("agent loop", 30, DIM), T("one step at a time", 26, INK)).arrange(DOWN, buff=0.15).shift(LEFT * 3.6 + UP * 1.4)
        self.go(s, 0, FadeIn(lp), rt=0.6)
        pe = VGroup(T("plan-then-execute", 30, GOLD), T("split in two", 26, INK)).arrange(DOWN, buff=0.15).shift(RIGHT * 3.2 + UP * 1.4)
        self.mid(s, 0, 0.65, FadeIn(pe), rt=0.5)
        pl = node("planner call", VIOLET, w=2.8); plan = code(["1. get_bill(...)", "2. pay(...)", "3. notify(...)"], 24); rn = node("plain code runs it", GREEN, w=3.4)
        VGroup(pl, plan, rn).arrange(RIGHT, buff=0.8).shift(DOWN * 1.0)
        self.go(s, 1, FadeIn(pl), GrowArrow(arr(pl, plan)), FadeIn(plan), rt=0.8)
        self.mid(s, 1, 0.6, GrowArrow(arr(plan, rn)), FadeIn(rn), rt=0.6)
        self.close(s)

        # 2 · What planning buys
        s = "gains"; self.title(2, "What planning buys")
        h = T("LangChain write-up: the gains", 28, DIM).shift(UP * 2.2)
        g = rows([("fewer calls to the big model", GREEN), ("cheaper executors", GREEN), ("better plans: the model thinks through every step", GREEN)], 32, 0.45).shift(UP * 0.4)
        self.go(s, 0, FadeIn(h), LaggedStart(*[FadeIn(x, shift=RIGHT * 0.2) for x in g], lag_ratio=0.7), rt=2.4)
        ex = T("executor: the code or small model that runs each step", 28, GOLD).to_edge(DOWN, buff=0.9)
        self.go(s, 1, FadeIn(ex), rt=0.6)
        self.close(s)

        # 3 · A flight plan
        s = "flight"; self.title(3, "A flight plan")
        route = VMobject(color=BLUE, stroke_width=3).set_points_smoothly([LEFT * 5 + DOWN * 0.2, LEFT * 2 + UP * 1.2, RIGHT * 1 + UP * 0.4, RIGHT * 4 + UP * 1.4])
        wps = VGroup(*[Dot(p, radius=0.08, color=BLUE) for p in [LEFT * 5 + DOWN * 0.2, LEFT * 2 + UP * 1.2, RIGHT * 1 + UP * 0.4, RIGHT * 4 + UP * 1.4]])
        tw = node("tower checks", GOLD, w=2.8).shift(DOWN * 1.5 + RIGHT * 2.0)
        self.go(s, 0, Create(route), FadeIn(wps), rt=1.0)
        self.mid(s, 0, 0.6, FadeIn(tw), rt=0.5)
        mp = rows([("route = the plan", VIOLET), ("tower = your checker", VIOLET), ("take-off = the first tool call", VIOLET)], 26, 0.18).shift(DOWN * 1.6 + LEFT * 3.4)
        self.go(s, 1, LaggedStart(*[FadeIn(x) for x in mp], lag_ratio=0.6), rt=1.8)
        self.close(s)

        # 4 · An outside checker
        s = "kamb"; self.title(4, "An outside checker")
        b = T("A written plan can be checked before anything runs.", 30, GREEN).shift(UP * 2.0)
        self.go(s, 0, FadeIn(b), rt=0.6)
        k = VGroup(T("Kambhampati and colleagues:", 28, DIM), T("LLMs cannot plan, or check their own plans, alone", 30, INK)).arrange(DOWN, buff=0.2).shift(UP * 0.6)
        self.mid(s, 0, 0.45, FadeIn(k), rt=0.6)
        llm = node("LLM planner", VIOLET, w=3.0); chk = node("<tt>check_plan</tt>, plain code", GOLD, w=4.2)
        VGroup(llm, chk).arrange(RIGHT, buff=1.4).shift(DOWN * 1.2)
        self.go(s, 1, FadeIn(llm), GrowArrow(arr(llm, chk)), FadeIn(chk), rt=0.8)
        fl = T("in <tt>plan_check.py</tt>", 24, DIM).next_to(chk, DOWN, buff=0.2)
        self.mid(s, 1, 0.6, FadeIn(fl), rt=0.4)
        self.close(s)

        # 5 · Four checks in code
        s = "checks"; self.title(5, "Four checks in code")
        ck = VGroup(*[VGroup(Text("✓", color=GREEN, font_size=32), T(x, 30, INK)).arrange(RIGHT, buff=0.35) for x in
                      ["every tool name exists", "every step: exactly the arguments its tool needs, right types", "amounts under the limit, plan under the step limit", "no step repeats"]]).arrange(DOWN, buff=0.45, aligned_edge=LEFT)
        self.go(s, 0, FadeIn(ck[0], shift=RIGHT * 0.2), rt=0.5)
        self.mid(s, 0, 0.4, FadeIn(ck[1], shift=RIGHT * 0.2), rt=0.5)
        self.go(s, 1, FadeIn(ck[2], shift=RIGHT * 0.2), rt=0.5)
        self.mid(s, 1, 0.6, FadeIn(ck[3], shift=RIGHT * 0.2), rt=0.5)
        self.close(s)

        # 6 · A plan that fails the check
        s = "reject"; self.title(6, "A plan that fails the check")
        plan = code(["1. get_bill(id)", "2. pay(amount=900)"], 28).shift(LEFT * 3.4 + UP * 0.8)
        self.go(s, 0, FadeIn(plan), rt=0.6)
        msg = code(["step 2: amount 900 is over the 500 limit"], 26, RED).shift(RIGHT * 2.4 + DOWN * 0.6)
        self.mid(s, 0, 0.45, FadeIn(msg), rt=0.6)
        nr = T("Nothing runs.", 40, GOLD).to_edge(DOWN, buff=0.8)
        self.mid(s, 0, 0.88, FadeIn(nr), rt=0.4)
        self.close(s)

        # 7 · When a step fails
        s = "reflect"; self.title(7, "When a step fails")
        st = node("a step fails", RED, w=2.8).shift(LEFT * 4.2 + UP * 1.2)
        rf = node("reflect: what went wrong?", GOLD, w=4.2).shift(RIGHT * 1.6 + UP * 1.2)
        self.go(s, 0, FadeIn(st), rt=0.5)
        self.mid(s, 0, 0.5, GrowArrow(arr(st, rf)), FadeIn(rf), rt=0.6)
        rx = T("Reflexion: a short note about the failure, used on the next try", 28, VIOLET).shift(UP * 0.0)
        self.go(s, 1, FadeIn(rx), rt=0.6)
        cy = VGroup(node("error + results", RED, w=2.8, h=0.75, size=24), node("planner", VIOLET, w=2.2, h=0.75, size=24), node("check_plan", GOLD, w=2.4, h=0.75, size=24), node("run", GREEN, w=1.6, h=0.75, size=24)).arrange(RIGHT, buff=0.6).shift(DOWN * 1.3)
        ca = VGroup(*[arr(cy[i], cy[i + 1]) for i in range(3)])
        self.go(s, 2, LaggedStart(*[FadeIn(x) for x in cy], lag_ratio=0.3), Create(ca), rt=1.2)
        ps = T("after 3 plans: a person takes over", 28, GOLD).next_to(cy, DOWN, buff=0.4)
        self.mid(s, 2, 0.7, FadeIn(ps), rt=0.5)
        self.close(s)

        # 8 · How one agent fails
        s = "fails"; self.title(8, "How one agent fails")
        fs = VGroup(*[node(x, RED, w=3.6, h=0.8, size=26) for x in ["a bad plan", "a wrong tool", "bad arguments", "wasted steps", "no stop"]])
        fs.arrange_in_grid(rows=2, cols=3, buff=(0.4, 0.5)).shift(UP * 0.4)
        sub = VGroup(T("the wrong account", 22, DIM).next_to(fs[2], DOWN, buff=0.12), T("the same call twice", 22, DIM).next_to(fs[3], DOWN, buff=0.12), T("never ends, or says done too soon", 22, DIM).next_to(fs[4], DOWN, buff=0.12))
        hd = T("each needs its own check", 28, GOLD).to_edge(DOWN, buff=0.7)
        self.go(s, 0, FadeIn(hd), rt=0.4)
        self.mid(s, 0, 0.45, FadeIn(fs[0]), rt=0.4)
        self.mid(s, 0, 0.6, FadeIn(fs[1]), rt=0.4)
        self.mid(s, 0, 0.75, FadeIn(fs[2]), FadeIn(sub[0]), rt=0.4)
        self.go(s, 1, FadeIn(fs[3]), FadeIn(sub[1]), rt=0.4)
        self.mid(s, 1, 0.45, FadeIn(fs[4]), FadeIn(sub[2]), rt=0.4)
        self.close(s)

        # 9 · Fewer wrong tools
        s = "tools"; self.title(9, "Fewer wrong tools")
        h = T("more tools: more wrong-tool failures", 30, RED).shift(UP * 2.0)
        g = rows([("merge tools that overlap", GREEN), ("shared prefix: <tt>bills_get</tt>, <tt>bills_pay</tt>", GREEN), ("tool search for dozens of tools", GREEN)], 30, 0.4).shift(DOWN * 0.1)
        self.go(s, 0, FadeIn(h), rt=0.5)
        self.mid(s, 0, 0.3, LaggedStart(*[FadeIn(x, shift=RIGHT * 0.2) for x in g], lag_ratio=0.7), rt=2.6)
        self.close(s)

        # 10 · Score the agent
        s = "eval"; self.title(10, "Score the agent")
        h = T("a set of tasks, each run several times", 30, INK).shift(UP * 2.0)
        self.go(s, 0, FadeIn(h), rt=0.6)
        cols = VGroup(VGroup(T("outcome", 32, GREEN), T("is the end state right?", 24, INK)).arrange(DOWN, buff=0.2),
                      VGroup(T("errors", 32, RED), T("plans rejected, tool calls failed", 24, INK)).arrange(DOWN, buff=0.2),
                      VGroup(T("cost", 32, GOLD), T("steps, tokens, time per task", 24, INK)).arrange(DOWN, buff=0.2)).arrange(RIGHT, buff=0.9).shift(DOWN * 0.2)
        self.go(s, 1, FadeIn(cols[0]), rt=0.5)
        self.mid(s, 1, 0.35, FadeIn(cols[1]), rt=0.5)
        self.mid(s, 1, 0.75, FadeIn(cols[2]), rt=0.5)
        self.close(s)

        # 11 · The moral
        s = "moral"; self.title(11, "The moral")
        bx, ar = chain(["plan", "check in code", "run with plain code"], [VIOLET, GOLD, GREEN], w=3.4, buff=0.6)
        VGroup(bx, ar).shift(UP * 0.8)
        self.go(s, 0, LaggedStart(*[FadeIn(b_) for b_ in bx], lag_ratio=0.4), Create(ar), rt=1.4)
        f = T("A step fails: plan again. Stop after 3 plans.", 30, GOLD).shift(DOWN * 0.9)
        self.mid(s, 0, 0.65, FadeIn(f), rt=0.5)
        n = T("Next: Memory", 30, GOLD).to_edge(DOWN, buff=0.6)
        self.go(s, 1, FadeIn(n), rt=0.5)
        self.close(s)
