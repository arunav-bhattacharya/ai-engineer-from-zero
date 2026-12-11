"""3Blue1Brown-style twin of "Same idea, three wire formats" (w08d1-wire), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
Local model numbers: one practitioner, 20 requests per model on a 16 GB laptop; better 7 to 8B models made a valid call about 80 to 90 percent of the time, one about 30 percent (approximate).
render: TIMELINE=.../w08d1-wire.timeline.json manim -r 2560,1440 --fps 30 w08d1-wire.manim.py WireFormats"""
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


class WireFormats(Scene):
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
        # 1 · Three providers, one idea
        s = "pickup"; self.title(1, "Three providers, one idea")
        ps = VGroup(node("Claude", VIOLET, w=2.6), node("local model", GREEN, w=2.6), node("OpenAI", BLUE, w=2.6)).arrange(RIGHT, buff=0.8).shift(UP * 1.4)
        tags = VGroup(T("so far", 24, DIM), T("free, for tests", 24, DIM), T("backup", 24, DIM))
        for t_, p in zip(tags, ps): t_.next_to(p, DOWN, buff=0.2)
        self.go(s, 0, FadeIn(ps[0]), FadeIn(tags[0]), rt=0.5)
        self.mid(s, 0, 0.5, FadeIn(ps[1:]), FadeIn(tags[1:]), rt=0.7)
        idea = T("same idea", 34, GREEN).shift(DOWN * 0.9)
        wire = T("different wire format: the exact JSON shape on the network", 30, GOLD).next_to(idea, DOWN, buff=0.4)
        self.go(s, 1, FadeIn(idea), rt=0.5)
        self.mid(s, 1, 0.45, Write(wire), rt=0.9)
        self.close(s)

        # 2 · One transfer, three banks
        s = "banks"; self.title(2, "One transfer, three banks")
        facts = node("amount, account, reference", GOLD, w=5.0).shift(UP * 1.8)
        self.go(s, 0, FadeIn(facts), rt=0.6)
        forms = VGroup()
        for i in range(3):
            f = VGroup(*[Rectangle(width=w_, height=0.3, stroke_color=INK, stroke_width=1.5) for w_ in [[1.6, 0.8, 1.1], [0.8, 1.1, 1.6], [1.1, 1.6, 0.8]][i]]).arrange(DOWN, buff=0.12, aligned_edge=[LEFT, RIGHT, ORIGIN][i])
            forms.add(VGroup(SurroundingRectangle(f, buff=0.2, color=BLUE, corner_radius=0.1), f, T(f"bank {'ABC'[i]}", 24, BLUE)))
            forms[-1][2].next_to(forms[-1][0], DOWN, buff=0.15)
        forms.arrange(RIGHT, buff=1.2).shift(DOWN * 0.2)
        self.mid(s, 0, 0.55, LaggedStart(*[FadeIn(f) for f in forms], lag_ratio=0.3), rt=1.2)
        mp = rows([("the facts = the schema, the call and the result", VIOLET), ("the three forms = the three wire formats", VIOLET)], 28, 0.2).to_edge(DOWN, buff=0.6)
        self.go(s, 1, LaggedStart(*[FadeIn(x) for x in mp], lag_ratio=0.7), rt=1.6)
        self.close(s)

        def table3(vals, color, sid):
            hd = VGroup(T("schema", 28, DIM), T("call", 28, DIM), T("result", 28, DIM))
            vs = VGroup(*[T(f"<tt>{v}</tt>", 30, color) for v in vals])
            grid = VGroup(*[VGroup(h, v).arrange(DOWN, buff=0.35) for h, v in zip(hd, vs)]).arrange(RIGHT, buff=1.0).shift(UP * 0.3)
            return grid

        # 3 · Claude
        s = "claude"; self.title(3, "Claude")
        g = table3(["input_schema", "tool_use block", "tool_result"], VIOLET, s)
        idn = T("with its <tt>tool_use_id</tt>", 28, INK).next_to(g[2], DOWN, buff=0.35)
        self.go(s, 0, FadeIn(g[0]), rt=0.5)
        self.mid(s, 0, 0.35, FadeIn(g[1]), rt=0.5)
        self.mid(s, 0, 0.65, FadeIn(g[2]), FadeIn(idn), rt=0.6)
        self.close(s)

        # 4 · OpenAI
        s = "openai"; self.title(4, "OpenAI")
        api = T("Responses API", 30, BLUE).shift(UP * 2.2)
        g = table3(["parameters", "function_call", "function_call_output"], BLUE, s)
        idn = T("with its <tt>call_id</tt>", 28, INK).next_to(g[2], DOWN, buff=0.35)
        self.go(s, 0, FadeIn(api), FadeIn(g[0]), rt=0.6)
        self.mid(s, 0, 0.6, FadeIn(g[1]), rt=0.5)
        self.go(s, 1, FadeIn(g[2]), FadeIn(idn), rt=0.6)
        self.close(s)

        # 5 · Ollama
        s = "ollama"; self.title(5, "Ollama")
        api = T("native API", 30, GREEN).shift(UP * 2.2)
        g = table3(["function.parameters", "message.tool_calls", 'role: "tool"'], GREEN, s)
        self.go(s, 0, FadeIn(api), FadeIn(g[0]), rt=0.6)
        self.mid(s, 0, 0.6, FadeIn(g[1]), rt=0.5)
        self.go(s, 1, FadeIn(g[2]), rt=0.6)
        self.close(s)

        # 6 · Detail one: a string
        s = "string"; self.title(6, "Detail one: a string")
        oa = VGroup(T("OpenAI arguments", 28, BLUE), code(['"{\\"bill_id\\": \\"1001\\"}"'], 26)).arrange(DOWN, buff=0.3).shift(LEFT * 3.3 + UP * 0.8)
        pj = T("a string: <tt>json.loads()</tt> first", 28, GOLD).next_to(oa, DOWN, buff=0.35)
        self.go(s, 0, FadeIn(oa), rt=0.6)
        self.mid(s, 0, 0.6, FadeIn(pj), rt=0.5)
        ol = VGroup(T("Ollama arguments", 28, GREEN), code(['{"bill_id": "1001"}'], 26)).arrange(DOWN, buff=0.3).shift(RIGHT * 3.3 + UP * 0.8)
        oo = T("already an object", 28, GREEN).next_to(ol, DOWN, buff=0.35)
        self.go(s, 1, FadeIn(ol), FadeIn(oo), rt=0.6)
        self.close(s)

        # 7 · Details two to four
        s = "details"; self.title(7, "Details two to four")
        d = VGroup(
            VGroup(T("<b>2</b>", 32, GOLD), T("GPT-6 Astra, GPT-6.1 Sol: tool calls need the Responses API", 28, INK)).arrange(RIGHT, buff=0.4),
            VGroup(T("<b>3</b>", 32, GOLD), T("reasoning models return reasoning items: send them back", 28, INK)).arrange(RIGHT, buff=0.4),
            VGroup(T("<b>4</b>", 32, GOLD), T("Ollama: one tool message per result, tool name set", 28, INK)).arrange(RIGHT, buff=0.4)
        ).arrange(DOWN, buff=0.6, aligned_edge=LEFT)
        self.go(s, 0, FadeIn(d[0], shift=RIGHT * 0.2), rt=0.6)
        self.mid(s, 0, 0.55, FadeIn(d[1], shift=RIGHT * 0.2), rt=0.6)
        self.mid(s, 1, 0.4, FadeIn(d[2], shift=RIGHT * 0.2), rt=0.6)
        self.close(s)

        # 8 · Local models miss calls
        s = "local"; self.title(8, "Local models miss calls")
        c = code(["ollama show MODEL", "Capabilities:", "    tools"], 26).to_edge(LEFT, buff=0.5).shift(UP * 1.0)
        self.go(s, 0, FadeIn(c), rt=0.6)
        ax = Axes(x_range=[0, 3, 1], y_range=[0, 100, 25], x_length=3.8, y_length=3.4, tips=False,
                  axis_config={"color": DIM, "stroke_width": 2}, y_axis_config={"include_numbers": True, "font_size": 22}).shift(LEFT * 0.3 + DOWN * 0.3)
        cap = T("valid calls, 20 requests per model, 16 GB laptop", 24, DIM).next_to(ax, UP, buff=0.25)
        b1 = Rectangle(width=0.9, height=ax.y_axis.unit_size * 90, stroke_width=0, fill_color=GREEN, fill_opacity=0.35).move_to(ax.c2p(1, 0), aligned_edge=DOWN)
        b1b = Rectangle(width=0.9, height=ax.y_axis.unit_size * 80, stroke_width=0, fill_color=GREEN, fill_opacity=0.85).move_to(ax.c2p(1, 0), aligned_edge=DOWN)
        b2 = Rectangle(width=0.9, height=ax.y_axis.unit_size * 30, stroke_width=0, fill_color=RED, fill_opacity=0.85).move_to(ax.c2p(2, 0), aligned_edge=DOWN)
        l1 = T("better 7B to 8B models: 80 to 90%", 24, GREEN).next_to(ax, RIGHT, buff=0.3).shift(UP * 0.9)
        l2 = T("one model: 30%", 24, RED).next_to(l1, DOWN, buff=0.3, aligned_edge=LEFT)
        self.go(s, 1, Create(ax), FadeIn(cap), rt=0.8)
        self.mid(s, 1, 0.6, GrowFromEdge(b1, DOWN), GrowFromEdge(b1b, DOWN), FadeIn(l1), rt=0.8)
        ap = T("approximate", 24, DIM).next_to(l2, DOWN, buff=0.3, aligned_edge=LEFT)
        self.go(s, 2, GrowFromEdge(b2, DOWN), FadeIn(l2), rt=0.7)
        self.mid(s, 2, 0.6, FadeIn(ap), rt=0.4)
        self.close(s)

        # 9 · Three common failures
        s = "fails"; self.title(9, "Three common failures")
        f = VGroup(
            VGroup(T("JSON inside the text", 30, RED), T("instead of a real call", 26, DIM)).arrange(DOWN, buff=0.15),
            VGroup(T("keys with new names", 30, RED), T("<tt>bill</tt> for <tt>bill_id</tt>", 26, DIM)).arrange(DOWN, buff=0.15),
            VGroup(T("wrong values", 30, RED), T("such as the wrong city", 26, DIM)).arrange(DOWN, buff=0.15)).arrange(RIGHT, buff=1.0)
        self.go(s, 0, FadeIn(T("three common failures", 30, DIM).shift(UP * 1.8)), rt=0.4)
        self.mid(s, 0, 0.3, FadeIn(f[0]), rt=0.5)
        self.mid(s, 0, 0.6, FadeIn(f[1]), rt=0.5)
        self.mid(s, 0, 0.8, FadeIn(f[2]), rt=0.5)
        self.close(s)

        # 10 · Keep small models small
        s = "guard"; self.title(10, "Keep small models small")
        tl = VGroup(*[node("tool", GREEN, w=1.4, h=0.7, size=24) for _ in range(5)]).arrange(RIGHT, buff=0.3).shift(UP * 0.8)
        br = BraceLabel(tl, "3 to 5 tools", label_constructor=lambda s_, **k: T(s_, 30, GREEN), brace_direction=UP)
        ck = T("always check what comes back", 32, GOLD).shift(DOWN * 1.2)
        self.go(s, 0, FadeIn(tl), FadeIn(br), rt=0.7)
        self.mid(s, 0, 0.5, FadeIn(ck), rt=0.5)
        self.close(s)

        # 11 · The moral
        s = "moral"; self.title(11, "The moral")
        m = T("The round trip is the same everywhere.", 38, GREEN).shift(UP * 1.6)
        d1 = T("OpenAI: arguments as a string", 30, BLUE); d2 = T('Ollama: each result as role “tool”', 30, GREEN)
        VGroup(d1, d2).arrange(DOWN, buff=0.35).shift(DOWN * 0.1)
        self.go(s, 0, Write(m), rt=0.8)
        self.mid(s, 0, 0.55, FadeIn(d1), FadeIn(d2), rt=0.6)
        n = T("Next: Writing good tools", 30, GOLD).to_edge(DOWN, buff=0.6)
        self.go(s, 1, FadeIn(n), rt=0.5)
        self.close(s)
