"""3Blue1Brown-style twin of "Coding formats, a method, and the assistant" (w14d5-method), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
Facts: version 2 of the MCP Python SDK renamed FastMCP to MCPServer, so `from mcp.server.fastmcp import FastMCP` fails;
the retry drill has five rules, five tests and a time box of 8 minutes.
render: TIMELINE=.../w14d5-method.timeline.json manim -r 2560,1440 --fps 30 w14d5-method.manim.py CodingMethod"""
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


def chain(labels, colors, w=2.6, buff=0.8):
    boxes = VGroup(*[node(t, c, w=w) for t, c in zip(labels, colors)]).arrange(RIGHT, buff=buff)
    arrows = VGroup(*[Arrow(boxes[i].get_right(), boxes[i + 1].get_left(), buff=0.06, stroke_width=3, color=DIM,
                            max_tip_length_to_length_ratio=0.3) for i in range(len(boxes) - 1)])
    return boxes, arrows


class CodingMethod(Scene):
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

    def construct(self):
        # 1 · The question
        s = "ask"; self.title(1, "The question")
        q = T("“The assistant is on. Use it.”", 40, INK).shift(UP * 2.0)
        self.go(s, 0, Write(q), rt=0.9)
        n = T("40 lines in 10 seconds", 48, GOLD).shift(UP * 0.4)
        self.go(s, 1, FadeIn(n, shift=UP * 0.2), rt=0.6)
        w = T("“Why is this line here?”", 44, RED).shift(DOWN * 1.0)
        self.go(s, 2, Write(w), rt=0.9)
        d = T("That question decides the round.", 34, VIOLET).to_edge(DOWN, buff=0.8)
        self.go(s, 3, FadeIn(d), rt=0.6)
        self.close(s)

        # 2 · What you know
        s = "familiar"; self.title(2, "What you know")
        h = T("a code review at work", 36, DIM).shift(UP * 2.4)
        self.go(s, 0, FadeIn(h), rt=0.5)
        pr = node("pull request: 40 lines", BLUE, w=5.0, h=0.8, size=28).shift(UP * 1.2)
        self.go(s, 1, FadeIn(pr), rt=0.5)
        rows = VGroup(*[node(x, GREEN, w=w, h=0.7, size=26) for x, w in [("you read it", 3.0), ("you run it", 3.0), ("you ask about the odd line", 4.8)]])
        rows.arrange(RIGHT, buff=0.3).shift(DOWN * 0.3)
        self.go(s, 2, LaggedStart(*[FadeIn(r) for r in rows], lag_ratio=0.6), rt=1.8)
        no = T("Nobody merges on trust.", 34, GOLD).to_edge(DOWN, buff=0.8)
        self.go(s, 3, FadeIn(no), rt=0.5)
        self.close(s)

        # 3 · Trust and paste
        s = "break"; self.title(3, "Trust and paste")
        h = T("The obvious plan: trust it and paste", 36, GOLD).shift(UP * 2.4)
        self.go(s, 0, FadeIn(h), rt=0.6)
        code = T("<tt>from mcp.server.fastmcp import FastMCP</tt>", 34, INK).shift(UP * 1.2)
        self.go(s, 1, Write(code), rt=1.0)
        err = T("<tt>ModuleNotFoundError</tt>", 36, RED).shift(UP * 0.1)
        ren = T("version 2: FastMCP → MCPServer", 32, GREEN).next_to(err, DOWN, buff=0.35)
        cross = Line(code.get_left(), code.get_right(), color=RED, stroke_width=4)
        self.go(s, 2, Create(cross), FadeIn(err), rt=0.7)
        self.play(FadeIn(ren), run_time=0.5)
        bar_bg = Rectangle(width=8.0, height=0.3, stroke_color=DIM, stroke_width=2).to_edge(DOWN, buff=1.3)
        fill = Rectangle(width=8.0, height=0.3, stroke_width=0, fill_color=RED, fill_opacity=0.8).move_to(bar_bg)
        lab = T("the clock runs while you argue", 28, RED).next_to(bar_bg, DOWN, buff=0.25)
        self.go(s, 3, FadeIn(bar_bg), FadeIn(lab), rt=0.5)
        self.play(GrowFromEdge(fill, LEFT), run_time=2.2)
        self.close(s)

        # 4 · A driving test
        s = "analogy"; self.title(4, "A driving test")
        h = T("A driving test, with a satellite navigator", 36, INK).shift(UP * 2.5)
        self.go(s, 0, Write(h), rt=0.8)
        c1 = T("fast calls, mostly right", 32, GREEN).shift(UP * 1.5)
        self.go(s, 1, FadeIn(c1), rt=0.5)
        c2 = T("an old map: one road is closed now", 32, RED).next_to(c1, DOWN, buff=0.3)
        self.go(s, 2, FadeIn(c2), rt=0.5)
        mp = VGroup(T("the navigator = the assistant", 28, VIOLET), T("the old map = its training data", 28, VIOLET),
                    T("the road signs = the installed version and the docs", 28, VIOLET)).arrange(DOWN, buff=0.15).shift(DOWN * 0.6)
        self.go(s, 3, LaggedStart(*[FadeIn(m) for m in mp], lag_ratio=0.6), rt=2.4)
        ex = T("The examiner grades the driver, never the navigator.", 30, GREEN).shift(DOWN * 2.0)
        br = T("Where it breaks: the assistant forgets your fix by the next prompt.", 26, RED).to_edge(DOWN, buff=0.3)
        self.go(s, 4, FadeIn(ex), rt=0.5)
        self.mid(s, 4, 0.45, FadeIn(br), rt=0.5)
        self.close(s)

        # 5 · Make a guess
        s = "predict"; self.title(5, "Make a guess")
        h = T("One drill: a retry wrapper, 8 minutes", 36, INK).shift(UP * 2.4)
        self.go(s, 0, Write(h), rt=0.8)
        g = T("Pause and guess: where does the time go?", 34, GOLD).shift(UP * 1.4)
        self.go(s, 1, FadeIn(g), rt=0.5)
        bar = Rectangle(width=9.6, height=0.4, stroke_color=DIM, stroke_width=2).shift(UP * 0.2)
        ticks = VGroup(*[T(f"{m}", 22, DIM).next_to(bar.get_corner(DL) + RIGHT * 1.2 * m, DOWN, buff=0.15) for m in range(0, 9, 2)])
        bad = Rectangle(width=4.8, height=0.4, stroke_width=0, fill_color=RED, fill_opacity=0.7).align_to(bar, LEFT).move_to(bar, aligned_edge=LEFT)
        bl = T("first phase: you type before you read", 28, RED).next_to(bar, DOWN, buff=0.7)
        self.go(s, 2, FadeIn(bar), FadeIn(ticks), GrowFromEdge(bad, LEFT), FadeIn(bl), rt=1.0)
        good = Rectangle(width=1.2, height=0.4, stroke_width=0, fill_color=GREEN, fill_opacity=0.8).move_to(bar, aligned_edge=LEFT)
        gl = T("read 5 rules and 5 tests: about 1 minute", 28, GREEN).next_to(bar, DOWN, buff=0.7)
        self.go(s, 3, FadeOut(bad), FadeOut(bl), GrowFromEdge(good, LEFT), FadeIn(gl), rt=0.8)
        st = VGroup(*[node(x, c, w=2.6, h=0.6, size=22) for x, c in [("test 1: pass", GREEN), ("test 2: fail", RED), ("small steps, out loud", BLUE)]])
        st.arrange(RIGHT, buff=0.3).to_edge(DOWN, buff=0.6)
        self.go(s, 4, LaggedStart(*[FadeIn(x) for x in st], lag_ratio=0.6), rt=2.0)
        self.close(s)

        # 6 · Name it
        s = "name"; self.title(6, "Name it")
        boxes, arrows = chain(["read first", "test first", "build small", "verify out loud"], [BLUE, GOLD, GREEN, VIOLET], w=2.7, buff=0.55)
        VGroup(boxes, arrows).shift(UP * 1.4)
        self.go(s, 0, LaggedStart(*[FadeIn(b) for b in boxes], lag_ratio=0.4), Create(arrows), rt=1.8)
        r = T("with an assistant on: read every line before you run it", 32, GREEN).shift(DOWN * 0.2)
        self.go(s, 1, Write(r), rt=1.0)
        o = VGroup(T("you: the design and the review", 32, VIOLET), T("the assistant: it types", 32, GOLD)).arrange(DOWN, buff=0.25).shift(DOWN * 1.6)
        self.go(s, 2, LaggedStart(*[FadeIn(x) for x in o], lag_ratio=0.6), rt=1.2)
        self.close(s)

        # 7 · Help and harm
        s = "guard"; self.title(7, "Help and harm")
        q = T("Where does the assistant help, and where does it hurt?", 34, GOLD).shift(UP * 2.4)
        self.go(s, 0, Write(q), rt=0.9)
        hl = VGroup(T("<b>helps</b>", 32, GREEN), T("boilerplate", 28, INK), T("test data", 28, INK), T("syntax you know", 28, INK)).arrange(DOWN, buff=0.25).shift(LEFT * 3.2 + UP * 0.4)
        hr = VGroup(T("<b>hurts</b>", 32, RED), T("code you cannot explain", 28, INK), T("a library version you did not check", 28, INK)).arrange(DOWN, buff=0.25).shift(RIGHT * 2.6 + UP * 0.6)
        self.go(s, 1, FadeIn(hl), rt=0.7)
        self.go(s, 2, FadeIn(hr), rt=0.7)
        rule = T("Explain each line in one sentence, or delete it or rewrite it.", 30, VIOLET).to_edge(DOWN, buff=0.8)
        self.go(s, 3, Write(rule), rt=1.0)
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        q = T("The round grades the driver, never the navigator.", 36, INK).shift(UP * 2.3)
        self.go(s, 0, Write(q), rt=0.9)
        m = T("read the task · write a test · build small · verify out loud", 32, GREEN).shift(UP * 0.9)
        self.go(s, 1, Write(m), rt=1.0)
        c = T("check every version · explain every line", 34, VIOLET).shift(DOWN * 0.3)
        self.go(s, 2, FadeIn(c), rt=0.6)
        n = T("Next: an agent that loops forever", 28, GOLD).to_edge(DOWN, buff=0.5)
        self.go(s, 3, FadeIn(n), rt=0.5)
        self.close(s)
