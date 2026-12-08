"""3Blue1Brown-style twin of "Price it first, then pick the model" (w10d5-price), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
render: TIMELINE=.../w10d5-price.timeline.json manim -r 2560,1440 --fps 30 w10d5-price.manim.py PriceFirst"""
import json, os
from manim import *

TL = json.load(open(os.environ["TIMELINE"]))
SC = {s["id"]: s for s in TL["scenes"]}
BG, INK, DIM = "#0f1013", "#ece6da", "#6b6f7a"
BLUE, GREEN, RED, GOLD, VIOLET = "#58c4dd", "#83c167", "#fc6255", "#f0c674", "#b294f0"
config.background_color = BG

# Scripts write plain text with a little markup; tex() turns it into LaTeX, so "$0.003" stays a price, not math.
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


class PriceFirst(Scene):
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

    def travel(self, arrows, color=GOLD, rt=0.9, back=False):  # dots along arrows, all at once
        ends = [(a.get_end(), a.get_start()) if back else (a.get_start(), a.get_end()) for a in arrows]
        dots = [Dot(color=color, radius=0.1).move_to(e[0]) for e in ends]
        self.add(*dots)
        self.play(*[MoveAlongPath(d, Line(*e)) for d, e in zip(dots, ends)], run_time=rt)
        self.remove(*dots)

    def construct(self):
        ch = lambda a, b, c=DIM: Arrow(a.get_right(), b.get_left(), buff=0.12, stroke_width=4, color=c, max_tip_length_to_length_ratio=0.25)
        # 1 · The question
        s = "ask"; self.title(1, "The question")
        cu, bt, md = node("customer", GOLD, w=2.6), node("bill-pay bot", BLUE, w=2.8), node("model", BLUE, w=2.0)
        row = VGroup(cu, bt, md).arrange(RIGHT, buff=1.2).shift(UP * 1.5)
        a1, a2 = ch(cu, bt), ch(bt, md)
        n = T("10,000 questions a day", 32, GOLD).next_to(row, DOWN, buff=0.7)
        mg = T("the manager: what does a month cost?", 30, INK).next_to(n, DOWN, buff=0.35)
        self.go(s, 0, FadeIn(row), GrowArrow(a1), GrowArrow(a2), rt=0.7)
        for _ in range(2):
            self.travel([a1], GOLD, 0.5); self.travel([a2], GOLD, 0.5)
        self.play(FadeIn(n), run_time=0.4)
        self.wait(0.8); self.play(FadeIn(mg), run_time=0.5)
        kn = T("you know this: a price per transaction", 30, GREEN).next_to(mg, DOWN, buff=0.5)
        wq = T("What does one question cost?", 34, GOLD).to_edge(DOWN, buff=0.6)
        self.go(s, 1, FadeIn(kn), rt=0.5)
        self.wait(2.2); self.play(Write(wq), run_time=0.9)
        self.close(s)

        # 2 · Make a guess
        s = "predict"; self.title(2, "Make a guess")
        hd = T("Which change cuts the bill more?", 36, GOLD).to_edge(UP, buff=1.1)
        oa = node("A: trim the system prompt by 10%", INK, w=6.4, h=1.0, size=30)
        ob = node("B: switch to a cheaper model", INK, w=6.4, h=1.0, size=30)
        VGroup(oa, ob).arrange(DOWN, buff=0.5).next_to(hd, DOWN, buff=0.8)
        self.go(s, 0, Write(hd), rt=0.8)
        self.wait(0.6); self.play(FadeIn(oa, shift=RIGHT * 0.2), run_time=0.5)
        self.wait(1.4); self.play(FadeIn(ob, shift=RIGHT * 0.2), run_time=0.5)
        hold = T("Hold that guess. First, price one question.", 30, GREEN).to_edge(DOWN, buff=0.8)
        self.go(s, 1, FadeIn(hold), rt=0.6)
        self.close(s)

        # 3 · The parcel
        s = "parcel"; self.title(3, "The parcel")
        box = VGroup(Square(1.5, stroke_color=GOLD, stroke_width=4, fill_color=GOLD, fill_opacity=0.15),
                     T("parcel", 28, GOLD)).arrange(ORIGIN).move_to(LEFT * 4.3 + UP * 0.9)
        fm = T("price = weight × rate per kilo", 34, INK).next_to(box, DOWN, buff=0.5)
        self.go(s, 0, FadeIn(box), rt=0.6)
        self.wait(0.8); self.play(Write(fm), run_time=1.0)
        maps = VGroup(T("the weight = the token count", 30, VIOLET), T("the rate per kilo = the price per token", 30, VIOLET),
                      T("the courier = the model", 30, VIOLET)).arrange(DOWN, buff=0.35, aligned_edge=LEFT).move_to(RIGHT * 2.3 + UP * 1.2)
        self.go(s, 1, FadeIn(maps[0]), rt=0.4)
        self.wait(1.2); self.play(FadeIn(maps[1]), run_time=0.4)
        self.wait(1.6); self.play(FadeIn(maps[2]), run_time=0.4)
        one = T("a courier: one rate per kilo", 30, GOLD)
        five = T("a model: output costs 5 × the input rate", 30, RED)
        VGroup(one, five).arrange(DOWN, buff=0.3, aligned_edge=LEFT).next_to(maps, DOWN, buff=0.8).align_to(maps, LEFT)
        self.go(s, 2, FadeIn(one), rt=0.5)
        self.wait(2.0); self.play(FadeIn(five), Indicate(maps[1], color=RED), run_time=0.8)
        self.close(s)

        # 4 · Price one question
        s = "price"; self.title(4, "Price one question")
        bt, md = node("bill-pay bot", BLUE, w=2.8), node("Sonnet 5.5", BLUE, w=2.6)
        VGroup(bt, md).arrange(RIGHT, buff=2.6).shift(UP * 2.0)
        go = Arrow(bt.get_right() + UP * 0.15, md.get_left() + UP * 0.15, buff=0.12, stroke_width=4, color=DIM)
        bk = Arrow(md.get_left() + DOWN * 0.15, bt.get_right() + DOWN * 0.15, buff=0.12, stroke_width=4, color=DIM)
        tin = T("in: 1,500 tokens", 28, GOLD).next_to(go, UP, buff=0.2)
        tout = T("out: 200 tokens", 28, GREEN).next_to(bk, DOWN, buff=0.2)
        self.go(s, 0, FadeIn(bt), FadeIn(md), GrowArrow(go), GrowArrow(bk), rt=0.6)
        self.travel([go], GOLD, 0.7); self.play(FadeIn(tin), run_time=0.4)
        self.wait(0.4); self.travel([bk], GREEN, 0.7); self.play(FadeIn(tout), run_time=0.4)
        rows = VGroup(T("in: 1,500 × $2 per million = $0.003", 32, GOLD), T("out: 200 × $10 per million = $0.002", 32, GREEN),
                      T("one question: $0.005, half a cent", 32, INK)).arrange(DOWN, buff=0.3, aligned_edge=LEFT).shift(DOWN * 0.3)
        self.go(s, 1, FadeIn(rows[0]), rt=0.5)
        self.wait(1.6); self.play(FadeIn(rows[1]), run_time=0.5)
        self.wait(1.4); self.play(FadeIn(rows[2]), run_time=0.5)
        rule = T("cost = tokens in × input price + tokens out × output price", 32, VIOLET)
        frame = SurroundingRectangle(rule, color=VIOLET, buff=0.2, corner_radius=0.1)
        rg = VGroup(rule, frame).to_edge(DOWN, buff=1.1)
        tr = T("the tracer records both counts", 26, DIM).next_to(rg, DOWN, buff=0.25)
        self.go(s, 2, Write(rule), Create(frame), rt=1.0)
        self.wait(2.6); self.play(FadeIn(tr), run_time=0.5)
        self.close(s)

        # 5 · A trap in the trace
        s = "trace"; self.title(5, "A trap in the trace")
        bt, md, tl = node("agent", BLUE, w=2.0), node("model", BLUE, w=2.0), node("four tools", GOLD, w=2.4)
        VGroup(bt, md, tl).arrange(RIGHT, buff=1.6).shift(UP * 1.9)
        a1, a2 = ch(bt, md), ch(md, tl)
        one = T("priced: one call per request", 30, GOLD).next_to(VGroup(bt, md, tl), DOWN, buff=0.5)
        hi = T("the real bill: higher", 30, RED).next_to(one, DOWN, buff=0.25)
        self.go(s, 0, FadeIn(bt), FadeIn(md), GrowArrow(a1), rt=0.6)
        self.travel([a1], GOLD, 0.6); self.play(FadeIn(one), run_time=0.4)
        self.wait(1.2); self.play(FadeIn(hi), run_time=0.4)
        cnt = [T(f"model calls: {k}", 32, GOLD).move_to(DOWN * 0.3) for k in range(1, 6)]
        self.go(s, 1, FadeOut(one), FadeOut(hi), FadeIn(tl), GrowArrow(a2), rt=0.5)
        self.add(cnt[0]); self.travel([a1], GOLD, 0.45); self.travel([a2], GOLD, 0.35)
        for k in range(1, 5):
            self.play(ReplacementTransform(cnt[k - 1], cnt[k]), run_time=0.2)
            self.travel([a1], GOLD, 0.45)
            if k < 4:
                self.travel([a2], GOLD, 0.35)
        five = T("four tools: five model calls", 30, RED).next_to(cnt[4], DOWN, buff=0.3)
        self.play(FadeIn(five), run_time=0.4)
        ev = VGroup(*[node(f"usage: {v}", VIOLET, w=2.4, h=0.75, size=26) for v in (40, 120, 200)]).arrange(RIGHT, buff=0.4)
        ev.next_to(five, DOWN, buff=0.5)
        rt_ = T("a stream: each event holds the running total", 28, VIOLET).next_to(ev, UP, buff=0.25)
        last = T("take the last value; do not add them", 28, RED).next_to(ev, DOWN, buff=0.3)
        self.go(s, 2, FadeOut(five), FadeIn(ev, lag_ratio=0.3), rt=0.9)
        self.play(FadeIn(rt_), run_time=0.4)
        self.wait(0.8); self.play(Indicate(ev[2], color=GREEN), FadeIn(last), run_time=0.8)
        pc = T("Price every call in the trace.", 32, GOLD).to_edge(DOWN, buff=0.45)
        self.wait(0.8); self.play(Write(pc), run_time=0.8)
        self.close(s)

        # 6 · Back to your guess
        s = "reveal"; self.title(6, "Back to your guess")
        hd = T("Opus per token: 40 × Haiku", 36, RED).to_edge(UP, buff=1.1)
        self.go(s, 0, Write(hd), rt=0.8)
        base = Line(LEFT * 4.6, RIGHT * 1.0, stroke_width=3, color=DIM).shift(DOWN * 2.3)
        data = [("Haiku 5.5", "$75", 75, GREEN), ("Sonnet 5.5", "$1,500", 1500, GOLD), ("Opus 5.5", "$3,000", 3000, RED)]
        bars, labs = [], []
        for i, (nm, v, k, c) in enumerate(data):
            h = max(0.06, 3.2 * k / 3000)
            b = Rectangle(width=1.1, height=h, stroke_color=c, stroke_width=3, fill_color=c, fill_opacity=0.35)
            b.move_to(base.get_start() + RIGHT * (1.0 + i * 1.8), aligned_edge=DOWN).align_to(base, DOWN)
            bars.append(b)
            labs.append(VGroup(T(nm, 24, INK).next_to(b, DOWN, buff=0.2), T(v + " a month", 26, c).next_to(b, UP, buff=0.15)))
        self.go(s, 1, Create(base), rt=0.4)
        self.wait(1.8)
        for b, lb in zip(bars, labs):
            self.play(GrowFromEdge(b, DOWN), FadeIn(lb), run_time=0.6)
            self.wait(0.7)
        trim = T("a 10% trim: at most 10% off", 30, GOLD)
        pick = T("the choice of model: 40 ×", 32, GREEN)
        VGroup(trim, pick).arrange(DOWN, buff=0.4, aligned_edge=LEFT).move_to(RIGHT * 4.3 + UP * 0.2)
        self.go(s, 2, FadeIn(trim), rt=0.5)
        self.wait(1.6); self.play(FadeIn(pick), Indicate(bars[2], color=RED), run_time=0.8)
        self.close(s)

        # 7 · Quality and tiers
        s = "guard"; self.title(7, "Quality and tiers")
        q = T("“When does AutoPay run?”", 30, GOLD).move_to(LEFT * 3.4 + UP * 2.0)
        a = T("“AutoPay runs every Friday.”", 30, RED).next_to(q, DOWN, buff=0.4).align_to(q, LEFT)
        ne = T("a worse answer, and no error", 28, RED).next_to(a, DOWN, buff=0.3).align_to(q, LEFT)
        self.go(s, 0, FadeIn(q), rt=0.5)
        self.wait(1.4); self.play(FadeIn(a), run_time=0.5)
        self.wait(0.8); self.play(FadeIn(ne), run_time=0.4)
        hk, sn, ev = node("Haiku 5.5", GREEN, w=2.4), node("Sonnet 5.5", GOLD, w=2.4), node("eval suite", VIOLET, w=2.6)
        VGroup(hk, sn).arrange(DOWN, buff=0.4).move_to(RIGHT * 1.6 + UP * 0.9)
        ev.move_to(RIGHT * 5.0 + UP * 0.9)
        e1 = Arrow(hk.get_right(), ev.get_left(), buff=0.12, stroke_width=4, color=DIM)
        e2 = Arrow(sn.get_right(), ev.get_left(), buff=0.12, stroke_width=4, color=DIM)
        cp = T("compare the pass rates", 28, VIOLET).next_to(ev, DOWN, buff=0.35)
        self.go(s, 1, FadeIn(hk), FadeIn(sn), FadeIn(ev), GrowArrow(e1), GrowArrow(e2), rt=0.6)
        self.travel([e1, e2], VIOLET, 0.7)
        self.wait(0.6); self.play(FadeIn(cp), run_time=0.4)
        tier = T("Haiku over 100K tokens: 5 × the base rate", 30, GOLD).to_edge(DOWN, buff=0.9)
        self.go(s, 2, FadeIn(tier), rt=0.4)
        self.wait(2.0); self.play(Indicate(tier, color=GOLD), run_time=0.8)
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        q = T("What does one question cost?", 36).to_edge(UP, buff=1.2)
        a = T("Its tokens × the price, for every call in the trace.", 30, GREEN).next_to(q, DOWN, buff=0.6)
        self.go(s, 0, Write(q), rt=0.8)
        self.wait(2.2); self.play(FadeIn(a), run_time=0.5)
        m = T("The model that you pick moves the bill the most.", 30, VIOLET).next_to(a, DOWN, buff=0.7)
        b = VGroup(T("1. Price first.", 30, GOLD), T("2. Then pick the model.", 30, GOLD),
                   T("3. Then check the quality.", 30, GOLD)).arrange(DOWN, buff=0.25, aligned_edge=LEFT).next_to(m, DOWN, buff=0.5)
        self.go(s, 1, FadeIn(m), rt=0.5)
        self.wait(1.6); self.play(FadeIn(b[0]), run_time=0.4)
        self.wait(0.6); self.play(FadeIn(b[1]), run_time=0.4)
        self.wait(0.6); self.play(FadeIn(b[2]), run_time=0.4)
        nx = T("Next: routing, which sends each question to the right model", 26, DIM).to_edge(DOWN, buff=0.4)
        self.go(s, 2, FadeIn(nx), rt=0.6)
        self.close(s)
