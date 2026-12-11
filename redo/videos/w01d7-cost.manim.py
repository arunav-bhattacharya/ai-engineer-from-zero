"""3Blue1Brown-style twin of "Cost and latency, counted in tokens" (w01d7-cost), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
The story: one call costs under a cent; why does finance call about the bill?
render: TIMELINE=.../w01d7-cost.timeline.json manim -r 2560,1440 --fps 30 w01d7-cost.manim.py CostLatency"""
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


def tag(label, color, size=18):
    t = T(label, size, color)
    box = RoundedRectangle(corner_radius=0.1, width=t.width + 0.24, height=t.height + 0.16, stroke_color=color, stroke_width=2, fill_color=BG, fill_opacity=1)
    return VGroup(box, t.move_to(box))


def arrow(a, b, color=DIM, buff=0.08):
    return Arrow(a, b, buff=buff, stroke_width=3, color=color, max_tip_length_to_length_ratio=0.15)


def chain(labels, colors, w=2.6, buff=0.8, h=0.9, size=28):
    boxes = VGroup(*[node(t, c, w=w, h=h, size=size) for t, c in zip(labels, colors)]).arrange(RIGHT, buff=buff)
    arrows = VGroup(*[Arrow(boxes[i].get_right(), boxes[i + 1].get_left(), buff=0.06, stroke_width=3, color=DIM,
                            max_tip_length_to_length_ratio=0.3) for i in range(len(boxes) - 1)])
    return boxes, arrows


def rows(items, size=30, buff=0.4):
    """Numbered rows: [(n, text, color)], left aligned."""
    return VGroup(*[VGroup(T(f"<b>{n}</b>", size + 4, GOLD), T(t, size, c)).arrange(RIGHT, buff=0.4) for n, t, c in items]).arrange(DOWN, buff=buff, aligned_edge=LEFT)


class CostLatency(Scene):
    def until(self, t):
        dt = t - self.renderer.time
        if dt > 1e-3:
            self.wait(dt)

    def line(self, sid, k):
        return SC[sid]["lines"][k]["start"]

    def go(self, sid, k, *anims, rt=0.8):
        t, lim = self.line(sid, k), SC[sid]["end"] - 1.65  # every line fully drawn by the scene end minus 1.6 s
        if anims:
            rt = min(rt, max(0.4, lim - t)); t = min(t, lim - rt)
        self.until(t)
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
        a = node("PayRiver support assistant: live", GREEN, w=5.6).shift(UP * 2.2)
        self.go(s, 0, FadeIn(a), rt=0.5)
        c = T("One call costs less than a cent", 32, BLUE).shift(UP * 0.8)
        self.go(s, 1, FadeIn(c), rt=0.5)
        q = T("So why does finance call?", 38, VIOLET).shift(DOWN * 0.8)
        self.go(s, 2, Write(q), rt=0.6)
        self.close(s)

        # 2 · A bill per token
        s = "bill"; self.title(2, "A bill per token")
        h = T("A bill per request: tokens times price", 30, DIM).shift(UP * 2.6)
        self.go(s, 0, FadeIn(h), rt=0.4)
        pl = T("Claude Sonnet 5.5, example prices", 26, DIM).shift(UP * 1.75)
        pin = node("in: $2 per million tokens", BLUE, w=4.6, h=0.7, size=26).shift(LEFT * 2.8 + UP * 1.0)
        pout = node("out: $10 per million tokens", GOLD, w=4.6, h=0.7, size=26).shift(RIGHT * 2.8 + UP * 1.0)
        self.go(s, 1, FadeIn(pl), rt=0.4)
        self.mid(s, 1, 0.45, FadeIn(pin), rt=0.4)
        self.mid(s, 1, 0.75, FadeIn(pout), rt=0.4)
        cl = T("one call: 2,000 tokens in + 300 out = 0.7 cents", 30, INK).shift(DOWN * 0.2)
        self.go(s, 2, FadeIn(cl), rt=0.5)
        mx = T("$0.007 × 100,000 = $700 a day", 36, RED).shift(DOWN * 1.2)
        self.go(s, 3, Write(mx), rt=0.8)
        wi = T("the wish: a bill you can predict, and cut", 30, GREEN).to_edge(DOWN, buff=0.4)
        self.go(s, 4, Write(wi), rt=0.7)
        self.close(s)

        # 3 · Make a guess
        s = "guess"; self.title(3, "Make a guess")
        tin = Rectangle(width=8.0, height=0.6, stroke_width=0, fill_color=BLUE, fill_opacity=0.75).move_to([-6.0, 1.6, 0], aligned_edge=LEFT)
        tout = Rectangle(width=1.2, height=0.6, stroke_width=0, fill_color=GOLD, fill_opacity=0.85).move_to([-6.0, 0.7, 0], aligned_edge=LEFT)
        lin = T("2,000 tokens in", 26, BLUE).next_to(tin, RIGHT, buff=0.25)
        lout = T("300 tokens out", 26, GOLD).next_to(tout, RIGHT, buff=0.25)
        self.go(s, 0, FadeIn(tin), FadeIn(lin), FadeIn(tout), FadeIn(lout), rt=0.6)
        q = T("Which part costs more?", 32, VIOLET).shift(DOWN * 0.4)
        self.go(s, 1, FadeIn(q), rt=0.4)
        cin = Rectangle(width=4.0, height=0.6, stroke_width=0, fill_color=BLUE, fill_opacity=0.75).move_to([-6.0, -1.0, 0], aligned_edge=LEFT)
        cout = Rectangle(width=3.0, height=0.6, stroke_width=0, fill_color=GOLD, fill_opacity=0.85).next_to(cin, RIGHT, buff=0.06)
        l1 = T("0.4 cents", 24, INK).move_to(cin)
        l2 = T("0.3 cents", 24, BG).move_to(cout)
        ae = T("almost even", 28, GOLD).next_to(cout, RIGHT, buff=0.35)
        self.go(s, 2, FadeOut(q), FadeIn(cin), FadeIn(cout), FadeIn(l1), FadeIn(l2), rt=0.6)
        self.mid(s, 2, 0.7, FadeIn(ae), rt=0.4)
        wl = T("Well. A token is not just a token.", 30, VIOLET).shift(DOWN * 2.0)
        self.go(s, 3, FadeIn(wl), rt=0.4)
        x5 = T("output token ≈ 5 × input token: a long reply hurts more than a long prompt", 26, RED).to_edge(DOWN, buff=0.4)
        self.go(s, 4, FadeIn(x5), rt=0.5)
        self.close(s)

        # 4 · A print shop
        s = "shop"; self.title(4, "A print shop")
        ps = node("Print shop", VIOLET, w=2.8).shift(UP * 1.7)
        cp = T("charges by the page", 22, VIOLET).next_to(ps, DOWN, buff=0.12)
        self.go(s, 0, FadeIn(ps), FadeIn(cp), rt=0.5)
        pi = VGroup(*[Rectangle(width=0.5, height=0.65, stroke_color=BLUE, stroke_width=2, fill_color=BG, fill_opacity=1).shift(RIGHT * 0.1 * k + DOWN * 0.08 * k) for k in range(4)]).move_to([-4.4, 1.7, 0])
        po = VGroup(*[Rectangle(width=0.5, height=0.65, stroke_color=GOLD, stroke_width=2, fill_color=GOLD, fill_opacity=0.3).shift(RIGHT * 0.1 * k + DOWN * 0.08 * k) for k in range(2)]).move_to([4.4, 1.7, 0])
        a1, a2 = arrow(pi.get_right(), ps.get_left()), arrow(ps.get_right(), po.get_left())
        x5 = T("printing: 5 × the price", 22, GOLD).next_to(po, DOWN, buff=0.15)
        self.go(s, 1, FadeIn(pi), GrowArrow(a1), rt=0.5)
        self.mid(s, 1, 0.5, GrowArrow(a2), FadeIn(po), FadeIn(x5), rt=0.5)
        mh = T("map it, part by part", 24, DIM).shift(DOWN * 0.0)
        self.go(s, 2, FadeIn(mh), rt=0.4)
        m1 = T("pages you hand over = input tokens", 26, BLUE).shift(LEFT * 3.2 + DOWN * 0.6)
        m2 = T("printed pages = output tokens", 26, GOLD).shift(RIGHT * 3.4 + DOWN * 0.6)
        self.go(s, 3, FadeIn(m1), rt=0.4)
        self.go(s, 4, FadeIn(m2), rt=0.4)
        bk = T("the break: a model forgets · the whole history again, paid again", 26, RED).shift(DOWN * 1.6)
        self.go(s, 5, FadeIn(bk), rt=0.5)
        pc = T("prompt caching: the same start costs less", 28, GREEN).to_edge(DOWN, buff=0.5)
        self.go(s, 6, FadeIn(pc), rt=0.5)
        self.close(s)

        # 5 · The second bill
        s = "wait"; self.title(5, "The second bill")
        h = T("The second bill, in seconds", 32, INK).shift(UP * 2.6)
        self.go(s, 0, FadeIn(h), rt=0.4)
        x0, sc = -5.6, 1.5  # 1 s = 1.5 units
        rd = Rectangle(width=0.5 * sc, height=0.5, stroke_width=0, fill_color=BLUE, fill_opacity=0.8).move_to([x0, 1.3, 0], aligned_edge=LEFT)
        wr = VGroup(*[Rectangle(width=0.5 * sc - 0.04, height=0.5, stroke_width=0, fill_color=GOLD, fill_opacity=0.85) for _ in range(12)]).arrange(RIGHT, buff=0.04).next_to(rd, RIGHT, buff=0.04)
        s1 = T("1 · read the whole prompt", 22, BLUE).next_to(rd, UP, buff=0.15).align_to(rd, LEFT)
        s2 = T("2 · write one token per pass", 22, GOLD).next_to(wr, UP, buff=0.15)
        self.go(s, 1, FadeIn(rd), FadeIn(s1), rt=0.4)
        self.mid(s, 1, 0.5, LaggedStart(*[FadeIn(w) for w in wr], lag_ratio=0.1), FadeIn(s2), rt=1.2)
        f1 = T("first token: 0.5 s", 24, BLUE).move_to([x0 + 1.4, 0.4, 0])
        f2 = T("300 tokens at 50 a second: 6 s", 24, GOLD).move_to([x0 + 6.0, 0.4, 0])
        self.go(s, 2, FadeIn(f1), rt=0.4)
        self.mid(s, 2, 0.6, FadeIn(f2), rt=0.4)
        tt = T("about 6.5 s", 30, RED).move_to([x0 + 11.0, 1.3, 0])
        self.go(s, 3, FadeIn(tt), rt=0.4)
        q = T("Cut the reply in half. How long now?", 30, VIOLET).shift(DOWN * 0.3)
        self.go(s, 4, FadeIn(q), rt=0.5)
        hv = VGroup(rd.copy(), *[w.copy() for w in wr[:6]]).shift(DOWN * 2.7)
        ht = T("about 3.5 s", 30, GREEN).next_to(hv, RIGHT, buff=0.4)
        nt = T("example numbers · the output length drives the wait", 24, DIM).to_edge(DOWN, buff=0.35)
        self.go(s, 5, FadeIn(hv), FadeIn(ht), rt=0.5)
        self.mid(s, 5, 0.5, FadeIn(nt), rt=0.4)
        self.close(s)

        # 6 · Two customers
        s = "stream"; self.title(6, "Two customers")
        h = T("Two customers, the same question", 30, INK).shift(UP * 2.6)
        self.go(s, 0, FadeIn(h), rt=0.4)
        c1 = node("Customer 1", BLUE, w=2.6, h=0.7, size=26).move_to([-5.0, 1.3, 0])
        c2 = node("Customer 2", GREEN, w=2.6, h=0.7, size=26).move_to([-5.0, -0.2, 0])
        b1 = Rectangle(width=7.6, height=0.5, stroke_color=DIM, stroke_width=1.5, fill_opacity=0).move_to([0.2, 1.3, 0], aligned_edge=LEFT).shift(LEFT * 3.6)
        n1 = T("nothing yet ...", 24, DIM).move_to(b1)
        self.go(s, 1, FadeIn(c1), Create(b1), FadeIn(n1), rt=0.5)
        f1 = Rectangle(width=7.6, height=0.5, stroke_width=0, fill_color=BLUE, fill_opacity=0.7).move_to(b1)
        self.mid(s, 1, 0.7, FadeOut(n1), FadeIn(f1), rt=0.3)
        ws = VGroup(*[Rectangle(width=0.58, height=0.5, stroke_width=0, fill_color=GREEN, fill_opacity=0.7) for _ in range(12)]).arrange(RIGHT, buff=0.04).move_to([0.2, -0.2, 0], aligned_edge=LEFT).shift(LEFT * 3.6)
        self.go(s, 2, FadeIn(c2), LaggedStart(*[FadeIn(w) for w in ws], lag_ratio=0.35), rt=2.4)
        bd = T("both done at 6.5 s · only one felt slow", 28, GOLD).shift(DOWN * 1.2)
        self.go(s, 3, FadeIn(bd), rt=0.5)
        nm = T("time to first token (TTFT) · streaming: each token as it is written", 26, VIOLET).shift(DOWN * 2.1)
        self.go(s, 4, FadeIn(nm), rt=0.5)
        be = T("TTFT ≈ time to first byte · streaming ≈ a chunked response", 24, BLUE).to_edge(DOWN, buff=0.35)
        self.go(s, 5, FadeIn(be), rt=0.5)
        self.close(s)

        # 7 · Cut both bills
        s = "limits"; self.title(7, "Cut both bills")
        h = T("How do you cut both bills?", 32, INK).shift(UP * 2.5)
        self.go(s, 0, FadeIn(h), rt=0.5)
        r = rows([("1", "a smaller model: about 20 times less, and faster", GREEN), ("2", "fewer output tokens · fewer calls", GREEN),
                  ("3", "stable parts first: a changed start breaks the cache", GOLD), ("4", "streaming: the same finish, a shorter feel", RED)], size=26, buff=0.45).shift(DOWN * 0.2)
        for k in range(4):
            self.go(s, k + 1, FadeIn(r[k], shift=RIGHT * 0.2), rt=0.5)
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        h = T("Why does finance call?", 36, INK).shift(UP * 2.4)
        self.go(s, 0, Write(h), rt=0.6)
        a = T("a small number × 100,000 = a big number", 30, RED).shift(UP * 1.2)
        self.go(s, 1, FadeIn(a), rt=0.5)
        b = T("cost = tokens × price, output costs more", 28, GOLD).shift(UP * 0.2)
        c = T("latency = the first token, then the rest", 28, BLUE).next_to(b, DOWN, buff=0.3)
        self.go(s, 2, FadeIn(b), rt=0.4)
        self.mid(s, 2, 0.6, FadeIn(c), rt=0.4)
        d = T("Count the tokens: predict both bills.", 34, VIOLET).shift(DOWN * 1.5)
        self.go(s, 3, Write(d), rt=0.7)
        nx = T("Next: a hidden line in a document gives orders", 28, DIM).to_edge(DOWN, buff=0.5)
        self.go(s, 4, FadeIn(nx), rt=0.5)
        self.close(s)
