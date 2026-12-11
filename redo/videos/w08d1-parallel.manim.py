"""3Blue1Brown-style twin of "Several tool calls in one reply" (w08d1-parallel), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
Claude 4 and later models make parallel tool calls by default (Anthropic docs).
render: TIMELINE=.../w08d1-parallel.timeline.json manim -r 2560,1440 --fps 30 w08d1-parallel.manim.py ParallelCalls"""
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


class ParallelCalls(Scene):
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
        # 1 · Two bills, one question
        s = "pickup"; self.title(1, "Two bills, one question")
        q = T("“What do I owe on bill 1001, and on bill 1002?”", 34, INK).shift(UP * 2.0)
        self.go(s, 0, Write(q), rt=1.0)
        b1 = node("look up 1001", BLUE, w=3.0); b2 = node("look up 1002", BLUE, w=3.0)
        VGroup(b1, b2).arrange(RIGHT, buff=1.4).shift(DOWN * 0.2)
        self.mid(s, 0, 0.7, FadeIn(b1), FadeIn(b2), rt=0.6)
        nd = T("no link between them", 30, GOLD).next_to(VGroup(b1, b2), DOWN, buff=0.5)
        w = T("so why wait?", 36, VIOLET).next_to(nd, DOWN, buff=0.4)
        self.go(s, 1, FadeIn(nd), rt=0.5)
        self.mid(s, 1, 0.55, Write(w), rt=0.6)
        self.close(s)

        # 2 · Two calls in one reply
        s = "both"; self.title(2, "Two calls in one reply")
        rep = RoundedRectangle(corner_radius=0.2, width=7.4, height=3.4, stroke_color=VIOLET, stroke_width=3).shift(DOWN * 0.3)
        rl = T("one reply from Claude", 30, VIOLET).next_to(rep, UP, buff=0.25)
        self.go(s, 0, Create(rep), FadeIn(rl), rt=0.8)
        doc = T("Claude 4 and later: parallel calls by default", 28, DIM).to_edge(DOWN, buff=0.45)
        self.mid(s, 0, 0.6, FadeIn(doc), rt=0.5)
        u1 = node("<tt>tool_use</tt>  id: toolu_A", BLUE, w=5.6, h=0.9, size=28)
        u2 = node("<tt>tool_use</tt>  id: toolu_B", BLUE, w=5.6, h=0.9, size=28)
        VGroup(u1, u2).arrange(DOWN, buff=0.4).move_to(rep)
        self.go(s, 1, LaggedStart(FadeIn(u1), FadeIn(u2), lag_ratio=0.4), rt=1.0)
        self.close(s)

        # 3 · A batch of instructions
        s = "batch"; self.title(3, "A batch of instructions")
        bf = VGroup(*[T(f"<tt>line {i}: pay request {i}</tt>", 26, INK) for i in (1, 2, 3)]).arrange(DOWN, buff=0.2, aligned_edge=LEFT)
        bb = SurroundingRectangle(bf, buff=0.3, color=GOLD, corner_radius=0.15)
        batch = VGroup(bb, bf).shift(LEFT * 3.6 + UP * 0.9)
        rf = VGroup(*[T(f"<tt>request {i}: result</tt>", 26, INK) for i in (1, 2, 3)]).arrange(DOWN, buff=0.2, aligned_edge=LEFT)
        rb = SurroundingRectangle(rf, buff=0.3, color=GREEN, corner_radius=0.15)
        resp = VGroup(rb, rf).shift(RIGHT * 3.6 + UP * 0.9)
        svc = node("your service", BLUE, w=2.4, h=0.8, size=26).move_to(UP * 0.9)
        a1, a2 = arr(batch, svc), arr(svc, resp)
        self.go(s, 0, FadeIn(batch), FadeIn(svc), GrowArrow(a1), rt=0.8)
        self.mid(s, 0, 0.6, GrowArrow(a2), FadeIn(resp), rt=0.8)
        mp = rows([("the batch = the reply of the model", VIOLET), ("each line = one tool use block", VIOLET), ("the response file = one user message with every result", VIOLET)], 28, 0.22).shift(DOWN * 2.0)
        self.go(s, 1, LaggedStart(*[FadeIn(x) for x in mp], lag_ratio=0.7), rt=2.4)
        self.close(s)

        # 4 · Rule one: one message back
        s = "onemsg"; self.title(4, "Rule one: one message back")
        good = VGroup(node("user message", GREEN, w=4.4, h=1.6, size=26))
        inner = VGroup(node("result A", GREEN, w=1.8, h=0.55, size=22), node("result B", GREEN, w=1.8, h=0.55, size=22)).arrange(RIGHT, buff=0.25)
        good[0][1].shift(UP * 0.45); inner.move_to(good[0][0]).shift(DOWN * 0.25)
        good.add(inner); good.shift(LEFT * 3.2 + UP * 0.4)
        ok = T("one message: yes", 30, GREEN).next_to(good, DOWN, buff=0.35)
        self.go(s, 0, FadeIn(good), FadeIn(ok), rt=0.8)
        bad = VGroup(node("message: result A", RED, w=3.8, h=0.7, size=24), node("message: result B", RED, w=3.8, h=0.7, size=24)).arrange(DOWN, buff=0.25).shift(RIGHT * 3.2 + UP * 0.4)
        no = T("two messages: no", 30, RED).next_to(bad, DOWN, buff=0.35)
        self.mid(s, 0, 0.6, FadeIn(bad), FadeIn(no), rt=0.7)
        t = T("Separate messages teach Claude to stop its parallel calls.", 30, GOLD).to_edge(DOWN, buff=0.8)
        self.go(s, 1, Write(t), rt=0.9)
        self.close(s)

        # 5 · An error is still a result
        s = "missing"; self.title(5, "An error is still a result")
        r1 = node("BILL-1001: amount due", GREEN, w=4.4, h=0.8, size=26)
        r2 = node("BILL-1002: not found", RED, w=4.4, h=0.8, size=26)
        VGroup(r1, r2).arrange(DOWN, buff=0.35).shift(LEFT * 3.0 + UP * 0.6)
        e = T('<tt>"is_error": true</tt>', 30, RED).next_to(r2, RIGHT, buff=0.5)
        self.go(s, 0, FadeIn(r1), FadeIn(r2), rt=0.7)
        self.mid(s, 0, 0.6, FadeIn(e), rt=0.5)
        msg = T("what happened, and what to try next", 30, INK).shift(DOWN * 1.1)
        ask = T("Model: “Please check the bill ID.”  No bill is invented.", 30, GREEN).next_to(msg, DOWN, buff=0.45)
        self.go(s, 1, FadeIn(msg), rt=0.5)
        self.mid(s, 1, 0.55, FadeIn(ask), rt=0.6)
        self.close(s)

        # 6 · Rule two: answer every call
        s = "skip"; self.title(6, "Rule two: answer every call")
        uses = VGroup(*[node(f"<tt>tool_use</tt> {k}", BLUE, w=2.8, h=0.75, size=24) for k in "ABC"]).arrange(DOWN, buff=0.35).shift(LEFT * 3.4)
        res = VGroup(node("result A: failed", RED, w=4.2, h=0.75, size=24), node("result B: not executed", GOLD, w=4.2, h=0.75, size=24),
                     node("result C: not executed", GOLD, w=4.2, h=0.75, size=24)).arrange(DOWN, buff=0.35).shift(RIGHT * 2.6)
        ar = VGroup(*[arr(u, r) for u, r in zip(uses, res)])
        self.go(s, 0, FadeIn(uses), FadeIn(res[0]), GrowArrow(ar[0]), rt=0.8)
        self.mid(s, 0, 0.6, FadeIn(res[1:]), GrowArrow(ar[1]), GrowArrow(ar[2]), rt=0.7)
        rs = T("reason: the preceding call failed", 28, GOLD).next_to(res, DOWN, buff=0.4)
        ev = T("Every tool use block gets its own answer.", 32, GREEN).to_edge(DOWN, buff=0.5)
        self.go(s, 1, FadeIn(rs), rt=0.5)
        self.mid(s, 1, 0.55, Write(ev), rt=0.8)
        self.close(s)

        # 7 · Rule three: writes in order
        s = "order"; self.title(7, "Rule three: writes in order")
        w1 = node("write 1: schedule payment", GOLD, w=4.4); w2 = node("write 2: the next change", GOLD, w=4.4)
        VGroup(w1, w2).arrange(RIGHT, buff=1.2).shift(UP * 1.2)
        a = arr(w1, w2)
        self.go(s, 0, FadeIn(w1), rt=0.6)
        self.mid(s, 0, 0.5, GrowArrow(a), FadeIn(w2), rt=0.7)
        se = T("side effect: it changes something", 28, DIM).next_to(VGroup(w1, w2), DOWN, buff=0.4)
        self.mid(s, 0, 0.75, FadeIn(se), rt=0.5)
        chk = T("Did write 1 fail? Know it before write 2 runs.", 30, RED).shift(DOWN * 0.9)
        rd = T("Parallel calls: only for reads that do not depend on each other.", 30, GREEN).next_to(chk, DOWN, buff=0.45)
        self.go(s, 1, FadeIn(chk), w1[0].animate.set_stroke(RED), rt=0.6)
        self.mid(s, 1, 0.55, FadeIn(rd), rt=0.6)
        self.close(s)

        # 8 · Turning parallel off
        s = "off"; self.title(8, "Turning parallel off")
        ok = code(['"tool_choice": {', '    "type": "auto",', '    "disable_parallel_tool_use": true', '}'], 26).shift(UP * 0.6)
        okl = T("inside tool choice", 30, GREEN).next_to(ok, DOWN, buff=0.35)
        self.go(s, 0, FadeIn(ok), rt=0.7)
        self.mid(s, 0, 0.6, FadeIn(okl), rt=0.5)
        bad = T("at the top level of the request: the wrong place", 30, RED).to_edge(DOWN, buff=0.7)
        self.go(s, 1, FadeIn(bad), rt=0.5)
        self.close(s)

        # 9 · OpenAI and Ollama
        s = "others"; self.title(9, "OpenAI and Ollama")
        o = VGroup(T("OpenAI", 36, BLUE), T("assume several calls in every response", 28, INK),
                   T('<tt>parallel_tool_calls: false</tt>  allows 0 or 1 call', 28, GOLD)).arrange(DOWN, buff=0.3).shift(UP * 1.0)
        self.go(s, 0, FadeIn(o[0]), FadeIn(o[1]), rt=0.6)
        self.mid(s, 0, 0.55, FadeIn(o[2]), rt=0.6)
        ol = VGroup(T("Ollama", 36, GREEN), T("parallel calls: supported", 28, INK)).arrange(DOWN, buff=0.3).shift(DOWN * 1.6)
        self.go(s, 1, FadeIn(ol), rt=0.5)
        self.close(s)

        # 10 · The moral
        s = "moral"; self.title(10, "The moral")
        it = rows([("Parallel calls: on by default.", INK), ("All results in one message, errors included.", GREEN), ("Writes: one at a time.", GOLD)], 34, 0.45).shift(UP * 0.6)
        self.go(s, 0, LaggedStart(*[FadeIn(x, shift=RIGHT * 0.2) for x in it], lag_ratio=0.8), rt=3.0)
        n = T("Next: what the model may choose, and strict mode", 28, GOLD).to_edge(DOWN, buff=0.6)
        self.go(s, 1, FadeIn(n), rt=0.5)
        self.close(s)
