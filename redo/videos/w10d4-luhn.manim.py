"""3Blue1Brown-style twin of "Masking, truncation, and the Luhn check by hand" (w10d4-luhn), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
Facts: masking hides digits on display, truncation removes them from storage; a display may show at most the BIN plus
the last four; storage keeps at most the first eight plus any other four; Luhn on 79927398713 totals 70, with 3 for 8 it is 69.
render: TIMELINE=.../w10d4-luhn.timeline.json manim -r 2560,1440 --fps 30 w10d4-luhn.manim.py LuhnByHand"""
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


def link(a, b, color=DIM, buff=0.1, dashed=False):
    """An arrow between the nearest sides of two mobjects."""
    dx, dy = b.get_x() - a.get_x(), b.get_y() - a.get_y()
    if abs(dx) > abs(dy) * 1.2:
        A, B = (a.get_right(), b.get_left()) if dx > 0 else (a.get_left(), b.get_right())
    else:
        A, B = (a.get_bottom(), b.get_top()) if dy < 0 else (a.get_top(), b.get_bottom())
    ar = Arrow(A, B, buff=buff, stroke_width=3, color=color, max_tip_length_to_length_ratio=0.25, max_stroke_width_to_length_ratio=8)
    return DashedVMobject(ar, num_dashes=12) if dashed else ar


def rows(items, size=30, buff=0.28):
    """A left-aligned list of (text, colour) rows."""
    return VGroup(*[T(t, size, c) for t, c in items]).arrange(DOWN, buff=buff, aligned_edge=LEFT)


def bars(vals, labels, colors, unit=1.0, w=0.9, buff=0.7, size=26, tops=None):
    """Bars on a common floor, a label under each and an optional value on top."""
    g = VGroup(*[Rectangle(width=w, height=max(0.02, v * unit), stroke_width=0, fill_color=c, fill_opacity=0.85) for v, c in zip(vals, colors)])
    g.arrange(RIGHT, buff=buff, aligned_edge=DOWN)
    ls = VGroup(*[T(l, size, DIM).next_to(b, DOWN, buff=0.18) for b, l in zip(g, labels)])
    ts = VGroup(*[T(t, size, c).next_to(b, UP, buff=0.12) for b, t, c in zip(g, tops, colors)]) if tops else VGroup()
    return g, ls, ts
def digits(s, size=40, color=INK, buff=0.32):
    return VGroup(*[T(c, size, color) for c in s]).arrange(RIGHT, buff=buff)


class LuhnByHand(Scene):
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

    def fin(self, sid, k, *anims, rt=0.6):  # the last line: drawn by the scene end minus 1.6 s
        self.until(min(self.line(sid, k), SC[sid]["end"] - 1.75 - rt))
        self.play(*anims, run_time=rt)

    def close(self, sid):
        self.until(SC[sid]["end"] - 0.55)
        if self.mobjects:
            self.play(*[FadeOut(m) for m in self.mobjects], run_time=0.45)
        self.until(SC[sid]["end"])

    def title(self, n, text):
        self.add(T(f"<b>{n}</b>    {text}", 28, DIM).to_corner(UL, buff=0.45))

    def construct(self):
        # 1 · Two words, mixed up
        s = "ask"; self.title(1, "Two words, mixed up")
        a = node("masking", BLUE, w=2.8).shift(LEFT * 2.4 + UP * 0.6)
        b = node("truncation", GOLD, w=2.8).shift(RIGHT * 2.4 + UP * 0.6)
        l = node("the Luhn check", GREEN, w=3.4).shift(DOWN * 1.2)
        self.go(s, 0, FadeIn(a), FadeIn(b), rt=0.5)
        self.mid(s, 0, 0.35, FadeIn(l), rt=0.5)
        au = T("the difference matters in an audit", 28, DIM).shift(DOWN * 2.5)
        self.mid(s, 0, 0.6, FadeIn(au), rt=0.4)
        self.close(s)

        # 2 · Masking and truncation
        s = "two"; self.title(2, "Masking and truncation")
        m1 = T("4111 1111 1111 1111", 40, INK).shift(LEFT * 3.4 + UP * 1.0)
        m2 = T("**** **** **** 1111", 40, BLUE).move_to(m1)
        t1 = T("4111 1111 1111 1111", 40, INK).shift(RIGHT * 3.4 + UP * 1.0)
        t2 = T("1111", 40, GOLD).move_to(t1)
        ml = VGroup(T("masking: hides digits on a screen", 26, BLUE), T("the full number still exists", 24, DIM)).arrange(DOWN, buff=0.2).next_to(m1, DOWN, buff=0.6)
        tl = VGroup(T("truncation: removes digits from the stored copy", 26, GOLD), T("for good", 24, DIM)).arrange(DOWN, buff=0.2).next_to(t1, DOWN, buff=0.6)
        self.go(s, 0, FadeIn(m1), rt=0.4)
        self.play(Transform(m1, m2), FadeIn(ml), run_time=0.7)
        self.mid(s, 0, 0.55, FadeIn(t1), rt=0.4)
        self.play(Transform(t1, t2), FadeIn(tl), run_time=0.7)
        self.close(s)

        # 3 · The receipt and the records
        s = "receipt"; self.title(3, "The receipt and the records")
        rc = node("receipt: card ending 1111", BLUE, w=4.6).shift(LEFT * 3.2 + UP * 0.8)
        rr = node("shop records: no full number", GOLD, w=4.8).shift(RIGHT * 3.2 + UP * 0.8)
        self.go(s, 0, FadeIn(rc), rt=0.5)
        x1 = T("masking: a rule for display", 28, BLUE).next_to(rc, DOWN, buff=0.4)
        self.mid(s, 0, 0.55, FadeIn(x1), rt=0.4)
        x2 = T("truncation: a rule for storage", 28, GOLD).next_to(rr, DOWN, buff=0.4)
        self.go(s, 1, FadeIn(rr), rt=0.5)
        self.mid(s, 1, 0.6, FadeIn(x2), rt=0.4)
        self.close(s)

        # 4 · What a screen may show
        s = "display"; self.title(4, "What a screen may show")
        h = T("PCI DSS: the rulebook for anyone who handles card numbers", 28, DIM).shift(UP * 2.5)
        d = T("4111 11** **** 1111", 44, INK).shift(UP * 1.2)
        n = T("a normal display: at most the BIN plus the last four", 28, BLUE).next_to(d, DOWN, buff=0.35)
        self.go(s, 0, FadeIn(h), rt=0.5)
        self.mid(s, 0, 0.5, FadeIn(d), FadeIn(n), rt=0.6)
        bn = T("BIN: the first six or eight digits, the bank behind the card", 28, GOLD).shift(DOWN * 0.6)
        self.go(s, 1, FadeIn(bn), rt=0.5)
        ns = T("so first six is not always right", 26, RED).next_to(bn, DOWN, buff=0.25)
        self.mid(s, 1, 0.6, FadeIn(ns), rt=0.4)
        sp = T("support screens: brand, last four, an internal ID", 28, GREEN).to_edge(DOWN, buff=0.5)
        self.go(s, 2, FadeIn(sp), rt=0.5)
        self.close(s)

        # 5 · What a store may keep
        s = "store"; self.title(5, "What a store may keep")
        r = T("16 digits: lose at least 4, keep at most the first 8 plus any other 4", 28, GOLD).shift(UP * 2.4)
        self.go(s, 0, FadeIn(r), rt=0.6)
        c1 = T("copy 1:  4111 1111 **** 1111", 34, INK).shift(UP * 1.0)
        c2 = T("copy 2:  4111 11** 1111 ****", 34, INK).next_to(c1, DOWN, buff=0.3)
        tg = T("together: all sixteen", 32, RED).next_to(c2, DOWN, buff=0.4)
        self.go(s, 1, FadeIn(c1), rt=0.5)
        self.mid(s, 1, 0.45, FadeIn(c2), rt=0.5)
        self.mid(s, 1, 0.8, FadeIn(tg), rt=0.4)
        md = T("prompts, logs, traces: ``card ending 1111'', and nothing else", 28, GREEN).to_edge(DOWN, buff=0.5)
        self.go(s, 2, FadeIn(md), rt=0.5)
        self.close(s)

        # 6 · The Luhn check
        s = "luhn"; self.title(6, "The Luhn check")
        fp = T("Guardrails: the card regex also caught order numbers", 28, RED).shift(UP * 2.4)
        fx = T("the fix: the Luhn check, a checksum in almost every card number", 28, GREEN).next_to(fp, DOWN, buff=0.3)
        self.go(s, 0, FadeIn(fp), rt=0.5)
        self.mid(s, 0, 0.5, FadeIn(fx), rt=0.5)
        st = VGroup(*[VGroup(T(f"<b>{i + 1}</b>", 30, GOLD), T(t, 28)).arrange(RIGHT, buff=0.4) for i, t in enumerate(
            ["Start from the rightmost digit.", "Moving left, double every second digit.", "Over nine? Subtract nine.",
             "Add up all the digits.", "A multiple of ten: the number passes."])]).arrange(DOWN, buff=0.25, aligned_edge=LEFT).shift(DOWN * 0.8)
        self.go(s, 1, FadeIn(st[0]), rt=0.4)
        for k, f in enumerate([0.15, 0.4, 0.6, 0.78]):
            self.mid(s, 1, f, FadeIn(st[k + 1], shift=RIGHT * 0.2), rt=0.4)
        self.close(s)

        # 7 · Luhn by hand
        s = "hand"; self.title(7, "Luhn by hand")
        src = "79927398713"
        top = digits(src).shift(UP * 1.6)
        dbl = {1, 3, 5, 7, 9}  # positions from the left that get doubled
        res = "79947697723"
        bot = VGroup(*[T(c, 40, GOLD if i in dbl else INK) for i, c in enumerate(res)])
        for b, t in zip(bot, top): b.move_to(t).shift(DOWN * 1.4)
        self.go(s, 0, FadeIn(top), rt=0.6)
        marks = VGroup(*[T("x2", 22, GOLD).next_to(top[i], UP, buff=0.15) for i in dbl])
        self.mid(s, 0, 0.35, FadeIn(marks), rt=0.5)
        self.mid(s, 0, 0.65, LaggedStart(*[FadeIn(b, shift=DOWN * 0.2) for b in bot], lag_ratio=0.08), rt=1.2)
        tot = T("total: 70, a multiple of ten: passes", 32, GREEN).shift(DOWN * 1.2)
        self.go(s, 1, FadeIn(tot), rt=0.5)
        ch = T("change the 8 to a 3: 7 becomes 6, total 69: fails", 30, RED).shift(DOWN * 2.2)
        n8 = T("3", 40, RED).move_to(top[7]); n6 = T("6", 40, RED).move_to(bot[7])
        self.go(s, 2, Transform(top[7], n8), rt=0.5)
        self.mid(s, 2, 0.35, Transform(bot[7], n6), FadeIn(ch), rt=0.6)
        self.close(s)

        # 8 · The blind spot
        s = "blind"; self.title(8, "The blind spot")
        g = T("Does Luhn catch every swap of two digits? Make a guess.", 32, VIOLET).shift(UP * 1.8)
        self.go(s, 0, FadeIn(g), rt=0.5)
        sw = VGroup(T("4111 1111 1100 9711", 38, INK), T("4111 1111 1109 0711", 38, INK)).arrange(DOWN, buff=0.3).shift(UP * 0.4)
        same = T("not all: swap 0 and 9, the total stays the same", 30, RED).next_to(sw, DOWN, buff=0.4)
        self.go(s, 1, FadeIn(sw), rt=0.5)
        self.mid(s, 1, 0.3, FadeIn(same), rt=0.4)
        ac = T("Luhn guards against accidental errors, not attacks.", 30, GOLD).shift(DOWN * 2.2)
        self.mid(s, 1, 0.65, FadeIn(ac), rt=0.5)
        self.close(s)

        # 9 · One job: cut false positives
        s = "job"; self.title(9, "One job: cut false positives")
        dots = VGroup(*[Dot(radius=0.14, color=RED if i == 3 else DIM) for i in range(10)]).arrange(RIGHT, buff=0.35).shift(UP * 1.4)
        lb = T("a random 16-digit order number passes about 1 time in 10", 28, INK).next_to(dots, DOWN, buff=0.4)
        self.go(s, 0, LaggedStart(*[FadeIn(d) for d in dots], lag_ratio=0.1), rt=0.8)
        self.mid(s, 0, 0.3, FadeIn(lb), rt=0.4)
        on = T("only one of the ten last digits makes a multiple of ten", 26, DIM).next_to(lb, DOWN, buff=0.25)
        self.mid(s, 0, 0.65, FadeIn(on), rt=0.4)
        rl = VGroup(T("regex + Luhn: far fewer innocent numbers masked", 28, GREEN), T("a pass is not proof that a card exists", 28, RED)).arrange(DOWN, buff=0.25).shift(DOWN * 1.6)
        self.go(s, 1, FadeIn(rl[0]), rt=0.5)
        self.mid(s, 1, 0.55, FadeIn(rl[1]), rt=0.4)
        self.close(s)

        # 10 · Hide, remove, check
        s = "moral"; self.title(10, "Hide, remove, check")
        r = VGroup(T("masking hides digits", 32, BLUE), T("truncation removes them", 32, GOLD),
                   T("Luhn catches typos, cuts false positives, and it is not security", 30, GREEN)).arrange(DOWN, buff=0.35).shift(UP * 0.8)
        self.go(s, 0, FadeIn(r[0]), rt=0.4)
        self.mid(s, 0, 0.25, FadeIn(r[1]), rt=0.4)
        self.mid(s, 0, 0.55, FadeIn(r[2]), rt=0.5)
        nx = T("Next: what providers keep, and two rulebooks", 28, VIOLET).to_edge(DOWN, buff=0.5)
        self.fin(s, 1, FadeIn(nx), rt=0.5)
        self.close(s)
