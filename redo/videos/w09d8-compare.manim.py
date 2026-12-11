"""3Blue1Brown-style twin of "Same helper, four ways, and when one agent is better" (w09d8-compare), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
One request through four builds (own loop, LangGraph, CrewAI crew, Agent Framework group chat); crew sent a little over twice the prompt text; 17 of 20 teams built their own code, 68% ran at most 10 steps; when one agent wins.
render: TIMELINE=.../w09d8-compare.timeline.json manim -r 2560,1440 --fps 30 w09d8-compare.manim.py CompareBuilds"""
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
    return Line(m.get_left() + LEFT * 0.1, m.get_right() + RIGHT * 0.1, color=color, stroke_width=2.5)


class CompareBuilds(Scene):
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
        # x264 puts a keyframe every 8.33 s inside one long wait, and latelines sees it as a change.
        # A wait that ends 4.3 s before the fade starts a new segment before the 4 s check window.
        if SC[sid]["end"] - 0.55 - self.renderer.time > 4.5:
            self.until(SC[sid]["end"] - 4.85)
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
        # 1 · One request, four builds
        s = "pickup"; self.title(1, "One request, four builds")
        rq = T("“Pay my power bill in full on its due date.”", 32, INK).shift(UP * 1.8)
        self.go(s, 0, FadeIn(rq), rt=0.6)
        b4 = VGroup(*[node(x, c, w=2.9, h=0.8, size=26) for x, c in [("own loop", GOLD), ("LangGraph", BLUE), ("CrewAI crew", VIOLET), ("group chat", GREEN)]]).arrange(RIGHT, buff=0.35).shift(UP * 0.3)
        self.mid(s, 0, 0.55, LaggedStart(*[FadeIn(b_) for b_ in b4], lag_ratio=0.3), rt=1.2)
        q = T("Which sends the least text? Which can you read?", 30, VIOLET).shift(DOWN * 1.3)
        self.go(s, 1, FadeIn(q), rt=0.5)
        self.close(s)

        # 2 · Your own loop
        s = "loop"; self.title(2, "Your own loop")
        h = T("one agent, three model calls when the model behaves", 28, DIM).shift(UP * 2.0)
        bx, ar = chain(["find", "schedule", "reply"], [GOLD, GOLD, GOLD], w=2.6, buff=0.9)
        VGroup(bx, ar).shift(UP * 0.6)
        self.go(s, 0, FadeIn(h), rt=0.5)
        self.mid(s, 0, 0.3, FadeIn(bx), Create(ar), rt=1.0)
        rd = T("you wrote every prompt: you can read every prompt", 28, GREEN).shift(DOWN * 1.0)
        self.mid(s, 0, 0.65, FadeIn(rd), rt=0.5)
        self.close(s)

        # 3 · LangGraph
        s = "graph"; self.title(3, "LangGraph")
        bx, ar = chain(["agent", "approve", "tools"], [BLUE, GOLD, GREEN], w=2.4, buff=0.9)
        VGroup(bx, ar).shift(UP * 0.9)
        self.go(s, 0, FadeIn(bx), Create(ar), rt=0.8)
        it = T("interrupt: pause for approval", 26, GOLD).next_to(bx[1], DOWN, buff=0.3)
        cp = node("checkpointer saves the state: resume after the pause", VIOLET, w=7.0).shift(DOWN * 1.3)
        self.mid(s, 0, 0.4, FadeIn(it), rt=0.4)
        self.mid(s, 0, 0.65, FadeIn(cp), rt=0.5)
        self.close(s)

        # 4 · A crew, then a group chat
        s = "crew"; self.title(4, "A crew, then a group chat")
        cr = VGroup(T("CrewAI crew", 32, VIOLET), T("two agents, three model calls", 26, INK), T("adds its own words to your prompts", 26, RED)).arrange(DOWN, buff=0.25).shift(LEFT * 3.2 + UP * 0.6)
        gc = VGroup(T("Agent Framework group chat", 32, GREEN), T("two agents, three model calls", 26, INK), T("planner sees the clerk's text, not raw tool data", 26, GOLD)).arrange(DOWN, buff=0.25).shift(RIGHT * 3.0 + UP * 0.6)
        self.go(s, 0, FadeIn(cr[:2]), rt=0.5)
        self.mid(s, 0, 0.6, FadeIn(cr[2]), rt=0.4)
        self.go(s, 1, FadeIn(gc[:2]), rt=0.5)
        self.mid(s, 1, 0.55, FadeIn(gc[2]), rt=0.4)
        self.close(s)

        # 5 · Count the prompt text
        s = "guess"; self.title(5, "Count the prompt text")
        h = T("all four against a fake model server, offline", 28, DIM).shift(UP * 2.2)
        g = T("How much prompt text did the crew send, next to the group chat?", 28, VIOLET).shift(UP * 1.4)
        self.go(s, 0, FadeIn(h), rt=0.5)
        self.mid(s, 0, 0.5, FadeIn(g), rt=0.5)
        bars, labs = bar_chart([4.3, 9.4], ["group chat", "crew"], [GREEN, VIOLET], unit=0.33, w=1.4, buff=1.6)
        ch = VGroup(bars, labs).shift(DOWN * 1.6)
        x2 = T("a little over 2x", 30, VIOLET).next_to(bars[1], RIGHT, buff=0.4)
        self.go(s, 1, FadeOut(g), LaggedStart(*[GrowFromEdge(b_, DOWN) for b_ in bars], lag_ratio=0.4), FadeIn(labs), rt=1.0)
        self.mid(s, 1, 0.1, FadeIn(x2), rt=0.4)
        why = T("most of it: CrewAI task wording and output schema", 26, GOLD).shift(UP * 1.4)
        self.mid(s, 1, 0.4, FadeIn(why), rt=0.5)
        self.close(s)

        # 6 · Pick by control
        s = "control"; self.title(6, "Pick by control")
        r = VGroup(*[VGroup(node(a, c, w=3.6, h=0.75, size=26), T(b, 28, INK)).arrange(RIGHT, buff=0.6) for a, b, c in
                     [("LangGraph", "an explicit graph of steps", BLUE), ("CrewAI", "roles and tasks", VIOLET), ("Agent Framework", "turns in one group chat", GREEN), ("OpenAI Agents SDK", "handoffs of the whole conversation", GOLD)]]).arrange(DOWN, buff=0.35, aligned_edge=LEFT).shift(DOWN * 0.1)
        self.go(s, 0, FadeIn(r[0]), rt=0.5)
        self.mid(s, 0, 0.4, FadeIn(r[1]), rt=0.5)
        self.mid(s, 0, 0.7, FadeIn(r[2]), rt=0.5)
        self.go(s, 1, FadeIn(r[3]), rt=0.5)
        self.close(s)

        # 7 · Most agents stay small
        s = "study"; self.title(7, "Most agents stay small")
        q = T("Do you need a team at all?", 32, VIOLET).shift(UP * 2.0)
        self.go(s, 0, FadeIn(q), rt=0.5)
        t20 = VGroup(*[Square(0.4, stroke_width=0, fill_color=(GREEN if i < 17 else DIM), fill_opacity=0.8) for i in range(20)]).arrange_in_grid(rows=2, cols=10, buff=0.12).shift(LEFT * 3.2 + DOWN * 0.3)
        tl = T("17 of 20 teams: their own agent code", 26, GREEN).next_to(t20, DOWN, buff=0.3)
        self.go(s, 1, FadeIn(t20), FadeIn(tl), rt=0.6)
        pc = VGroup(T("68%", 56, GOLD), T("of agents: at most 10 steps", 26, INK), T("before a person came in", 26, INK)).arrange(DOWN, buff=0.15).shift(RIGHT * 3.2 + DOWN * 0.3)
        self.mid(s, 1, 0.5, FadeIn(pc), rt=0.6)
        self.close(s)

        # 8 · When one agent wins
        s = "one"; self.title(8, "When one agent wins")
        h = T("one agent with tools, when any of these is true", 28, DIM).shift(UP * 2.2)
        it = VGroup(*[VGroup(T(a, 30, GOLD), T(b, 24, INK)).arrange(DOWN, buff=0.12) for a, b in [
            ("steps depend on each other", "as in a payment"), ("cost matters", "every extra agent reads the context again"),
            ("you must debug it", "hidden prompts hide a wrong answer"), ("loops hurt", "more ways to repeat a step or miss the stop")]])
        VGroup(VGroup(it[0], it[1]).arrange(RIGHT, buff=1.0), VGroup(it[2], it[3]).arrange(RIGHT, buff=1.0)).arrange(DOWN, buff=0.7).shift(DOWN * 0.2)
        self.go(s, 0, FadeIn(h), FadeIn(it[0]), rt=0.5)
        self.mid(s, 0, 0.5, FadeIn(it[1]), rt=0.5)
        self.go(s, 1, FadeIn(it[2]), rt=0.5)
        self.mid(s, 1, 0.45, FadeIn(it[3]), rt=0.5)
        self.close(s)

        # 9 · A manager that did not route
        s = "manager"; self.title(9, "A manager that did not route")
        h = T("CrewAI's built-in manager, in one published test", 28, DIM).shift(UP * 2.2)
        bx, ar = chain(["task 1", "task 2", "task 3"], [VIOLET, VIOLET, VIOLET], w=2.2, buff=0.7)
        VGroup(bx, ar).shift(UP * 1.0)
        nr = T("ran in order; no routing", 26, RED).next_to(bx, DOWN, buff=0.3)
        self.go(s, 0, FadeIn(h), rt=0.4)
        self.mid(s, 0, 0.5, FadeIn(bx), Create(ar), FadeIn(nr), rt=0.8)
        bars, labs = bar_chart([3.2, 0.04], ["about 16,000 tokens in", "about 200 of answer"], [RED, GREEN], unit=0.6, w=1.2, buff=2.8, size=24)
        ch = VGroup(bars, labs).shift(DOWN * 1.9 + LEFT * 2.0)
        self.go(s, 1, GrowFromEdge(bars[0], DOWN), GrowFromEdge(bars[1], DOWN), FadeIn(labs), rt=0.8)
        fx = VGroup(T("the fix: a custom manager", 26, GREEN), T("with explicit routing rules", 26, GREEN)).arrange(DOWN, buff=0.15).next_to(ch, RIGHT, buff=0.5)
        self.mid(s, 1, 0.75, FadeIn(fx), rt=0.5)
        self.close(s)

        # 10 · No meeting needed
        s = "meeting"; self.title(10, "No meeting needed")
        p = VGroup(node("one person + the right tools", GREEN, w=4.8), T("no transcript to read again", 26, INK)).arrange(DOWN, buff=0.3).shift(UP * 1.0)
        self.go(s, 0, FadeIn(p), rt=0.6)
        mp = VGroup(T("one person = one agent with tools", 28, VIOLET), T("transcript = the context each extra agent pays to read", 28, VIOLET)).arrange(DOWN, buff=0.25).shift(DOWN * 1.2)
        self.go(s, 1, FadeIn(mp), rt=0.6)
        self.close(s)

        # 11 · When a team helps
        s = "helps"; self.title(11, "When a team helps")
        it = rows([("parallel parts that a checker can verify", GREEN), ("your team already runs one", BLUE), ("you need its built-in features: tracing, checkpoints", GOLD)], 30, 0.4).shift(UP * 0.2)
        self.go(s, 0, FadeIn(it[0], shift=RIGHT * 0.2), rt=0.5)
        self.mid(s, 0, 0.45, FadeIn(it[1], shift=RIGHT * 0.2), rt=0.5)
        self.mid(s, 0, 0.65, FadeIn(it[2], shift=RIGHT * 0.2), rt=0.5)
        self.close(s)

        # 12 · The moral
        s = "moral"; self.title(12, "The moral")
        it = rows([("a team of two agents for one bill: built twice", INK), ("the money stayed in your own code", GREEN), ("one agent did the same job with less to read", GOLD)], 30, 0.35).shift(UP * 0.5)
        self.go(s, 0, LaggedStart(*[FadeIn(x_, shift=RIGHT * 0.2) for x_ in it], lag_ratio=0.6), rt=2.4)
        n = T("Next: Build a multi-agent system", 30, GOLD).to_edge(DOWN, buff=0.6)
        self.go(s, 1, FadeIn(n), rt=0.5)
        self.close(s)
