"""3Blue1Brown-style twin of "Mask at the edge, before the first copy" (w10d4-edge), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
render: TIMELINE=.../w10d4-edge.timeline.json manim -r 2560,1440 --fps 30 w10d4-edge.manim.py MaskAtEdge"""
import json, os
from manim import *

TL = json.load(open(os.environ["TIMELINE"]))
SC = {s["id"]: s for s in TL["scenes"]}
BG, INK, DIM = "#0f1013", "#ece6da", "#6b6f7a"
BLUE, GREEN, RED, GOLD, VIOLET = "#58c4dd", "#83c167", "#fc6255", "#f0c674", "#b294f0"
config.background_color = BG

# Scripts write plain text with a little markup; tex() turns it into LaTeX, so "$84.20" stays a price, not math.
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


def arrow(a, b, color=INK, buff=0.12):
    return Arrow(a.get_right() if a.get_x() < b.get_x() else a.get_left(), b.get_left() if a.get_x() < b.get_x() else b.get_right(),
                 buff=buff, stroke_width=4, color=color, max_tip_length_to_length_ratio=0.12)


def down(a, b, color=INK, buff=0.12):
    return Arrow(a.get_bottom(), b.get_top(), buff=buff, stroke_width=4, color=color, max_tip_length_to_length_ratio=0.12)


class MaskAtEdge(Scene):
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

    def travel(self, arrows, color=GOLD, rt=0.9):  # dots along arrows, all at once
        dots = [Dot(color=color, radius=0.1).move_to(a.get_start()) for a in arrows]
        self.add(*dots)
        self.play(*[MoveAlongPath(d, Line(a.get_start(), a.get_end())) for d, a in zip(dots, arrows)], run_time=rt)
        self.remove(*dots)

    def construct(self):
        ch = lambda a, b, c=DIM: Arrow(a.get_right(), b.get_left(), buff=0.12, stroke_width=4, color=c, max_tip_length_to_length_ratio=0.25)
        ln = lambda a, b, c=DIM: Arrow(a, b, buff=0.12, stroke_width=4, color=c, max_tip_length_to_length_ratio=0.18)
        FULL, TAG = "4111 1111 1111 1111", "[CARD ending 1111]"
        # 1 · The question
        s = "ask"; self.title(1, "The question")
        cu, bt, md = node("customer", GOLD, w=2.6), node("bill-pay bot", BLUE, w=2.8), node("model", BLUE, w=2.0)
        row = VGroup(cu, bt, md).arrange(RIGHT, buff=1.2).shift(UP * 1.5)
        a1, a2 = ch(cu, bt), ch(bt, md)
        q = T("“Was card " + FULL + " charged twice?”", 30, RED).next_to(row, DOWN, buff=0.7)
        self.go(s, 0, FadeIn(row), GrowArrow(a1), GrowArrow(a2), rt=0.7)
        self.wait(0.6); self.play(Write(q), run_time=0.9)
        self.travel([a1], RED, 0.7)
        kn = T("you know this: vaults and tokens", 30, GREEN).next_to(q, DOWN, buff=0.6)
        wq = T("Where does this number end up?", 34, GOLD).to_edge(DOWN, buff=0.6)
        self.go(s, 1, FadeIn(kn), rt=0.5)
        self.wait(3.0); self.play(Write(wq), run_time=0.9)
        self.close(s)

        # 2 · Make a guess
        s = "copies"; self.title(2, "Make a guess")
        hd = T("How many copies does one message make?", 34, GOLD).to_edge(UP, buff=1.0)
        cu, bt = node("customer", GOLD, w=2.6), node("bill-pay bot", BLUE, w=2.8)
        pv, lg, tr = node("model provider", BLUE, w=3.2), node("log", VIOLET, w=3.2), node("trace", VIOLET, w=3.2)
        cu.move_to(LEFT * 5.2 + DOWN * 0.3); bt.move_to(LEFT * 1.6 + DOWN * 0.3)
        VGroup(pv, lg, tr).arrange(DOWN, buff=0.45).move_to(RIGHT * 2.9 + DOWN * 0.3)
        fw = ln(cu.get_right() + UP * 0.15, bt.get_left() + UP * 0.15)
        to = [ln(bt.get_right(), x.get_left()) for x in (pv, lg, tr)]
        cps = VGroup(*[T(f"copy {i + 1}", 28, GOLD).next_to(x, RIGHT, buff=0.35) for i, x in enumerate((pv, lg, tr))])
        self.go(s, 0, Write(hd), rt=0.8)
        self.wait(0.4); self.play(FadeIn(cu), FadeIn(bt), GrowArrow(fw), run_time=0.6)
        self.go(s, 1, FadeIn(pv), GrowArrow(to[0]), rt=0.5)
        self.travel([to[0]], RED, 0.6); self.play(FadeIn(cps[0]), run_time=0.3)
        self.play(FadeIn(lg), GrowArrow(to[1]), run_time=0.5); self.travel([to[1]], RED, 0.6); self.play(FadeIn(cps[1]), run_time=0.3)
        self.play(FadeIn(tr), GrowArrow(to[2]), run_time=0.5); self.travel([to[2]], RED, 0.6); self.play(FadeIn(cps[2]), run_time=0.3)
        bk = ln(bt.get_left() + DOWN * 0.15, cu.get_right() + DOWN * 0.15, RED)
        c4 = T("copy 4: the reply", 28, RED).next_to(VGroup(cu, bt), DOWN, buff=0.5)
        four = T("four copies: each one can leak", 32, RED).to_edge(DOWN, buff=0.6)
        self.go(s, 2, GrowArrow(bk), rt=0.5)
        self.travel([bk], RED, 0.7); self.play(FadeIn(c4), run_time=0.4)
        self.wait(1.4); self.play(Write(four), run_time=0.8)
        self.close(s)

        # 3 · The shop receipt
        s = "receipt"; self.title(3, "The shop receipt")
        slip = RoundedRectangle(corner_radius=0.06, width=2.2, height=3.0, stroke_color=INK, stroke_width=3, fill_color=INK, fill_opacity=0.06)
        rows = VGroup(*[Line(LEFT * 0.7, RIGHT * 0.7, stroke_width=3, color=DIM) for _ in range(3)]).arrange(DOWN, buff=0.32)
        last = Tex(r"$\bullet\,\bullet\,\bullet\,\bullet$ 1111", font_size=36, color=GREEN)
        rc = VGroup(slip, VGroup(rows, last).arrange(DOWN, buff=0.45).move_to(slip)).move_to(LEFT * 4.7 + UP * 0.4)
        cap = T("a shop receipt: the last four digits", 28, INK).next_to(rc, DOWN, buff=0.35)
        self.go(s, 0, FadeIn(rc), rt=0.7)
        self.wait(1.6); self.play(Indicate(last, color=GREEN), FadeIn(cap), run_time=0.8)
        maps = VGroup(T("the receipt = the masked text", 30, VIOLET), T("the thief at the bin = anyone who reads your logs", 30, VIOLET))
        maps.arrange(DOWN, buff=0.3, aligned_edge=LEFT).move_to(RIGHT * 1.9 + UP * 1.8)
        self.go(s, 1, FadeIn(maps[0]), rt=0.4)
        self.wait(2.6); self.play(FadeIn(maps[1]), run_time=0.4)
        one = T("a shop prints one receipt, and you see it", 28, GREEN).next_to(maps, DOWN, buff=0.6).align_to(maps, LEFT)
        ap, lg = node("your app", BLUE, w=2.2), node("log: " + FULL, RED, w=4.0, size=24)
        VGroup(ap, lg).arrange(RIGHT, buff=0.6).next_to(one, DOWN, buff=0.6).align_to(maps, LEFT)
        al = ch(ap, lg, RED)
        nob = T("your app: copies that nobody prints", 30, RED).next_to(VGroup(ap, lg), DOWN, buff=0.5).align_to(maps, LEFT)
        self.go(s, 2, FadeIn(one), rt=0.4)
        self.wait(1.8); self.play(FadeIn(ap), FadeIn(lg), GrowArrow(al), run_time=0.6)
        self.travel([al], RED, 0.6); self.play(FadeIn(nob), run_time=0.4)
        self.close(s)

        # 4 · A late mask
        s = "late"; self.title(4, "A late mask")
        cu, bt, mk, md = node("customer", GOLD, w=2.4), node("bill-pay bot", BLUE, w=2.7), node("mask", VIOLET, w=1.6), node("model", BLUE, w=1.8)
        row = VGroup(cu, bt, mk, md).arrange(RIGHT, buff=0.75).shift(UP * 1.6)
        b1, b2, b3 = ch(cu, bt), ch(bt, mk), ch(mk, md)
        lg = node("log + trace", VIOLET, w=3.0).next_to(bt, DOWN, buff=1.4)
        b4 = ln(bt.get_bottom(), lg.get_top())
        pr = T("the provider: the last four", 28, GREEN).next_to(VGroup(mk, md), DOWN, buff=0.45)
        self.go(s, 0, FadeIn(cu), FadeIn(bt), GrowArrow(b1), rt=0.5)
        self.play(FadeIn(mk), FadeIn(md), GrowArrow(b2), GrowArrow(b3), run_time=0.6)
        self.travel([b1], RED, 0.6); self.travel([b2], RED, 0.6); self.travel([b3], GREEN, 0.6)
        self.play(FadeIn(pr), run_time=0.4)
        full = T(FULL, 28, RED).next_to(lg, RIGHT, buff=0.4)
        two = T("two copies still hold the full number", 30, RED).next_to(lg, DOWN, buff=0.5)
        self.go(s, 1, FadeIn(lg), GrowArrow(b4), rt=0.5)
        self.travel([b4], RED, 0.7); self.play(FadeIn(full), Indicate(lg, color=RED), run_time=0.7)
        self.wait(1.6); self.play(FadeIn(two), run_time=0.5)
        mo = T("A late mask protects only the copies after it.", 32, GOLD).to_edge(DOWN, buff=0.5)
        self.go(s, 2, Write(mo), rt=0.9)
        self.close(s)

        # 5 · Mask at the edge
        s = "edge"; self.title(5, "Mask at the edge")
        cu, mk, bt, md = node("customer", GOLD, w=2.4), node("mask", GREEN, w=1.6), node("bill-pay bot", BLUE, w=2.7), node("model", BLUE, w=1.8)
        row = VGroup(cu, mk, bt, md).arrange(RIGHT, buff=0.75).shift(UP * 1.6)
        e1, e2, e3 = ch(cu, mk), ch(mk, bt), ch(bt, md)
        lg = node("log + trace", VIOLET, w=3.0).next_to(bt, DOWN, buff=1.4)
        e4 = ln(bt.get_bottom(), lg.get_top())
        edge = T("the edge: where the text enters your code", 28, GREEN).next_to(mk, UP, buff=0.35)
        self.go(s, 0, FadeIn(cu), FadeIn(bt), FadeIn(md), GrowArrow(e3), rt=0.5)
        self.play(FadeIn(mk), GrowArrow(e1), GrowArrow(e2), run_time=0.6)
        self.play(FadeIn(edge), Indicate(mk, color=GREEN), run_time=0.7)
        raw = T(FULL, 32, RED).move_to(DOWN * 0.1 + LEFT * 3.6)
        tag = T(TAG, 32, GREEN).move_to(raw)
        self.go(s, 1, FadeIn(raw), rt=0.4)
        self.travel([e1], RED, 0.6); self.play(ReplacementTransform(raw, tag), run_time=0.8); self.travel([e2], GREEN, 0.6)
        tl = T(TAG, 26, GREEN).next_to(lg, RIGHT, buff=0.4)
        echo = T("and a reply mask catches an echo", 28, GREEN).to_edge(DOWN, buff=0.7)
        self.go(s, 2, FadeIn(lg), GrowArrow(e4), rt=0.5)
        self.travel([e3, e4], GREEN, 0.8); self.play(FadeIn(tl), run_time=0.4)
        self.wait(1.8); self.play(FadeIn(echo), run_time=0.5)
        self.close(s)

        # 6 · Two more places
        s = "guard"; self.title(6, "Two more places")
        hd = T("Two more places need care", 34, GOLD).to_edge(UP, buff=1.0)
        tc = node("trace capture", VIOLET, w=3.2).move_to(LEFT * 3.9 + UP * 0.9)
        tq = T("on by default? check it", 28, GOLD).next_to(tc, DOWN, buff=0.35)
        self.go(s, 0, Write(hd), FadeIn(tc), rt=0.8)
        self.wait(2.2); self.play(FadeIn(tq), run_time=0.5)
        dt, vt = node("detokenize tool", RED, w=3.2), node("card vault", GOLD, w=2.6)
        VGroup(dt, vt).arrange(RIGHT, buff=1.0).move_to(RIGHT * 2.9 + UP * 0.9)
        dv = ch(dt, vt)
        rn = T("the real number comes back", 28, RED).next_to(VGroup(dt, vt), DOWN, buff=0.35)
        sc = T("in PCI scope, as reported", 28, GOLD).next_to(rn, DOWN, buff=0.25)
        self.go(s, 1, FadeIn(dt), FadeIn(vt), GrowArrow(dv), rt=0.6)
        self.travel([dv], GOLD, 0.6)
        back = Dot(color=RED, radius=0.1).move_to(dv.get_end())
        self.play(MoveAlongPath(back, Line(dv.get_end(), dv.get_start())), run_time=0.6); self.remove(back)
        self.play(FadeIn(rn), run_time=0.4)
        self.wait(1.6); self.play(FadeIn(sc), run_time=0.4)
        loc = T("A card turn stays on the local model, on your own machine.", 30, GREEN).to_edge(DOWN, buff=0.8)
        self.go(s, 2, FadeIn(loc), rt=0.6)
        self.close(s)

        # 7 · The moral
        s = "moral"; self.title(7, "The moral")
        q = T("Where does one card number end up?", 36).to_edge(UP, buff=1.2)
        a = T("In every store before your mask.", 30, RED).next_to(q, DOWN, buff=0.6)
        self.go(s, 0, Write(q), rt=0.8)
        self.wait(2.6); self.play(FadeIn(a), run_time=0.5)
        b = VGroup(T("Mask once, at the edge.", 30, GOLD), T("Mask the reply.", 30, GOLD),
                   T("Every copy holds only the last four digits.", 30, GREEN)).arrange(DOWN, buff=0.3).next_to(a, DOWN, buff=0.8)
        self.go(s, 1, FadeIn(b[0]), rt=0.5)
        self.wait(0.9); self.play(FadeIn(b[1]), run_time=0.4)
        self.wait(1.0); self.play(FadeIn(b[2]), run_time=0.5)
        nx = T("Next: masking versus truncation, and the Luhn check", 26, DIM).to_edge(DOWN, buff=0.4)
        self.go(s, 2, FadeIn(nx), rt=0.6)
        self.close(s)
