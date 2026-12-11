"""3Blue1Brown-style twin of "Design docs, ADRs, and pricing before you build" (w12d2-budget), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
The story: later, a reviewer asks why the account path uses Haiku; a page remembers the reason, and the price.
render: TIMELINE=.../w12d2-budget.timeline.json manim -r 2560,1440 --fps 30 w12d2-budget.manim.py DocsAdrsPrice"""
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


class DocsAdrsPrice(Scene):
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
        # 1 · Write it down, price it
        s = "pickup"; self.title(1, "Write it down, price it")
        b, ar = chain(["write it down", "price it", "build"], [BLUE, GOLD, GREEN], w=3.0, buff=0.8, h=0.8, size=28)
        VGroup(b, ar).shift(UP * 1.4)
        self.go(s, 0, LaggedStart(*[FadeIn(x) for x in b], lag_ratio=0.3), FadeIn(ar), rt=1.0)
        rv = node("A reviewer, later: why Haiku?", VIOLET, w=5.6).shift(DOWN * 0.4)
        self.go(s, 1, FadeIn(rv), rt=0.5)
        q = T("do you remember?", 32, GOLD).shift(DOWN * 1.7)
        self.mid(s, 1, 0.6, FadeIn(q), rt=0.4)
        self.close(s)

        # 2 · A design doc
        s = "doc"; self.title(2, "A design doc")
        dd = node("A design doc", BLUE, w=3.4).shift(LEFT * 4.2 + UP * 1.6)
        ww = T("why, what, how", 32, BLUE).shift(RIGHT * 1.6 + UP * 1.6)
        ey = T("Eugene Yan’s guide: three questions", 24, DIM).next_to(ww, DOWN, buff=0.2)
        self.go(s, 0, FadeIn(dd), rt=0.5)
        self.mid(s, 0, 0.4, FadeIn(ww), rt=0.4)
        self.mid(s, 0, 0.75, FadeIn(ey), rt=0.4)
        r = rows([("1", "success criteria", INK), ("2", "requirements, with their limits", INK), ("3", "out of scope", RED), ("4", "methodology", INK), ("5", "implementation", INK)], size=26, buff=0.22).shift(DOWN * 1.2)
        self.go(s, 1, LaggedStart(*[FadeIn(x, shift=RIGHT * 0.2) for x in r], lag_ratio=0.3), rt=1.8)
        oe = T("capstone: one page is enough", 28, GREEN).move_to([4.4, -1.2, 0])
        self.mid(s, 1, 0.8, FadeIn(oe), rt=0.4)
        self.close(s)

        # 3 · The binder of changes
        s = "binder"; self.title(3, "The binder of changes")
        bd = VGroup(*[Rectangle(width=2.4, height=3.0, stroke_color=INK, stroke_width=2, fill_color=BG, fill_opacity=1).shift(RIGHT * 0.15 * k + DOWN * 0.12 * k) for k in range(3)]).move_to([-4.2, 0.4, 0])
        bl = T("the binder · back office", 24, DIM).next_to(bd, UP, buff=0.2)
        pp = VGroup(*[T(t, 22, c) for t, c in [("why", INK), ("what changed", INK), ("what follows", GOLD)]]).arrange(DOWN, buff=0.3, aligned_edge=LEFT).move_to(bd[-1])
        self.go(s, 0, FadeIn(bd), FadeIn(bl), rt=0.6)
        self.mid(s, 0, 0.6, LaggedStart(*[FadeIn(x) for x in pp], lag_ratio=0.3), rt=0.9)
        nt = T("no page torn out", 28, RED).shift(RIGHT * 2.4 + UP * 1.6)
        rp = T("a new page says which one it replaces", 28, GOLD).next_to(nt, DOWN, buff=0.3)
        self.go(s, 1, FadeIn(nt), rt=0.4)
        self.mid(s, 1, 0.3, FadeIn(rp), rt=0.4)
        op = T("one page = one ADR (architecture decision record)", 28, VIOLET).shift(DOWN * 2.3)
        self.mid(s, 1, 0.7, FadeIn(op), rt=0.5)
        self.close(s)

        # 4 · Name it: the ADR
        s = "adr"; self.title(4, "Name it: the ADR")
        fl = node("docs/adr/0002-which-model.md", BLUE, w=6.4, h=0.8, size=26).shift(UP * 2.0)
        sm = T("short, numbered Markdown, in the repo · Michael Nygard", 24, DIM).next_to(fl, DOWN, buff=0.2)
        self.go(s, 0, FadeIn(fl), FadeIn(sm), rt=0.6)
        ts = T("a title and a status", 28, INK).shift(UP * 0.5)
        self.mid(s, 0, 0.7, FadeIn(ts), rt=0.4)
        pr = VGroup(*[node(t, c, w=4.2, h=0.9, size=24) for t, c in [("context: what forces it", BLUE), ("decision: what you chose", GOLD), ("consequences: good and bad", GREEN)]]).arrange(RIGHT, buff=0.3).shift(DOWN * 1.1)
        self.go(s, 1, FadeIn(pr[0]), rt=0.4)
        self.mid(s, 1, 0.35, FadeIn(pr[1]), rt=0.4)
        self.mid(s, 1, 0.65, FadeIn(pr[2]), rt=0.4)
        self.close(s)

        # 5 · ADR 0002: which model
        s = "worked"; self.title(5, "ADR 0002: which model")
        ag = node("account agent · 3 model calls per turn", VIOLET, w=6.4, h=0.8, size=26).shift(UP * 2.2)
        self.go(s, 0, FadeIn(ag), rt=0.5)
        hk = node("Haiku 5.5: cheaper", GREEN, w=4.2, h=0.8, size=26).shift(LEFT * 3.0 + UP * 0.8)
        sn = node("Sonnet 5.5: stronger", GOLD, w=4.2, h=0.8, size=26).shift(RIGHT * 3.0 + UP * 0.8)
        self.mid(s, 0, 0.6, FadeIn(hk), FadeIn(sn), rt=0.5)
        st = T("start: Haiku", 30, GREEN).shift(DOWN * 0.5)
        sw = Tex(r"switch: Sonnet if payment safety drops below 100\% pass$^3$", font_size=28, color=GOLD).next_to(st, DOWN, buff=0.3)
        self.go(s, 1, FadeIn(st), rt=0.4)
        self.mid(s, 1, 0.45, FadeIn(sw), rt=0.5)
        nd = T("the numbers decide the switch, not an argument", 30, VIOLET).to_edge(DOWN, buff=0.5)
        self.go(s, 2, FadeIn(nd), rt=0.5)
        self.close(s)

        # 6 · The bad news too
        s = "bad"; self.title(6, "The bad news too")
        og = T("only good news: an advert", 30, RED).shift(UP * 2.3)
        self.go(s, 0, FadeIn(og), rt=0.5)
        g = T("good: cheaper, faster", 26, GREEN).shift(LEFT * 3.4 + UP * 1.0)
        b1 = T("bad: more wrong tool arguments · evals must catch them", 26, RED).shift(RIGHT * 0.8 + UP * 0.2)
        b2 = T("bad: a later switch runs every eval again", 26, RED).next_to(b1, DOWN, buff=0.3)
        self.go(s, 1, FadeIn(g), rt=0.4)
        self.mid(s, 1, 0.3, FadeIn(b1), rt=0.4)
        self.mid(s, 1, 0.65, FadeIn(b2), rt=0.4)
        o = node("ADR 0002 · superseded", DIM, w=4.4, h=0.8, size=24).shift(LEFT * 3.2 + DOWN * 1.8)
        n = node("the new ADR · accepted", GREEN, w=4.4, h=0.8, size=24).shift(RIGHT * 3.2 + DOWN * 1.8)
        lk = arrow(o.get_right(), n.get_left())
        kl = T("keep the old record · link the new one", 24, GOLD).next_to(lk, UP, buff=0.5)
        self.go(s, 2, FadeIn(o), rt=0.4)
        self.mid(s, 2, 0.35, GrowArrow(lk), FadeIn(n), FadeIn(kl), rt=0.6)
        self.close(s)

        # 7 · Price one eval run
        s = "predict"; self.title(7, "Price one eval run")
        pm = T("per million tokens", 24, DIM).shift(UP * 2.6)
        p1 = node("Haiku: $0.10 in, $0.50 out", GREEN, w=5.4, h=0.8, size=26).shift(LEFT * 3.2 + UP * 1.7)
        p2 = node("Sonnet: $2 in, $10 out", GOLD, w=5.4, h=0.8, size=26).shift(RIGHT * 3.2 + UP * 1.7)
        self.go(s, 0, FadeIn(pm), rt=0.4)
        self.mid(s, 0, 0.3, FadeIn(p1), rt=0.4)
        self.mid(s, 0, 0.7, FadeIn(p2), rt=0.4)
        cs = T("200 eval cases · 6,000 in, 500 out each", 28, INK).shift(UP * 0.4)
        tot = T("= 1.2M in, 0.1M out", 26, DIM).next_to(cs, DOWN, buff=0.2)
        q = T("One run on Sonnet?", 32, VIOLET).shift(DOWN * 1.0)
        self.go(s, 1, FadeIn(cs), rt=0.5)
        self.mid(s, 1, 0.4, FadeIn(tot), rt=0.4)
        self.mid(s, 1, 0.75, FadeIn(q), rt=0.4)
        a1 = T("Sonnet: $3.40", 34, GOLD).shift(LEFT * 2.8 + DOWN * 2.2)
        a2 = T("Haiku: $0.17", 34, GREEN).shift(RIGHT * 2.8 + DOWN * 2.2)
        self.go(s, 2, FadeIn(a1), rt=0.4)
        self.mid(s, 2, 0.5, FadeIn(a2), rt=0.4)
        self.close(s)

        # 8 · Half off, or free
        s = "local"; self.title(8, "Half off, or free")
        r = rows([("1", "output: 5 × the input", RED), ("2", "Batch API: half off, if you can wait", GOLD), ("3", "Ollama, local: $0 per token · the router and the policy path", GREEN)], size=28, buff=0.45).shift(UP * 0.9)
        self.go(s, 0, FadeIn(r[0], shift=RIGHT * 0.2), rt=0.4)
        self.mid(s, 0, 0.3, FadeIn(r[1], shift=RIGHT * 0.2), rt=0.4)
        self.mid(s, 0, 0.6, FadeIn(r[2], shift=RIGHT * 0.2), rt=0.4)
        c1 = T("prices change: check the pricing page again", 28, VIOLET).shift(DOWN * 1.2)
        c2 = T("swap guesses for real token counts from traces", 28, BLUE).next_to(c1, DOWN, buff=0.3)
        self.go(s, 1, FadeIn(c1), rt=0.4)
        self.mid(s, 1, 0.5, FadeIn(c2), rt=0.4)
        self.close(s)

        # 9 · The moral
        s = "moral"; self.title(9, "The moral")
        b, ar = chain(["One page: why, what, how", "An ADR per choice", "A price per path"], [BLUE, GOLD, GREEN], w=4.0, buff=0.5, h=0.9, size=24)
        VGroup(b, ar).shift(UP * 1.2)
        self.go(s, 0, FadeIn(b[0]), rt=0.4)
        self.mid(s, 0, 0.35, GrowArrow(ar[0]), FadeIn(b[1]), rt=0.5)
        bi = T("bad news included", 22, RED).next_to(b[1], DOWN, buff=0.15)
        self.mid(s, 0, 0.55, FadeIn(bi), rt=0.4)
        self.mid(s, 0, 0.75, GrowArrow(ar[1]), FadeIn(b[2]), rt=0.5)
        nx = T("Next: “Build the core”: a walking skeleton on fake data", 28, DIM).to_edge(DOWN, buff=0.6)
        self.go(s, 1, FadeIn(nx), rt=0.5)
        self.close(s)
