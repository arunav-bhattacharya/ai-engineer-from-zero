"""3Blue1Brown-style twin of "Test it like a payment feature" (w08d7-test), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
billpay_agent.py (Sonnet 5.5, strict, auto); billpay_agent_local.py (qwen3.5 9B, about 7 GB, step cap 6). tau-bench retail: best GPT-4o agent all 8 tries about 25 percent.
render: TIMELINE=.../w08d7-test.timeline.json manim -r 2560,1440 --fps 30 w08d7-test.manim.py TestLikePayments"""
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


class TestLikePayments(Scene):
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
        # 1 · One agent, three providers
        s = "pickup"; self.title(1, "One agent, three providers")
        ps = VGroup(node("Claude", VIOLET, w=2.6), node("Ollama", GREEN, w=2.6), node("OpenAI", BLUE, w=2.6)).arrange(RIGHT, buff=0.8).shift(UP * 1.4)
        self.go(s, 0, FadeIn(ps), rt=0.6)
        f = T("<tt>billpay_agent.py</tt>: large hosted models call tools more reliably", 28, INK).shift(DOWN * 0.1)
        self.mid(s, 0, 0.5, FadeIn(f), ps[0][0].animate.set_fill(VIOLET, 0.3), rt=0.6)
        cfg = code(["model: Sonnet 5.5", "strict tools", 'tool_choice: "auto"'], 26).shift(DOWN * 1.7)
        self.go(s, 1, FadeIn(cfg), rt=0.6)
        self.close(s)

        # 2 · The local agent
        s = "local"; self.title(2, "The local agent")
        f = T("<tt>billpay_agent_local.py</tt>: the same tools on Ollama", 30, GREEN).shift(UP * 2.0)
        self.go(s, 0, FadeIn(f), rt=0.6)
        d = rows([("arguments arrive as an object", INK), ('each result: its own message, role “tool”', INK)], 28, 0.3).shift(UP * 0.5)
        self.mid(s, 0, 0.4, FadeIn(d), rt=0.6)
        m = VGroup(node("qwen3.5 9B", GREEN, w=2.8), T("about 7 GB", 28, DIM), node("step cap: 6", GOLD, w=2.6)).arrange(RIGHT, buff=0.7).shift(DOWN * 1.3)
        self.go(s, 1, FadeIn(m[:2]), rt=0.5)
        self.mid(s, 1, 0.6, FadeIn(m[2]), rt=0.5)
        self.close(s)

        # 3 · Where small models stumble
        s = "stumble"; self.title(3, "Where small models stumble")
        st = VGroup(node("invents a bill ID", RED, w=3.8, h=0.75, size=26), node("same tool twice", RED, w=3.8, h=0.75, size=26), node("the call as text", RED, w=3.8, h=0.75, size=26)).arrange(DOWN, buff=0.35).shift(LEFT * 3.2 + DOWN * 0.1)
        gd = VGroup(node("an instructive error", GREEN, w=4.4, h=0.75, size=26), node("finds the first payment", GREEN, w=4.4, h=0.75, size=26), node("runs nothing", GREEN, w=4.4, h=0.75, size=26)).arrange(DOWN, buff=0.35).shift(RIGHT * 3.0 + DOWN * 0.1)
        self.go(s, 0, LaggedStart(*[FadeIn(x) for x in st], lag_ratio=0.4), rt=1.4)
        self.go(s, 1, LaggedStart(*[AnimationGroup(GrowArrow(arr(a_, b_)), FadeIn(b_)) for a_, b_ in zip(st, gd)], lag_ratio=0.6), rt=2.4)
        self.close(s)

        # 4 · The OpenAI port
        s = "openai"; self.title(4, "The OpenAI port")
        t = T("your task", 34, GOLD).shift(UP * 2.0)
        it = rows([("Responses API", BLUE), ("parse the arguments with <tt>json.loads</tt>", BLUE), ("return <tt>function_call_output</tt> items with their <tt>call_id</tt>", BLUE)], 30, 0.4).shift(DOWN * 0.1)
        self.go(s, 0, FadeIn(t), FadeIn(it[0]), rt=0.5)
        self.mid(s, 0, 0.35, FadeIn(it[1]), rt=0.5)
        self.mid(s, 0, 0.65, FadeIn(it[2]), rt=0.5)
        self.close(s)

        # 5 · "Done" proves little
        s = "done"; self.title(5, "“Done” proves little")
        ch = node("“Done, your payment is scheduled.”", VIOLET, w=7.0).shift(UP * 1.0)
        self.go(s, 0, FadeIn(ch), rt=0.6)
        pl = T("proves little", 32, RED).next_to(ch, DOWN, buff=0.35)
        self.mid(s, 0, 0.6, FadeIn(pl), rt=0.5)
        cs = VGroup(T("after a failed call", 28, INK), T("after two calls", 28, INK)).arrange(RIGHT, buff=1.6).shift(DOWN * 1.2)
        self.go(s, 1, FadeIn(cs), rt=0.6)
        self.close(s)

        # 6 · Count the drawer
        s = "count"; self.title(6, "Count the drawer")
        rep = node("cashier: “sales went well”", DIM, w=5.0).shift(LEFT * 3.0 + UP * 0.8)
        dr = node("manager counts the drawer", GREEN, w=5.0).shift(RIGHT * 3.0 + UP * 0.8)
        self.go(s, 0, FadeIn(rep), rt=0.5)
        self.mid(s, 0, 0.6, FadeIn(dr), rt=0.5)
        mp = rows([("drawer = the payments table", VIOLET), ("cashier's report = the chat", VIOLET)], 28, 0.2).shift(DOWN * 1.2)
        self.go(s, 1, FadeIn(mp), rt=0.6)
        self.close(s)

        # 7 · Grade the database
        s = "tau"; self.title(7, "Grade the database")
        a = node("final database state", BLUE, w=4.4); b = node("expected state", GREEN, w=4.0)
        VGroup(a, b).arrange(RIGHT, buff=1.4).shift(UP * 1.4)
        eq = T("=?", 40, GOLD).move_to(VGroup(a, b))
        tb = T("Sierra tau-bench", 26, DIM).next_to(VGroup(a, b), UP, buff=0.3)
        self.go(s, 0, FadeIn(tb), FadeIn(a), FadeIn(b), FadeIn(eq), rt=0.7)
        bars, labs = bar_chart([25], ["retail, best GPT-4o agent, all 8 tries: about 25%"], [RED], unit=0.06, w=1.6, size=26)
        bg = Rectangle(width=1.6, height=0.06 * 100, stroke_color=DIM, stroke_width=2).move_to(bars[0], aligned_edge=DOWN)
        VGroup(bars, labs, bg).shift(DOWN * 1.6)
        bg.scale(0.5, about_edge=DOWN); bars.scale(0.5, about_edge=DOWN); labs.next_to(bg, DOWN, buff=0.2)
        self.go(s, 1, Create(bg), GrowFromEdge(bars[0], DOWN), FadeIn(labs), rt=0.8)
        one = T("one run proves little", 28, GOLD).next_to(bg, RIGHT, buff=0.6)
        self.mid(s, 1, 0.7, FadeIn(one), rt=0.5)
        self.close(s)

        # 8 · A test in three steps
        s = "three"; self.title(8, "A test in three steps")
        st = VGroup(*[VGroup(T(f"<b>{i}</b>", 30, GOLD), T(x, 28, INK)).arrange(RIGHT, buff=0.4) for i, x in enumerate(
            ["reset the database, run a scripted request, approval always yes", "assert: exactly one scheduled row for bill 1001, full amount", "repeat 5 times, report pass to the k: every try passes"], 1)]).arrange(DOWN, buff=0.6, aligned_edge=LEFT)
        self.go(s, 0, FadeIn(st[0], shift=RIGHT * 0.2), rt=0.6)
        self.go(s, 1, FadeIn(st[1], shift=RIGHT * 0.2), rt=0.6)
        self.go(s, 2, FadeIn(st[2], shift=RIGHT * 0.2), rt=0.6)
        self.close(s)

        # 9 · Two public incidents
        s = "incidents"; self.title(9, "Two public incidents")
        a = VGroup(T("a coding agent", 30, RED), T("deleted a production database", 26, INK), T("one API call, no confirmation", 26, INK)).arrange(DOWN, buff=0.15).shift(LEFT * 3.3 + UP * 0.6)
        b = VGroup(T("OpenAI Operator", 30, RED), T("asked to find cheap eggs", 26, INK), T("bought them without asking", 26, INK)).arrange(DOWN, buff=0.15).shift(RIGHT * 3.3 + UP * 0.6)
        self.go(s, 0, FadeIn(a), rt=0.6)
        self.go(s, 1, FadeIn(b), rt=0.6)
        fx = T("fixed by: the approval stop, queries for one user", 30, GREEN).shift(DOWN * 1.6)
        self.mid(s, 1, 0.65, FadeIn(fx), rt=0.5)
        self.close(s)

        # 10 · The moral
        s = "moral"; self.title(10, "The moral")
        m = T("Check the data, not the chat, over several runs.", 34, GREEN).shift(UP * 1.0)
        c = T("A confident reply can sit on top of a wrong table.", 30, GOLD).shift(DOWN * 0.3)
        self.go(s, 0, Write(m), rt=0.9)
        self.mid(s, 0, 0.6, FadeIn(c), rt=0.5)
        n = T("Next: Agentic RAG", 30, GOLD).to_edge(DOWN, buff=0.6)
        self.go(s, 1, FadeIn(n), rt=0.5)
        self.close(s)
