"""3Blue1Brown-style twin of "Price it, then decide" (w02d6-price), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
Numbers: 10,000 replies a month x (2,000 in, 300 out) = 20M in, 3M out. List prices per million (October 2026):
Haiku $0.10/$0.50, Sonnet $2/$10, Opus $4/$20: $3.50, $70, $140 a month. Output: 13% of tokens, 43% of the bill.
Sonnet thinking 500 tokens a reply: +5M out, +$50: $70 to $120. Opus 5.5 (Artificial Analysis, December 2026): medium 48, first
answer token ~13 s; max 59, $10.04 per task, ~332 s. Haiku saves about $66 vs Sonnet, $136 vs Opus.
render: TIMELINE=.../w02d6-price.timeline.json manim -r 2560,1440 --fps 30 w02d6-price.manim.py PriceThenDecide"""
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

def arr(a, b, color=DIM, buff=0.1, sw=3):
    return Arrow(a.get_right(), b.get_left(), buff=buff, stroke_width=sw, color=color, max_tip_length_to_length_ratio=0.25)


def darr(a, b, color=DIM, buff=0.1, sw=3):
    return Arrow(a.get_bottom(), b.get_top(), buff=buff, stroke_width=sw, color=color, max_tip_length_to_length_ratio=0.25)


def card(head, lines, color, w=4.2, size=26, hsize=30):
    body = VGroup(T(f"<b>{head}</b>", hsize, color), *[T(l, size, INK) for l in lines]).arrange(DOWN, buff=0.16)
    box = RoundedRectangle(corner_radius=0.18, width=max(w, body.width + 0.5), height=body.height + 0.5, stroke_color=color,
                           stroke_width=3, fill_color=color, fill_opacity=0.10)
    return VGroup(box, body.move_to(box))


def numbered(items, size=30, buff=0.45, ncolor=GOLD):
    return VGroup(*[VGroup(T(f"<b>{n + 1}</b>", size + 2, ncolor), T(t, size, c)).arrange(RIGHT, buff=0.35)
                    for n, (t, c) in enumerate(items)]).arrange(DOWN, buff=buff, aligned_edge=LEFT)


def toks(pieces, color, size=26, h=0.6, pad=0.25, buff=0.08):
    out = VGroup()
    for p in pieces:
        t = Tex(p[1:], font_size=size, color=INK) if p.startswith("!") else (T(p, size) if p else T(" ", size))
        w = max(0.45, t.width + pad)
        box = Rectangle(width=w, height=h, stroke_color=color, stroke_width=2.5, fill_color=color, fill_opacity=0.18)
        out.add(VGroup(box, t.move_to(box)))
    return out.arrange(RIGHT, buff=buff)


def barchart(vals, labels, colors, unit=1.0, w=1.1, buff=0.9, size=26):
    bars = VGroup(*[Rectangle(width=w, height=max(0.02, v * unit), stroke_width=0, fill_color=c, fill_opacity=0.85)
                    for v, c in zip(vals, colors)]).arrange(RIGHT, buff=buff, aligned_edge=DOWN)
    labs = VGroup(*[T(l, size, INK).next_to(b, DOWN, buff=0.2) for l, b in zip(labels, bars)])
    return bars, labs


def strike(m, color=RED):
    return Line(m.get_left() + LEFT * 0.1, m.get_right() + RIGHT * 0.1, color=color, stroke_width=5)

class PriceThenDecide(Scene):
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
        # 1 · Long prompts, short answers
        s = "ask"; self.title(1, "Long prompts, short answers")
        bot = node("Support bot", BLUE, w=3.0).shift(UP * 0.4)
        lp = node("A long prompt", GOLD, w=3.2).shift(LEFT * 4.6 + UP * 0.4)
        sa = node("A short answer", GREEN, w=3.2).shift(RIGHT * 4.6 + UP * 0.4)
        n = T("10,000 replies a month", 26, DIM).next_to(bot, UP, buff=0.4)
        self.go(s, 0, FadeIn(bot), FadeIn(lp), FadeIn(sa), Create(arr(lp, bot)), Create(arr(bot, sa)), FadeIn(n), rt=0.9)
        q = T("Which part of the bill is bigger?", 32, INK).shift(DOWN * 1.3)
        g = T("Pause, and make a guess.", 30, VIOLET).next_to(q, DOWN, buff=0.3)
        self.go(s, 1, Write(q), rt=0.7)
        self.mid(s, 1, 0.55, FadeIn(g), rt=0.4)
        self.close(s)

        # 2 · The job
        s = "job"; self.title(2, "The job")
        h = T("A fake PayRiver support bot: 10,000 replies a month", 30, INK).shift(UP * 2.3)
        self.go(s, 0, Write(h), rt=0.8)
        e1 = MathTex(r"\text{each reply: } 2{,}000 \text{ in},\;\; 300 \text{ out}", font_size=40, color=INK).shift(UP * 1.0)
        self.go(s, 1, Write(e1), rt=0.8)
        e2 = MathTex(r"10{,}000 \times 2{,}000 = 20\text{M in}", font_size=42, color=BLUE).shift(DOWN * 0.3)
        e3 = MathTex(r"10{,}000 \times 300 = 3\text{M out}", font_size=42, color=GREEN).next_to(e2, DOWN, buff=0.3)
        t = T("Prices are per million tokens: total those first", 26, GOLD).to_edge(DOWN, buff=0.6)
        self.go(s, 2, FadeIn(t), Write(e2), rt=0.7)
        self.mid(s, 2, 0.5, Write(e3), rt=0.7)
        self.close(s)

        # 3 · Three bills
        s = "bill"; self.title(3, "Three bills")
        h = T("List prices per million tokens, as of October 2026", 28, INK).shift(UP * 2.4)
        pr = VGroup(T("Haiku: $0.10 in, $0.50 out", 26, BLUE), T("Sonnet: $2 in, $10 out", 26, VIOLET), T("Opus: $4 in, $20 out", 26, GOLD)).arrange(DOWN, buff=0.2, aligned_edge=LEFT).shift(LEFT * 3.6 + UP * 0.9)
        self.go(s, 0, Write(h), LaggedStart(*[FadeIn(p) for p in pr], lag_ratio=0.3), rt=1.0)
        f = MathTex(r"20 \times \text{input price} \;+\; 3 \times \text{output price}", font_size=38, color=VIOLET).shift(RIGHT * 2.6 + UP * 0.9)
        self.go(s, 1, Write(f), rt=0.8)
        bars, labs = barchart([3.5, 70, 140], ["Haiku 5.5: $3.50", "Sonnet 5.5: $70", "Opus 5.5: $140"], [BLUE, VIOLET, GOLD], unit=0.017, w=1.3, buff=1.6, size=24)
        VGroup(bars, labs).shift(DOWN * 1.9)
        bars.shift(UP * 0.0)
        self.go(s, 2, *[GrowFromEdge(b, DOWN) for b in bars], FadeIn(labs), rt=0.9)
        self.close(s)

        # 4 · The split
        s = "split"; self.title(4, "The split")
        tk = VGroup(Rectangle(width=11 * 20 / 23, height=0.7, stroke_width=0, fill_color=BLUE, fill_opacity=0.75),
                    Rectangle(width=11 * 3 / 23, height=0.7, stroke_width=0, fill_color=GREEN, fill_opacity=0.85)).arrange(RIGHT, buff=0).shift(UP * 1.4)
        bl = VGroup(Rectangle(width=11 * 20 / 35, height=0.7, stroke_width=0, fill_color=BLUE, fill_opacity=0.75),
                    Rectangle(width=11 * 15 / 35, height=0.7, stroke_width=0, fill_color=GREEN, fill_opacity=0.85)).arrange(RIGHT, buff=0).shift(DOWN * 0.2)
        l1 = T("tokens: output 13%", 26, GREEN).next_to(tk, UP, buff=0.15).align_to(tk, RIGHT)
        l2 = T("the bill: output about 43%", 26, GREEN).next_to(bl, UP, buff=0.15).align_to(bl, RIGHT)
        self.go(s, 0, GrowFromEdge(tk, LEFT), FadeIn(l1), rt=0.7)
        self.mid(s, 0, 0.5, GrowFromEdge(bl, LEFT), FadeIn(l2), rt=0.7)
        f = T("the same on every model: output costs 5 times input", 28, GOLD).shift(DOWN * 1.4)
        self.go(s, 1, FadeIn(f), rt=0.5)
        m = T("Token for token, replies cost more than prompts", 30, RED).to_edge(DOWN, buff=0.5)
        self.go(s, 2, Write(m), rt=0.8)
        self.close(s)

        # 5 · Hidden thinking
        s = "think"; self.title(5, "Hidden thinking")
        h = T("What the list price hides: thinking tokens bill as output", 30, INK).shift(UP * 2.4)
        self.go(s, 0, Write(h), rt=0.9)
        segs = [(40, "input $40", BLUE), (30, "output $30", GREEN), (50, "thinking +$50", RED)]
        bar = VGroup(*[Rectangle(width=v * 0.085, height=0.9, stroke_color=BG, stroke_width=2, fill_color=c, fill_opacity=0.8) for v, _, c in segs]).arrange(RIGHT, buff=0).shift(UP * 0.6)
        bls = VGroup(*[T(n, 24, c).next_to(b, DOWN, buff=0.2) for (_, n, c), b in zip(segs, bar)])
        st = T("Sonnet 5.5, thinking 500 tokens a reply: +5M output tokens", 26, DIM).next_to(bar, UP, buff=0.3)
        self.add(bar[0], bar[1], bls[0], bls[1])
        self.go(s, 1, FadeIn(st), GrowFromEdge(bar[2], LEFT), FadeIn(bls[2]), rt=0.8)
        tot = MathTex(r"\text{Sonnet: } \$70 \;\rightarrow\; \$120", font_size=48, color=GOLD).shift(DOWN * 1.4)
        nv = T("the user never sees those tokens, but you pay for them", 26, RED).next_to(tot, DOWN, buff=0.3)
        self.go(s, 2, Write(tot), rt=0.7)
        self.mid(s, 2, 0.5, FadeIn(nv), rt=0.4)
        self.close(s)

        # 6 · Effort, the second dial
        s = "effort"; self.title(6, "Effort, the second dial")
        h = T("Claude Opus 5.5, measured by Artificial Analysis", 30, INK).shift(UP * 2.4)
        self.go(s, 0, Write(h), rt=0.8)
        m = card("medium effort: score 48", ["first answer token after about 13 s"], GREEN, w=5.6, size=24)
        x = card("max effort: score 59", ["$10.04 per task, first answer token about 332 s"], RED, w=5.6, size=24)
        VGroup(m, x).arrange(RIGHT, buff=0.4).shift(UP * 0.6)
        self.go(s, 1, FadeIn(m, shift=UP * 0.2), rt=0.6)
        self.go(s, 2, FadeIn(x, shift=UP * 0.2), rt=0.6)
        r = T("11 more points at max, and the first token about 25 times later", 28, GOLD).shift(DOWN * 1.2)
        rl = T("the times include the thinking before the answer", 24, DIM).next_to(r, DOWN, buff=0.2)
        self.go(s, 3, FadeIn(r), rt=0.5)
        self.mid(s, 3, 0.55, FadeIn(rl), rt=0.4)
        self.close(s)

        # 7 · Quality first, then price
        s = "decide"; self.title(7, "Quality first, then price")
        h = T("Quality first, then price", 34, INK).shift(UP * 2.4)
        hk = node("Haiku 5.5", BLUE, w=2.6).shift(LEFT * 4.4 + UP * 0.8)
        ts = node("Your test set: 30 examples", GOLD, w=4.6).shift(UP * 0.8)
        self.go(s, 0, Write(h), FadeIn(hk), FadeIn(ts), Create(arr(hk, ts)), rt=0.9)
        ps = T("passes: about $66 a month saved vs Sonnet, $136 vs Opus", 26, GREEN).shift(DOWN * 0.6)
        self.go(s, 1, FadeIn(ps), rt=0.5)
        fl = T("fails: Sonnet is the next step up", 26, RED).next_to(ps, DOWN, buff=0.3)
        gp = T("the price gap matters only after a pass", 26, VIOLET).next_to(fl, DOWN, buff=0.3)
        self.go(s, 2, FadeIn(fl), rt=0.5)
        self.mid(s, 2, 0.5, FadeIn(gp), rt=0.4)
        self.close(s)

        # 8 · One repeatable process
        s = "steps"; self.title(8, "One repeatable process")
        items = [("Apply the hard limits", INK), ("Run the strongest: can a model do it at all?", INK),
                 ("Cheaper models, lower effort: keep the cheapest that passes", GREEN),
                 ("Model ID and effort in config; test again before a switch", INK),
                 ("Easy and hard apart: the lesson Cost control and model routing", VIOLET)]
        rows = numbered(items, size=26, buff=0.35).shift(DOWN * 0.2)
        for k in range(5):
            self.go(s, k, FadeIn(rows[k], shift=RIGHT * 0.2), rt=0.5)
        self.close(s)

        # 9 · Cost alone is a trap
        s = "trap"; self.title(9, "Cost alone is a trap")
        h = T("Cost alone is a trap too", 34, RED).shift(UP * 2.4)
        c1 = card("A large payments company", ["a support assistant on much of its chat volume (2024)", "May 2025: cost weighed too much, quality dropped", "human agents, hired again"], GOLD, w=6.6, size=22, hsize=26)
        c2 = card("Air Canada", ["the chatbot made up a refund rule", "a tribunal held the airline liable"], VIOLET, w=5.2, size=22, hsize=26)
        VGroup(c1, c2).arrange(RIGHT, buff=0.3, aligned_edge=UP).shift(UP * 0.2)
        self.go(s, 0, Write(h), FadeIn(c1[0]), FadeIn(c1[1][0]), FadeIn(c1[1][1]), rt=0.8)
        self.go(s, 1, FadeIn(c1[1][2]), rt=0.5)
        self.go(s, 2, FadeIn(c1[1][3]), rt=0.5)
        self.go(s, 3, FadeIn(c2), rt=0.6)
        q = T("quality failures cost money", 30, RED).to_edge(DOWN, buff=0.6)
        self.mid(s, 3, 0.6, FadeIn(q), rt=0.4)
        self.close(s)

        # 10 · The moral
        s = "moral"; self.title(10, "The moral")
        q = T("Which part of the bill is bigger? The short answers come close.", 30, INK).shift(UP * 2.3)
        self.go(s, 0, Write(q), rt=0.9)
        rows = numbered([("price each model, then let your own test decide", GREEN), ("keep the cheapest setup that passes", GREEN),
                         ("a decision with an expiry date: date every price", GOLD)], size=28).shift(UP * 0.1)
        self.go(s, 1, FadeIn(rows[0]), FadeIn(rows[1]), rt=0.6)
        self.go(s, 2, FadeIn(rows[2]), rt=0.5)
        n = T("Next: How models are trained", 26, VIOLET).to_edge(DOWN, buff=0.5)
        self.go(s, 3, FadeIn(n), rt=0.4)
        self.close(s)
