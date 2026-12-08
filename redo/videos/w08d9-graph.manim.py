"""3Blue1Brown-style twin of "Your agent as a LangGraph graph" (w08d9-graph), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
render: TIMELINE=.../w08d9-graph.timeline.json manim -r 2560,1440 --fps 30 w08d9-graph.manim.py AgentGraph"""
import json, os
from manim import *

TL = json.load(open(os.environ["TIMELINE"]))
SC = {s["id"]: s for s in TL["scenes"]}
BG, INK, DIM = "#0f1013", "#ece6da", "#6b6f7a"
BLUE, GREEN, RED, GOLD, VIOLET = "#58c4dd", "#83c167", "#fc6255", "#f0c674", "#b294f0"
config.background_color = BG

# Scripts write plain text with a little markup; tex() turns it into LaTeX, so "$84.20" stays a price, not math.
TEX_ESC = {"\\": r"\textbackslash{}", "&": r"\&", "%": r"\%", "$": r"\$", "#": r"\#", "_": r"\_",
           "{": r"\{", "}": r"\}", "~": r"\textasciitilde{}", "^": r"\textasciicircum{}"}
TEX_SUB = [("<b>", r"\textbf{"), ("</b>", "}"), ("<i>", r"\emph{"), ("</i>", "}"), ("<tt>", r"\texttt{"), ("</tt>", "}"),
           ("“", "``"), ("”", "''"), ("’", "'"), ("→", r"$\rightarrow$"), ("←", r"$\leftarrow$"), ("×", r"$\times$"),
           ("≈", r"$\approx$"), ("    ", r"\quad ")]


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


def arrow(a, b, color=INK, buff=0.12):
    return Arrow(a.get_right() if a.get_x() < b.get_x() else a.get_left(), b.get_left() if a.get_x() < b.get_x() else b.get_right(),
                 buff=buff, stroke_width=4, color=color, max_tip_length_to_length_ratio=0.12)


def down(a, b, color=INK, buff=0.12):
    return Arrow(a.get_bottom(), b.get_top(), buff=buff, stroke_width=4, color=color, max_tip_length_to_length_ratio=0.12)


class AgentGraph(Scene):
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

    def close(self, sid):
        self.until(SC[sid]["end"] - 0.55)
        if self.mobjects:
            self.play(*[FadeOut(m) for m in self.mobjects], run_time=0.45)
        self.until(SC[sid]["end"])

    def title(self, n, text):
        self.add(T(f"<b>{n}</b>    {text}", 28, DIM).to_corner(UL, buff=0.45))

    def travel(self, arrows, color=GOLD, rt=0.9):  # dots along arrows, all at once
        dots = [Dot(color=color, radius=0.1).move_to(a.get_start()) for a in arrows]
        self.add(*dots)
        self.play(*[MoveAlongPath(d, Line(a.get_start(), a.get_end())) for d, a in zip(dots, arrows)], run_time=rt)
        self.remove(*dots)

    def construct(self):
        ch = lambda a, b: Arrow(a.get_right(), b.get_left(), buff=0.12, stroke_width=4, color=DIM, max_tip_length_to_length_ratio=0.3)
        ln = lambda a, b, c=DIM: Arrow(a, b, buff=0.15, stroke_width=4, color=c, max_tip_length_to_length_ratio=0.18)
        # 1 · The question
        s = "ask"; self.title(1, "The question")
        say = T("“Pay my power bill in full today.”", 36, GOLD).to_edge(UP, buff=1.0)
        ag, ap = node("agent", BLUE, w=2.2), node("approve", RED, w=2.4)
        row = VGroup(ag, ap).arrange(RIGHT, buff=1.3).shift(UP * 0.9)
        a1 = ch(ag, ap)
        wait = T("waits for a yes", 26, DIM).next_to(ap, DOWN, buff=0.3)
        self.go(s, 0, Write(say), rt=0.9)
        self.wait(0.6); self.play(FadeIn(row), GrowArrow(a1), run_time=0.6)
        self.travel([a1], GOLD, 0.6); self.play(FadeIn(wait), run_time=0.4)
        dep = T("A deploy restarts the server.", 32, RED).shift(DOWN * 0.6)
        self.wait(1.6); self.play(FadeIn(dep), run_time=0.5)
        lst = T("the chat: a Python list, in memory", 30, INK).shift(DOWN * 1.5)
        gone = T("gone, with the payment request", 30, RED).next_to(lst, DOWN, buff=0.3)
        self.go(s, 1, FadeIn(lst), rt=0.5)
        self.wait(2.0); self.play(Create(Line(lst.get_left(), lst.get_right(), color=RED, stroke_width=4)), FadeIn(gone), VGroup(row, a1, wait).animate.set_opacity(0.3), run_time=0.7)
        q = T("How does an agent wait for a person, across a restart?", 32, GOLD).to_edge(DOWN, buff=0.45)
        self.go(s, 2, Write(q), rt=1.0)
        self.close(s)

        # 2 · The case file
        s = "file"; self.title(2, "The case file")
        hd = T("A case file moves between desks", 36, GOLD).to_edge(UP, buff=1.0)
        rows = [("the file", "the state", VIOLET), ("each desk", "a node", BLUE), ("the routing slips", "the edges", GREEN),
                ("a photocopy after each desk", "the checkpointer", GOLD), ("the case number", "the thread ID", GOLD), ("the supervisor's tray", "an interrupt", RED)]
        table = VGroup(*[VGroup(T(a, 30, INK), T("→", 30, DIM), T(b, 30, c)) for a, b, c in rows])
        w = max(r[0].width for r in table)
        for r in table:
            r[1].next_to(r[0], RIGHT, buff=0.4 + w - r[0].width); r[2].next_to(r[1], RIGHT, buff=0.4)
        table.arrange(DOWN, aligned_edge=LEFT, buff=0.32).next_to(hd, DOWN, buff=0.6)
        self.go(s, 0, Write(hd), rt=0.8)
        self.wait(1.4); self.play(FadeIn(table[0], shift=RIGHT * 0.15), run_time=0.4)
        self.wait(1.6); self.play(FadeIn(table[1], shift=RIGHT * 0.15), run_time=0.4)
        self.go(s, 1, FadeIn(table[2], shift=RIGHT * 0.15), rt=0.4)
        self.go(s, 2, rt=0)
        self.wait(3.6); self.play(FadeIn(table[3], shift=RIGHT * 0.15), run_time=0.4)
        self.wait(1.4); self.play(FadeIn(table[4], shift=RIGHT * 0.15), run_time=0.4)
        self.go(s, 3, rt=0)
        self.wait(3.0); self.play(FadeIn(table[5], shift=RIGHT * 0.15), run_time=0.4)
        self.close(s)

        # 3 · The graph
        s = "graph"; self.title(3, "The graph")
        hd = T("Your agent as a LangGraph graph", 34, GOLD).to_edge(UP, buff=1.0)
        rt_, ag, tl, apv, ck = node("route", VIOLET, w=2.0), node("agent", BLUE, w=2.0), node("tools", GREEN, w=2.0), node("approve", RED, w=2.3), node("check", GOLD, w=2.0)
        rt_.move_to(LEFT * 4.6 + UP * 0.1); ag.move_to(LEFT * 1.4 + UP * 0.1); tl.move_to(RIGHT * 2.4 + UP * 1.2); apv.move_to(RIGHT * 2.4 + DOWN * 1.0); ck.move_to(LEFT * 1.4 + DOWN * 1.9)
        ar = [ln(rt_.get_right(), ag.get_left()), ln(ag.get_right() + UP * 0.15, tl.get_left()), ln(tl.get_left() + DOWN * 0.25, ag.get_right() + DOWN * 0.05),
              ln(ag.get_right() + DOWN * 0.25, apv.get_left()), ln(apv.get_top(), tl.get_bottom()), ln(ag.get_bottom(), ck.get_top())]
        nodes = VGroup(rt_, ag, tl, apv, ck)
        five = T("5 nodes, from your own code", 26, DIM).next_to(hd, DOWN, buff=0.3)
        self.go(s, 0, Write(hd), rt=0.8)
        self.wait(0.4); self.play(LaggedStart(*[FadeIn(n_) for n_ in nodes], lag_ratio=0.2), *[GrowArrow(a) for a in ar], run_time=1.4)
        self.play(FadeIn(five), run_time=0.4)
        cap = [T("route: labels the message", 30, VIOLET), T("agent: calls the model", 30, BLUE), T("tools: runs each tool call", 30, GREEN),
               T("approve: waits for a person", 30, RED), T("check: gate 2, before a reply leaves", 30, GOLD)]
        for c in cap: c.to_edge(DOWN, buff=0.6)
        self.go(s, 1, FadeIn(cap[0]), Indicate(rt_, color=VIOLET), rt=0.6)
        self.wait(1.2); self.play(FadeOut(cap[0]), FadeIn(cap[1]), Indicate(ag, color=BLUE), run_time=0.6)
        self.wait(1.2); self.play(FadeOut(cap[1]), FadeIn(cap[2]), Indicate(tl, color=GREEN), run_time=0.6)
        self.go(s, 2, FadeOut(cap[2]), FadeIn(cap[3]), Indicate(apv, color=RED), rt=0.6)
        self.wait(1.8); self.play(FadeOut(cap[3]), FadeIn(cap[4]), Indicate(ck, color=GOLD), run_time=0.6)
        self.close(s)

        # 4 · Make a guess
        s = "pause"; self.title(4, "Make a guess")
        ag, apv, tl = node("agent", BLUE, w=2.0), node("approve", RED, w=2.3), node("tools", GREEN, w=2.0)
        row = VGroup(ag, apv, tl).arrange(RIGHT, buff=1.2).to_edge(UP, buff=1.1)
        a1, a2 = ch(ag, apv), ch(apv, tl)
        code = VGroup(Tex(r"\texttt{1\quad def approve(state):}", font_size=30, color=INK),
                      Tex(r"\texttt{2\quad\quad answer = interrupt(request)}", font_size=30, color=INK),
                      Tex(r'\texttt{3\quad\quad return \{"approved": answer == "yes"\}}', font_size=30, color=INK)).arrange(DOWN, aligned_edge=LEFT, buff=0.22).shift(DOWN * 0.3 + LEFT * 1.2)
        stop = T("interrupt(): the graph stops", 28, RED).next_to(row, DOWN, buff=0.35)
        self.go(s, 0, FadeIn(row), GrowArrow(a1), GrowArrow(a2), rt=0.8)
        self.travel([a1], GOLD, 0.7)
        self.wait(0.4); self.play(FadeIn(code), FadeIn(stop), run_time=0.6)
        saved = T("the state is saved · the server restarts · later: y", 26, DIM).next_to(code, DOWN, buff=0.5)
        self.go(s, 1, FadeIn(saved), rt=0.5)
        q = T("Where does approve carry on from?", 34, GOLD).to_edge(DOWN, buff=0.9)
        here = T("← here?", 28, GOLD).next_to(code[2], RIGHT, buff=0.3)
        self.go(s, 2, Write(q), rt=0.9)
        self.wait(1.4); self.play(FadeIn(here), run_time=0.4)
        first = T("← from line 1", 28, GREEN).next_to(code[0], RIGHT, buff=0.3)
        why = T("LangGraph saves only between nodes, so approve runs again.", 28, GREEN).to_edge(DOWN, buff=0.35)
        self.go(s, 3, FadeOut(here), FadeIn(first), code[0].animate.set_color(GREEN), rt=0.6)
        self.wait(1.2); self.play(FadeIn(why), run_time=0.5)
        self.close(s)

        # 5 · The guardrails
        s = "guard"; self.title(5, "The guardrails")
        g = VGroup(T("1.    Change nothing before the pause.", 34, VIOLET), T("the payment runs later, in the tools node", 26, DIM),
                   T("2.    Stream drafts as drafts.", 34, GOLD), T("the check can still replace them", 26, DIM),
                   T("3.    Set your own step limit.", 34, GREEN), T("the default: 10,007 steps", 26, RED)).arrange(DOWN, aligned_edge=LEFT, buff=0.25).shift(UP * 0.2)
        for k in (1, 3, 5): g[k].shift(RIGHT * 0.9)
        self.go(s, 0, FadeIn(g[0], shift=RIGHT * 0.1), rt=0.5)
        self.wait(1.6); self.play(FadeIn(g[1]), run_time=0.4)
        self.go(s, 1, FadeIn(g[2], shift=RIGHT * 0.1), rt=0.5)
        self.wait(1.8); self.play(FadeIn(g[3]), run_time=0.4)
        self.go(s, 2, FadeIn(g[4], shift=RIGHT * 0.1), rt=0.5)
        self.wait(1.8); self.play(FadeIn(g[5]), run_time=0.4)
        self.close(s)

        # 6 · What it hides
        s = "hidden"; self.title(6, "What it hides")
        hd = T("What the framework hides", 36, GOLD).to_edge(UP, buff=1.2)
        h = VGroup(T("the exact request: wrapper classes build it", 32, RED), T("the history: it grows with every turn", 32, RED)).arrange(DOWN, buff=0.4).next_to(hd, DOWN, buff=0.8)
        tr = T("Turn on tracing to see what goes to the model.", 32, GREEN).to_edge(DOWN, buff=1.0)
        self.go(s, 0, Write(hd), rt=0.8)
        self.wait(0.8); self.play(FadeIn(h[0], shift=RIGHT * 0.1), run_time=0.5)
        self.go(s, 1, FadeIn(h[1], shift=RIGHT * 0.1), rt=0.5)
        self.wait(2.0); self.play(Write(tr), run_time=0.9)
        self.close(s)

        # 7 · The moral
        s = "moral"; self.title(7, "The moral")
        q = T("How does an agent wait for a person, across a restart?", 36).to_edge(UP, buff=1.2)
        m = VGroup(T("A checkpointer saves each thread.", 32, GREEN), T("interrupt() pauses the graph.", 32, VIOLET)).arrange(DOWN, buff=0.28).next_to(q, DOWN, buff=0.5)
        self.go(s, 0, Write(q), rt=1.0)
        self.wait(1.8); self.play(FadeIn(m[0]), run_time=0.4)
        self.wait(1.0); self.play(FadeIn(m[1]), run_time=0.4)
        r = VGroup(T("On resume, the node starts again from the top.", 32, GOLD), T("So the pause comes first, and the payment after it.", 32, GREEN)).arrange(DOWN, buff=0.28).shift(DOWN * 0.9)
        self.go(s, 1, FadeIn(r[0]), rt=0.4)
        self.wait(2.2); self.play(FadeIn(r[1]), run_time=0.4)
        nx = T("Next: state, nodes and edges, up close", 28, DIM).to_edge(DOWN, buff=0.45)
        self.go(s, 2, FadeIn(nx), rt=0.5)
        self.close(s)
        self.until(TL["duration"])
