"""3Blue1Brown-style twin of "Agent SDKs, the JVM, and how to choose" (w09d6-choose), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
OpenAI Agents SDK (handoffs, guardrails), Claude Agent SDK (Claude Code loop, hooks, permissions), Google ADK (graph workflows, 5 languages), four JVM choices, pick by what you must control; reliability = durable execution + approvals in code + evals.
render: TIMELINE=.../w09d6-choose.timeline.json manim -r 2560,1440 --fps 30 w09d6-choose.manim.py ChooseFramework"""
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


class ChooseFramework(Scene):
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
        # 1 · Two vendor SDKs
        s = "pickup"; self.title(1, "Two vendor SDKs")
        fw = node("a framework packages parts you already understand", DIM, w=7.4).shift(UP * 1.6)
        self.go(s, 0, FadeIn(fw), rt=0.5)
        two = VGroup(node("OpenAI Agents SDK", GREEN, w=3.8), node("Claude Agent SDK", GOLD, w=3.8)).arrange(RIGHT, buff=1.2).shift(UP * 0.0)
        self.mid(s, 0, 0.5, FadeIn(two), rt=0.6)
        q = T("Which one fits which job?", 32, VIOLET).shift(DOWN * 1.5)
        self.go(s, 1, FadeIn(q), rt=0.5)
        self.close(s)

        # 2 · OpenAI Agents SDK
        s = "openai"; self.title(2, "OpenAI Agents SDK")
        h = T("a small set of building blocks", 28, DIM).shift(UP * 2.2)
        bl = VGroup(*[node(x, GREEN, w=2.8, h=0.8, size=26) for x in ["agents + tools", "handoffs", "agents as tools"]]).arrange(RIGHT, buff=0.5).shift(UP * 1.1)
        self.go(s, 0, FadeIn(h), rt=0.4)
        self.mid(s, 0, 0.2, LaggedStart(*[FadeIn(b_) for b_ in bl], lag_ratio=0.5), rt=1.4)
        ho = T("handoff: the conversation passes to another agent", 26, INK).next_to(bl, DOWN, buff=0.4)
        self.mid(s, 0, 0.75, FadeIn(ho), rt=0.4)
        ag = node("agent", BLUE, w=2.2).shift(LEFT * 2.0 + DOWN * 1.4)
        gr = node("guardrails: input, output", GOLD, w=4.0).shift(RIGHT * 2.0 + DOWN * 1.4)
        pl = T("run in parallel; a failed check stops the run", 26, RED).next_to(VGroup(ag, gr), DOWN, buff=0.3)
        self.go(s, 1, FadeIn(ag), FadeIn(gr), rt=0.5)
        self.mid(s, 1, 0.5, FadeIn(pl), rt=0.5)
        self.close(s)

        # 3 · Claude Agent SDK
        s = "claude"; self.title(3, "Claude Agent SDK")
        lp = node("the Claude Code agent loop, for your own apps", GOLD, w=7.0).shift(UP * 1.6)
        self.go(s, 0, FadeIn(lp), rt=0.5)
        tl = VGroup(*[node(x, BLUE, w=2.4, h=0.75, size=24) for x in ["file reads", "file edits", "shell", "MCP servers"]]).arrange(RIGHT, buff=0.35).shift(UP * 0.2)
        self.mid(s, 0, 0.45, LaggedStart(*[FadeIn(t_) for t_ in tl], lag_ratio=0.4), rt=1.4)
        ex = VGroup(*[T(x, 26, GREEN) for x in ["hooks", "subagents", "sessions", "skills"]]).arrange(RIGHT, buff=0.8).shift(DOWN * 1.1)
        pm = T("before each tool call: a permission check", 28, GOLD).shift(DOWN * 2.0)
        self.go(s, 1, LaggedStart(*[FadeIn(e_) for e_ in ex], lag_ratio=0.3), rt=1.2)
        self.mid(s, 1, 0.6, FadeIn(pm), rt=0.5)
        self.close(s)

        # 4 · Which suits what
        s = "compare"; self.title(4, "Which suits what")
        r = VGroup(*[VGroup(node(a, c, w=3.8, h=0.8, size=26), T(b, 28, INK)).arrange(RIGHT, buff=0.6) for a, b, c in
                     [("Claude Agent SDK", "agents that work on files and code", GOLD), ("OpenAI Agents SDK", "a lighter loop, filled with your tools", GREEN), ("plain client SDKs", "when you write the loop yourself", BLUE)]]).arrange(DOWN, buff=0.45, aligned_edge=LEFT).shift(DOWN * 0.1)
        self.go(s, 0, FadeIn(r[0]), rt=0.5)
        self.mid(s, 0, 0.55, FadeIn(r[1]), rt=0.5)
        self.go(s, 1, FadeIn(r[2]), rt=0.5)
        self.close(s)

        # 5 · Google ADK
        s = "adk"; self.title(5, "Google ADK")
        h = T("covers the most ground", 28, DIM).shift(UP * 2.2)
        self.go(s, 0, FadeIn(h), rt=0.4)
        wf = VGroup(*[node(x, BLUE, w=2.4, h=0.8, size=26) for x in ["sequential", "loop", "parallel"]]).arrange(RIGHT, buff=0.5).shift(UP * 1.0)
        wl = T("model agents + graph workflow templates", 26, INK).next_to(wf, DOWN, buff=0.3)
        self.mid(s, 0, 0.3, LaggedStart(*[FadeIn(w_) for w_ in wf], lag_ratio=0.4), FadeIn(wl), rt=1.2)
        ex = rows([("MCP tools", GREEN), ("a person confirms a function tool", GOLD), ("SDKs in five languages, Java and Kotlin among them", VIOLET)], 26, 0.25).shift(DOWN * 1.4)
        self.go(s, 1, LaggedStart(*[FadeIn(x_) for x_ in ex], lag_ratio=0.6), rt=2.0)
        self.close(s)

        # 6 · Four choices on the JVM
        s = "jvm"; self.title(6, "Four choices on the JVM")
        tm = T("your team: Quarkus services, Kotlin, Temporal in production", 28, DIM).shift(UP * 2.2)
        self.go(s, 0, FadeIn(tm), rt=0.5)
        ch = VGroup(*[VGroup(T(a, 28, c), T(b, 24, INK)).arrange(DOWN, buff=0.15) for a, b, c in [
            ("Quarkus LangChain4j", "interface = AI service, bean methods = tools", GREEN),
            ("Koog", "Kotlin first: graph agents, checkpoints", VIOLET),
            ("Spring AI", "for a Spring Boot shop", BLUE),
            ("your own loop", "Temporal Java workflow; model call in an activity", GOLD)]])
        VGroup(VGroup(ch[0], ch[1]).arrange(RIGHT, buff=1.0), VGroup(ch[2], ch[3]).arrange(RIGHT, buff=1.0)).arrange(DOWN, buff=0.7).shift(DOWN * 0.3)
        self.go(s, 1, FadeIn(ch[0]), rt=0.5)
        self.mid(s, 1, 0.5, FadeIn(ch[1]), rt=0.5)
        self.go(s, 2, FadeIn(ch[2]), rt=0.5)
        self.mid(s, 2, 0.4, FadeIn(ch[3]), rt=0.5)
        self.close(s)

        # 7 · Pick by your life
        s = "flat"; self.title(7, "Pick by your life")
        ph = node("the photos", DIM, w=2.6).shift(LEFT * 3.4 + UP * 1.0)
        lf = VGroup(T("your life", 30, GREEN), T("the trip to work", 24, INK), T("a place for the bike", 24, INK), T("a quiet street", 24, INK)).arrange(DOWN, buff=0.2).shift(RIGHT * 3.0 + UP * 0.8)
        self.go(s, 0, FadeIn(ph), rt=0.5)
        self.mid(s, 0, 0.3, Create(strike(ph[1])), rt=0.4)
        self.mid(s, 0, 0.5, FadeIn(lf), rt=0.6)
        mp = T("your life = what you must control     each flat = a framework", 26, VIOLET).to_edge(DOWN, buff=0.8)
        self.go(s, 1, FadeIn(mp), rt=0.6)
        self.close(s)

        # 8 · Name the factors
        s = "factors"; self.title(8, "Name the factors")
        f = VGroup(T("money moves", 30, RED), T("every step needs an audit trail", 30, RED)).arrange(RIGHT, buff=1.2).shift(UP * 2.0)
        self.go(s, 0, FadeIn(f), rt=0.5)
        g = T("Which option fits?", 30, VIOLET).shift(UP * 1.0)
        self.mid(s, 0, 0.75, FadeIn(g), rt=0.4)
        a = T("your own loop in Temporal, or a framework through a Temporal integration", 26, GREEN).shift(UP * 1.0)
        self.go(s, 1, FadeOut(g), FadeIn(a), rt=0.5)
        tb = VGroup(*[VGroup(T(x, 26, DIM), T(y, 26, c)).arrange(RIGHT, buff=0.4) for x, y, c in [("learning:", "your own loop", GOLD), ("steps rarely change:", "LangGraph", BLUE), ("files and code:", "Claude Agent SDK", GOLD), ("handoffs, tracing:", "OpenAI Agents SDK", GREEN)]]).arrange(DOWN, buff=0.25, aligned_edge=LEFT).shift(DOWN * 1.2)
        self.go(s, 2, LaggedStart(*[FadeIn(x_, shift=RIGHT * 0.2) for x_ in tb], lag_ratio=0.8), rt=4.0)
        self.close(s)

        # 9 · Reliability is yours
        s = "reliable"; self.title(9, "Reliability is yours")
        m = T("“a framework makes the agent reliable”", 32, DIM).shift(UP * 1.9)
        self.go(s, 0, FadeIn(m), rt=0.5)
        self.mid(s, 0, 0.7, Create(strike(m)), rt=0.4)
        th = VGroup(*[node(x, GREEN, w=3.4) for x in ["durable execution", "approvals in code", "evals"]]).arrange(RIGHT, buff=0.5).shift(UP * 0.3)
        self.go(s, 1, LaggedStart(*[FadeIn(t_) for t_ in th], lag_ratio=0.4), rt=1.4)
        kp = VGroup(T("keep these three under your control", 28, GOLD), T("log the exact prompts that it sends", 28, GOLD)).arrange(DOWN, buff=0.25).shift(DOWN * 1.5)
        self.mid(s, 1, 0.5, FadeIn(kp), rt=0.6)
        self.close(s)

        # 10 · The moral
        s = "moral"; self.title(10, "The moral")
        bx, ar = chain(["Quarkus LangChain4j", "Temporal"], [GREEN, BLUE], w=4.0, buff=1.2)
        VGroup(bx, ar).shift(UP * 0.8)
        lab = VGroup(T("the AI service", 26, INK).next_to(bx[0], DOWN, buff=0.25), T("durability", 26, INK).next_to(bx[1], DOWN, buff=0.25))
        self.go(s, 0, FadeIn(bx), Create(ar), rt=0.8)
        self.mid(s, 0, 0.4, FadeIn(lab), rt=0.5)
        al = T("the least new work: you already run both", 28, GOLD).shift(DOWN * 1.0)
        self.mid(s, 0, 0.75, FadeIn(al), rt=0.5)
        n = T("Next: Multi-agent setups", 30, GOLD).to_edge(DOWN, buff=0.6)
        self.go(s, 1, FadeIn(n), rt=0.5)
        self.close(s)
