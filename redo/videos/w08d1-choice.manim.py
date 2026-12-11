"""3Blue1Brown-style twin of "tool_choice and strict mode on the newest models" (w08d1-choice), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
Forced tool_choice (any, tool) returns a 400 on Opus 5.5, Sonnet 5.5, and every Fable and Mythos model since 5.1 (define tools page).
render: TIMELINE=.../w08d1-choice.timeline.json manim -r 2560,1440 --fps 30 w08d1-choice.manim.py ChoiceStrict"""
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


def code(lines, size=24, color=INK, w=None):  # a code card: <tt> lines in a dark box
    body = VGroup(*[T(f"<tt>{l}</tt>" if l else "<tt> </tt>", size, color) for l in lines]).arrange(DOWN, buff=0.14, aligned_edge=LEFT)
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


class ChoiceStrict(Scene):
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
        # 1 · The setting behind the choice
        s = "pickup"; self.title(1, "The setting behind the choice")
        two = VGroup(node("call 1", BLUE, w=2.0, h=0.7, size=26), node("call 2", BLUE, w=2.0, h=0.7, size=26)).arrange(RIGHT, buff=0.5).shift(UP * 1.6)
        m = node("model", VIOLET, w=2.4).next_to(two, LEFT, buff=1.0)
        self.go(s, 0, FadeIn(m), FadeIn(two, shift=RIGHT * 0.2), rt=0.8)
        tc = T("<tt>tool_choice</tt>", 48, GOLD).shift(DOWN * 0.4)
        self.mid(s, 0, 0.6, Write(tc), rt=0.8)
        four = T("four options on Claude", 32, INK).next_to(tc, DOWN, buff=0.5)
        self.go(s, 1, FadeIn(four), rt=0.5)
        self.close(s)

        # 2 · Four options
        s = "four"; self.title(2, "Four options")
        opts = [("auto", "the model decides (the default)", GREEN), ("any", "the model must call some tool", GOLD),
                ("tool", "the model must call the tool you name", GOLD), ("none", "the model may not call tools", DIM)]
        rws = VGroup(*[VGroup(node(f"<tt>{a}</tt>", c, w=1.8, h=0.75, size=28), T(b, 30, INK)).arrange(RIGHT, buff=0.5) for a, b, c in opts])
        rws.arrange(DOWN, buff=0.4, aligned_edge=LEFT).shift(DOWN * 0.2)
        self.go(s, 0, FadeIn(rws[0], shift=RIGHT * 0.2), rt=0.6)
        self.mid(s, 0, 0.7, FadeIn(rws[1], shift=RIGHT * 0.2), rt=0.6)
        self.go(s, 1, FadeIn(rws[2], shift=RIGHT * 0.2), rt=0.6)
        self.mid(s, 1, 0.6, FadeIn(rws[3], shift=RIGHT * 0.2), rt=0.6)
        self.close(s)

        # 3 · A tutorial that breaks
        s = "trap"; self.title(3, "A tutorial that breaks")
        c = code(['tool_choice = {"type": "any"}'], 30).shift(UP * 1.6)
        self.go(s, 0, FadeIn(c), rt=0.7)
        ok = T("months of good runs", 30, GREEN).shift(LEFT * 3 + DOWN * 0.4)
        chk = VGroup(*[Text("✓", color=GREEN, font_size=34) for _ in range(5)]).arrange(RIGHT, buff=0.25).next_to(ok, DOWN, buff=0.3)
        self.mid(s, 0, 0.7, FadeIn(ok), LaggedStart(*[FadeIn(x) for x in chk], lag_ratio=0.2), rt=1.0)
        nw = node("Sonnet 5.5", BLUE, w=2.6).shift(RIGHT * 2.8 + DOWN * 0.6)
        err = T("400", 72, RED).next_to(nw, DOWN, buff=0.35)
        self.go(s, 1, FadeIn(nw), rt=0.6)
        self.mid(s, 1, 0.6, FadeIn(err, scale=1.4), rt=0.6)
        self.close(s)

        # 4 · The newest models refuse
        s = "why"; self.title(4, "The newest models refuse")
        h = T("define tools page: <tt>any</tt> and <tt>tool</tt> return a 400 on", 32, INK).shift(UP * 2.0)
        self.go(s, 0, Write(h), rt=1.0)
        ms = VGroup(*[node(x, RED, w=3.0, h=0.75, size=26) for x in ["Opus 5.5", "Sonnet 5.5", "Fable 5.1, 5.2", "Mythos 5.1, 5.2"]])
        ms.arrange_in_grid(rows=2, cols=2, buff=(0.6, 0.4)).shift(DOWN * 0.4)
        self.go(s, 1, LaggedStart(*[FadeIn(x) for x in ms], lag_ratio=0.3), rt=1.4)
        self.close(s)

        # 5 · An old flag, a new API
        s = "flag"; self.title(5, "An old flag, a new API")
        cli = VGroup(*[node("old client", DIM, w=2.4, h=0.65, size=24) for _ in range(3)]).arrange(DOWN, buff=0.25).shift(LEFT * 4.2 + UP * 0.6)
        api = node("payment API, new version", BLUE, w=4.2).shift(RIGHT * 2.4 + UP * 0.6)
        ar = VGroup(*[Arrow(c.get_right(), api.get_left() + UP * (0.25 * (1 - i)), buff=0.1, stroke_width=3, color=DIM, max_tip_length_to_length_ratio=0.12) for i, c in enumerate(cli)])
        fl = T("each one sends the old flag", 26, GOLD).next_to(cli, UP, buff=0.35)
        self.go(s, 0, FadeIn(cli), FadeIn(api), Create(ar), rt=0.9)
        rej = T("400", 54, RED).next_to(api, DOWN, buff=0.3)
        self.mid(s, 0, 0.6, FadeIn(fl), FadeIn(rej), rt=0.6)
        mp = rows([("the flag = the forced call", VIOLET), ("the new version = the newest models", VIOLET), ("the old clients = code from older tutorials", VIOLET)], 28, 0.2).shift(DOWN * 2.1)
        self.go(s, 1, LaggedStart(*[FadeIn(x) for x in mp], lag_ratio=0.6), rt=2.0)
        self.close(s)

        # 6 · Older models: a price
        s = "older"; self.title(6, "Older models: a price")
        old = VGroup(node("Haiku 5.5", GREEN, w=2.6), node("Opus 5", GREEN, w=2.6)).arrange(DOWN, buff=0.4).shift(LEFT * 3.5 + UP * 0.4)
        acc = T("accept a forced call", 30, GREEN).next_to(old, DOWN, buff=0.4)
        self.go(s, 0, FadeIn(old), FadeIn(acc), rt=0.7)
        th = node("thinking", VIOLET, w=2.6).shift(RIGHT * 2.8 + UP * 0.8)
        an = node("answer", INK, w=2.6).next_to(th, DOWN, buff=0.9)
        a1 = Arrow(th.get_bottom(), an.get_top(), buff=0.08, color=DIM, stroke_width=3)
        self.mid(s, 0, 0.45, FadeIn(th), FadeIn(an), GrowArrow(a1), rt=0.7)
        x = strike(th[1])
        sk = T("the model skips its thinking", 30, RED).next_to(an, DOWN, buff=0.45)
        self.mid(s, 0, 0.62, Create(x), th.animate.set_opacity(0.4), FadeIn(sk), rt=0.7)
        self.close(s)

        # 7 · Use auto, steer in words
        s = "auto"; self.title(7, "Use auto, steer in words")
        c = code(['tool_choice = {"type": "auto"}'], 30).shift(UP * 1.9)
        self.go(s, 0, FadeIn(c), rt=0.6)
        pr = T("prompt: “Always call a tool first before responding.”", 30, GREEN).next_to(c, DOWN, buff=0.5)
        self.mid(s, 0, 0.5, Write(pr), rt=1.0)
        r1 = node("reply with a tool call", BLUE, w=4.2, h=0.8, size=26)
        r2 = node("reply with no tool call", GOLD, w=4.2, h=0.8, size=26)
        VGroup(r1, r2).arrange(RIGHT, buff=0.8).shift(DOWN * 1.0)
        self.go(s, 1, FadeIn(r1), FadeIn(r2), rt=0.6)
        hd = T("your code handles both", 32, INK).next_to(VGroup(r1, r2), DOWN, buff=0.45)
        self.mid(s, 1, 0.55, FadeIn(hd), r2[0].animate.set_stroke(GREEN), rt=0.6)
        self.close(s)

        # 8 · Strict mode
        s = "strict"; self.title(8, "Strict mode")
        c = code(['"strict": true'], 32).shift(UP * 2.0 + LEFT * 3.4)
        g = T("grammar constrained sampling", 30, VIOLET).next_to(c, RIGHT, buff=0.7)
        self.go(s, 0, FadeIn(c), rt=0.6)
        self.mid(s, 0, 0.55, Write(g), rt=0.8)
        pre = T('<tt>{"amount": </tt>', 34, INK).shift(LEFT * 3.0 + DOWN * 0.3)
        cands = VGroup(T("<tt>2</tt>", 34, GREEN), T('<tt>"two"</tt>', 34, RED), T("<tt>2.50</tt>", 34, GREEN)).arrange(DOWN, buff=0.4).next_to(pre, RIGHT, buff=1.0)
        ln = VGroup(*[Line(pre.get_right(), c_.get_left(), buff=0.15, color=DIM, stroke_width=2) for c_ in cands])
        self.go(s, 1, FadeIn(pre), FadeIn(cands), Create(ln), rt=0.8)
        self.mid(s, 1, 0.4, ln[1].animate.set_opacity(0.2), Create(strike(cands[1])), rt=0.6)
        tag = T("every token that breaks the schema: removed", 28, GOLD).to_edge(DOWN, buff=0.7)
        self.mid(s, 1, 0.6, FadeIn(tag), rt=0.5)
        self.close(s)

        # 9 · Shape is not truth
        s = "boxes"; self.title(9, "Shape is not truth")
        boxes = VGroup(*[Square(0.7, stroke_color=INK, stroke_width=2) for _ in range(5)]).arrange(RIGHT, buff=0.08).shift(UP * 1.4)
        lab = T("amount", 28, DIM).next_to(boxes, LEFT, buff=0.4)
        dg = VGroup(*[T(d, 34, GREEN).move_to(b) for d, b in zip("00200", boxes)])
        self.go(s, 0, FadeIn(boxes), FadeIn(lab), LaggedStart(*[FadeIn(d) for d in dg], lag_ratio=0.15), rt=1.0)
        word = T("two", 34, RED).next_to(boxes, RIGHT, buff=0.6)
        self.mid(s, 0, 0.6, FadeIn(word), Create(strike(word)), rt=0.6)
        bid = node("bill ID: B-1002 (valid shape)", GREEN, w=5.2, h=0.8, size=26).shift(DOWN * 0.6)
        wr = T("but the wrong bill", 32, RED).next_to(bid, DOWN, buff=0.4)
        self.go(s, 1, FadeIn(bid), rt=0.6)
        self.mid(s, 1, 0.65, FadeIn(wr), rt=0.5)
        self.close(s)

        # 10 · The moral
        s = "moral"; self.title(10, "The moral")
        a = VGroup(T("strict mode", 34, GREEN), T("fixes the shape", 30, INK)).arrange(DOWN, buff=0.2)
        b = VGroup(T("your code", 34, GOLD), T("checks the meaning", 30, INK)).arrange(DOWN, buff=0.2)
        VGroup(a, b).arrange(RIGHT, buff=2.4).shift(UP * 1.3)
        self.go(s, 0, FadeIn(a), FadeIn(b), rt=0.7)
        m = T("auto + steer with the prompt + strict", 38, VIOLET).shift(DOWN * 0.6)
        self.mid(s, 0, 0.6, Write(m), rt=0.9)
        n = T("Next: the same round trip on OpenAI and a local model", 28, GOLD).to_edge(DOWN, buff=0.6)
        self.go(s, 1, FadeIn(n), rt=0.5)
        self.close(s)
