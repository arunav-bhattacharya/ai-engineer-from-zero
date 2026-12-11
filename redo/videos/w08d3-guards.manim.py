"""3Blue1Brown-style twin of "Guards, and what long loops cost" (w08d3-guards), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
agent_loop.py guards: 6 model calls, 20,000 token run budget, exact repeat check. Framework caps: OpenAI Agents SDK 10 turns, Quarkus LangChain4j 10, LangChain4j core 100, Spring AI 150; Claude SDK tool runner no stated default. 0.95^10 is about 0.60.
render: TIMELINE=.../w08d3-guards.timeline.json manim -r 2560,1440 --fps 30 w08d3-guards.manim.py LoopGuards"""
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


class LoopGuards(Scene):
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
        # 1 · Guards the model cannot pass
        s = "pickup"; self.title(1, "Guards the model cannot pass")
        m = node("model", VIOLET, w=2.4).shift(RIGHT * 3.4 + UP * 0.2)
        gs = VGroup(*[Rectangle(width=0.25, height=1.8, stroke_width=0, fill_color=GOLD, fill_opacity=0.85) for _ in range(3)]).arrange(RIGHT, buff=0.35).shift(LEFT * 0.2 + UP * 0.2)
        lp = node("loop", BLUE, w=2.0).shift(LEFT * 4.2 + UP * 0.2)
        self.go(s, 0, FadeIn(lp), FadeIn(m), rt=0.6)
        a = Arrow(lp.get_right(), m.get_left(), buff=0.1, color=DIM, stroke_width=3)
        gl = T("<tt>agent_loop.py</tt>: three guards, before every model call", 28, GOLD).shift(DOWN * 1.6)
        self.go(s, 1, GrowArrow(a), LaggedStart(*[FadeIn(g_) for g_ in gs], lag_ratio=0.3), rt=0.9)
        self.mid(s, 1, 0.5, FadeIn(gl), rt=0.5)
        self.close(s)

        # 2 · Three guards in the file
        s = "three"; self.title(2, "Three guards in the file")
        g = VGroup(
            VGroup(T("<b>1</b>", 32, GOLD), T("step cap: 6 model calls per question", 30, INK)).arrange(RIGHT, buff=0.4),
            VGroup(T("<b>2</b>", 32, GOLD), T("run budget: 20,000 tokens, checked before each call", 30, INK)).arrange(RIGHT, buff=0.4),
            VGroup(T("<b>3</b>", 32, GOLD), T("repeat check: same tool, same arguments, skipped", 30, INK)).arrange(RIGHT, buff=0.4)).arrange(DOWN, buff=0.55, aligned_edge=LEFT)
        self.go(s, 0, FadeIn(g[0], shift=RIGHT * 0.2), rt=0.6)
        self.mid(s, 0, 0.5, FadeIn(g[1], shift=RIGHT * 0.2), rt=0.6)
        self.go(s, 1, FadeIn(g[2], shift=RIGHT * 0.2), rt=0.6)
        self.close(s)

        # 3 · Why max_tokens is not enough
        s = "why"; self.title(3, "Why max_tokens is not enough")
        cap = DashedLine(LEFT * 6, RIGHT * 6, color=RED).shift(UP * 0.6)
        cl = T("<tt>max_tokens</tt>: one response", 26, RED).next_to(cap, UP, buff=0.1).to_edge(RIGHT, buff=0.6)
        bs = VGroup(*[Rectangle(width=0.16, height=1.4, stroke_width=0, fill_color=BLUE, fill_opacity=0.8) for _ in range(50)]).arrange(RIGHT, buff=0.06, aligned_edge=DOWN).move_to(DOWN * 0.15)
        self.go(s, 0, Create(cap), FadeIn(cl), rt=0.6)
        self.mid(s, 0, 0.45, LaggedStart(*[FadeIn(b_) for b_ in bs], lag_ratio=0.05), rt=1.6)
        ft = T("50 calls, each under the limit", 28, BLUE).next_to(bs, DOWN, buff=0.3)
        self.mid(s, 0, 0.8, FadeIn(ft), rt=0.4)
        fx = T("In your code: a run cap, a wall-clock timeout, a kill switch", 30, GREEN).to_edge(DOWN, buff=0.6)
        self.go(s, 1, FadeIn(fx), rt=0.6)
        self.close(s)

        # 4 · Two limits on a card
        s = "card"; self.title(4, "Two limits on a card")
        cd = RoundedRectangle(corner_radius=0.2, width=3.4, height=2.1, stroke_color=GOLD, stroke_width=3, fill_color=GOLD, fill_opacity=0.1).shift(LEFT * 4.0 + UP * 0.6)
        cdl = T("company card", 26, GOLD).move_to(cd)
        l1 = VGroup(T("limit per purchase", 30, INK), T("stops one big charge", 26, GREEN)).arrange(DOWN, buff=0.15, aligned_edge=LEFT)
        l2 = VGroup(T("daily limit", 30, INK), T("stops fifty small charges in one night", 26, GREEN)).arrange(DOWN, buff=0.15, aligned_edge=LEFT)
        VGroup(l1, l2).arrange(DOWN, buff=0.5, aligned_edge=LEFT).shift(RIGHT * 1.8 + UP * 0.6)
        self.go(s, 0, FadeIn(cd), FadeIn(cdl), FadeIn(l1), rt=0.7)
        self.mid(s, 0, 0.55, FadeIn(l2), rt=0.6)
        mp = rows([("limit per purchase = max tokens", VIOLET), ("daily limit = your run budget", VIOLET)], 28, 0.2).to_edge(DOWN, buff=0.6)
        self.go(s, 1, FadeIn(mp), rt=0.6)
        self.close(s)

        # 5 · Framework step caps
        s = "defaults"; self.title(5, "Framework step caps")
        h = T("every framework has a step cap, with very different defaults", 28, DIM).shift(UP * 2.4)
        self.go(s, 0, FadeIn(h), rt=0.5)
        names = ["OpenAI Agents SDK", "Quarkus LangChain4j", "LangChain4j core", "Spring AI"]
        vals = [10, 10, 100, 150]
        y0 = UP * 1.4
        bars = VGroup(); labs = VGroup(); nums = VGroup()
        for i, (n_, v_) in enumerate(zip(names, vals)):
            lab = T(n_, 26, INK).move_to(y0 + DOWN * 0.75 * i + LEFT * 3.6, aligned_edge=RIGHT)
            b_ = Rectangle(width=0.045 * v_, height=0.45, stroke_width=0, fill_color=[GREEN, GREEN, GOLD, RED][i], fill_opacity=0.85).next_to(lab, RIGHT, buff=0.3)
            nm = T(str(v_), 26, INK).next_to(b_, RIGHT, buff=0.15)
            labs.add(lab); bars.add(b_); nums.add(nm)
        self.go(s, 1, FadeIn(labs[:2]), GrowFromEdge(bars[0], LEFT), GrowFromEdge(bars[1], LEFT), FadeIn(nums[:2]), rt=0.8)
        self.mid(s, 1, 0.55, FadeIn(labs[2:]), GrowFromEdge(bars[2], LEFT), GrowFromEdge(bars[3], LEFT), FadeIn(nums[2:]), rt=0.9)
        cs = T("Claude SDK tool runner: <tt>max_iterations</tt>, no default in the docs", 26, GOLD).to_edge(DOWN, buff=0.7)
        self.go(s, 2, FadeIn(cs), rt=0.6)
        self.close(s)

        # 6 · Set the cap yourself
        s = "setcap"; self.title(6, "Set the cap yourself")
        c = code(["MAX_STEPS = 6"], 40).shift(UP * 1.0)
        self.go(s, 0, FadeIn(c), rt=0.6)
        d = VGroup(T("Quarkus service: 10", 28, INK), T("plain LangChain4j service: 100", 28, INK)).arrange(RIGHT, buff=1.2).shift(DOWN * 0.9)
        self.mid(s, 0, 0.5, FadeIn(d), rt=0.6)
        self.close(s)

        # 7 · A loop that ran for days
        s = "story"; self.title(7, "A loop that ran for days")
        a1 = node("agent A", VIOLET, w=2.2).shift(LEFT * 2.4 + UP * 0.8); a2 = node("agent B", VIOLET, w=2.2).shift(RIGHT * 2.4 + UP * 0.8)
        top = CurvedArrow(a1.get_top(), a2.get_top(), angle=-PI / 3, color=DIM); bot = CurvedArrow(a2.get_bottom(), a1.get_bottom(), angle=-PI / 3, color=DIM)
        st = T("11 days, $47,000", 34, RED).shift(DOWN * 1.0)
        self.go(s, 0, FadeIn(a1), FadeIn(a2), Create(top), Create(bot), rt=0.8)
        self.mid(s, 0, 0.55, FadeIn(st), rt=0.5)
        an = T("a vendor story, no named company: an anecdote", 26, DIM).next_to(st, DOWN, buff=0.3)
        ls = T("Logs record a runaway loop. They do not stop it.", 30, GOLD).to_edge(DOWN, buff=0.5)
        self.go(s, 1, FadeIn(an), rt=0.5)
        self.mid(s, 1, 0.55, FadeIn(ls), rt=0.6)
        self.close(s)

        # 8 · Tokens and time
        s = "cost"; self.title(8, "Tokens and time")
        bars, labs = bar_chart([1, 4, 15], ["chat: 1x", "agent: 4x", "multi-agent: 15x"], [BLUE, GOLD, RED], unit=0.2, w=1.1, buff=1.0)
        VGroup(bars, labs).shift(LEFT * 3.2 + DOWN * 0.4)
        tl = T("tokens (Anthropic)", 26, DIM).next_to(bars, UP, buff=0.3)
        self.go(s, 0, FadeIn(tl), GrowFromEdge(bars[0], DOWN), FadeIn(labs[0]), rt=0.6)
        self.mid(s, 0, 0.6, GrowFromEdge(bars[1], DOWN), GrowFromEdge(bars[2], DOWN), FadeIn(labs[1:]), rt=0.9)
        tm = VGroup(T("time", 30, INK), T("each tool call: one more round trip", 26, INK), T("and the context grows", 26, INK)).arrange(DOWN, buff=0.25).shift(RIGHT * 3.4 + UP * 0.4)
        self.go(s, 1, FadeIn(tm), rt=0.6)
        self.close(s)

        # 9 · Errors stack up
        s = "stack"; self.title(9, "Errors stack up")
        eq = MathTex(r"0.95^{10} \approx 0.60", font_size=72, color=INK).shift(UP * 1.4)
        self.go(s, 0, Write(eq), rt=1.0)
        ax = Axes(x_range=[0, 10, 1], y_range=[0, 1, 0.25], x_length=7, y_length=2.2, tips=False, axis_config={"color": DIM, "stroke_width": 2}).shift(DOWN * 1.1)
        dots = VGroup(*[Dot(ax.c2p(k, 0.95 ** k), radius=0.06, color=GOLD) for k in range(11)])
        self.mid(s, 0, 0.5, Create(ax), LaggedStart(*[FadeIn(d_) for d_ in dots], lag_ratio=0.1), rt=1.2)
        nt = T("arithmetic, not a measured rate", 26, DIM).next_to(ax, DOWN, buff=0.25)
        self.go(s, 1, FadeIn(nt), rt=0.5)
        self.close(s)

        # 10 · What helps
        s = "help"; self.title(10, "What helps")
        rs = VGroup(*[node("read", BLUE, w=1.4, h=0.6, size=24) for _ in range(3)]).arrange(DOWN, buff=0.2).shift(LEFT * 3.5 + UP * 0.6)
        rt_ = T("three reads, one round trip", 30, GREEN).next_to(rs, RIGHT, buff=0.8)
        self.go(s, 0, FadeIn(rs), FadeIn(rt_), rt=0.7)
        sm = T("small local models: tighter caps, such as 5 steps", 30, GOLD).shift(DOWN * 1.5)
        self.go(s, 1, FadeIn(sm), rt=0.6)
        self.close(s)

        # 11 · The moral
        s = "moral"; self.title(11, "The moral")
        cp = VGroup(*[node(x, GOLD, w=2.2, h=0.8, size=26) for x in ["steps", "tokens", "repeats", "time"]]).arrange(RIGHT, buff=0.4).shift(UP * 0.9)
        ct = T("Cap the run in your code:", 32, INK).next_to(cp, UP, buff=0.4)
        self.go(s, 0, FadeIn(ct), LaggedStart(*[FadeIn(x) for x in cp], lag_ratio=0.3), rt=1.2)
        sh = T("Keep loops short.", 36, GREEN).shift(DOWN * 0.8)
        self.mid(s, 0, 0.6, Write(sh), rt=0.6)
        n = T("Next: Workflow or agent?", 30, GOLD).to_edge(DOWN, buff=0.6)
        self.go(s, 1, FadeIn(n), rt=0.5)
        self.close(s)
