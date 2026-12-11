"""3Blue1Brown-style twin of "Why feedback misleads, and what to do with it" (w10d10-bias), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
Facts: six feedback traps; the thumbs-up rate jumps from 75% to 100% when the page shows thumbs only after a copy
(115 ratings, 18% with a copy, 51% up, against 23 ratings, all with a copy, 96% up); selection bias; coverage first.
render: TIMELINE=.../w10d10-bias.timeline.json manim -r 2560,1440 --fps 30 w10d10-bias.manim.py FeedbackBias"""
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


class FeedbackBias(Scene):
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
        # 1 · A better bot overnight?
        s = "ask"; self.title(1, "A better bot overnight?")
        b, ls, tp = bars([75, 100], ["the day before", "one day later"], [GOLD, GREEN], unit=0.035, w=1.4, buff=2.4, tops=["75%", "100%"])
        g = VGroup(b, ls, tp).shift(DOWN * 0.2)
        hd = T("thumbs up rate, in the fake week", 26, DIM).next_to(g, UP, buff=0.4)
        self.go(s, 0, FadeIn(hd), GrowFromEdge(b[0], DOWN), FadeIn(ls[0]), FadeIn(tp[0]), rt=0.6)
        self.mid(s, 0, 0.3, GrowFromEdge(b[1], DOWN), FadeIn(ls[1]), FadeIn(tp[1]), rt=0.6)
        q = T("Does the bot get better overnight?", 30, GOLD).to_edge(DOWN, buff=0.4)
        self.mid(s, 0, 0.7, FadeIn(q), rt=0.4)
        self.close(s)

        # 2 · Six traps
        s = "traps"; self.title(2, "Six traps")
        hd = T("feedback comes from people, and carries their habits", 28, DIM).shift(UP * 2.5)
        self.go(s, 0, FadeIn(hd), rt=0.5)
        tr = VGroup(*[VGroup(T(f"<b>{i + 1}</b>", 28, GOLD), T(t, 26, INK)).arrange(RIGHT, buff=0.35) for i, t in enumerate([
            "few users rate", "raters lean to the extremes: a bad day shows more ratings", "the place of the button changes who presses it",
            "people rate style: long and confident can beat correct", "chase the rate, and you get what is easy to like", "a rating often stores the whole conversation"])]).arrange(DOWN, buff=0.22, aligned_edge=LEFT).shift(DOWN * 0.3)
        self.go(s, 1, FadeIn(tr[0]), rt=0.4)
        self.mid(s, 1, 0.3, FadeIn(tr[1]), rt=0.4)
        self.mid(s, 1, 0.65, FadeIn(tr[2]), rt=0.4)
        self.go(s, 2, FadeIn(tr[3]), rt=0.4)
        self.mid(s, 2, 0.4, FadeIn(tr[4]), rt=0.4)
        self.mid(s, 2, 0.75, FadeIn(tr[5]), rt=0.4)
        self.close(s)

        # 3 · Each trap has evidence
        s = "evidence"; self.title(3, "Each trap has evidence")
        e1 = VGroup(node("searchers", BLUE, w=2.6), T("click the top results more, even when a lower one is more relevant", 26, INK)).arrange(DOWN, buff=0.3).shift(UP * 1.2)
        e2 = VGroup(node("OpenAI", VIOLET, w=2.6), VGroup(T("a reward signal from ChatGPT thumbs helps push", 26, INK), T("one of its models toward answers that agree too much", 26, INK)).arrange(DOWN, buff=0.15)).arrange(DOWN, buff=0.3).shift(DOWN * 1.2)
        self.go(s, 0, FadeIn(e1), rt=0.5)
        self.go(s, 1, FadeIn(e2), rt=0.5)
        self.close(s)

        # 4 · Happy is not correct
        s = "scary"; self.title(4, "Happy is not correct")
        a = T("``There is no late fee.''", 32, INK).shift(UP * 1.6)
        th = T("thumbs up: the user hopes for that", 28, GREEN).next_to(a, DOWN, buff=0.35)
        self.go(s, 0, FadeIn(a), rt=0.5)
        self.mid(s, 0, 0.55, FadeIn(th), rt=0.4)
        hc = VGroup(node("happy", GREEN, w=2.2), T("$\\neq$", 40, DIM), node("correct", GOLD, w=2.2)).arrange(RIGHT, buff=0.6).shift(DOWN * 0.8)
        hc[1] = T("is not", 30, DIM).move_to(hc[1])
        ev = T("your eval set checks correctness", 28, GOLD).shift(DOWN * 2.2)
        self.go(s, 1, FadeIn(hc), rt=0.5)
        self.mid(s, 1, 0.5, FadeIn(ev), rt=0.4)
        self.close(s)

        # 5 · Read the other columns
        s = "jump"; self.title(5, "Read the other columns")
        b, ls, tp = bars([6, 5, 4], ["two days before", "the day before", "that day"], [BLUE, BLUE, RED], unit=0.32, w=1.0, buff=1.2, tops=["6%", "5%", "4%"])
        g = VGroup(b, ls, tp).shift(LEFT * 2.8 + DOWN * 0.4)
        hd = T("rated share", 26, DIM).next_to(g, UP, buff=0.4)
        self.go(s, 0, FadeIn(hd), LaggedStart(*[GrowFromEdge(x, DOWN) for x in b], lag_ratio=0.3), FadeIn(ls), FadeIn(tp), rt=1.0)
        cp = T("copies and rephrases: barely move", 26, INK).shift(RIGHT * 3.6 + UP * 0.6)
        q = VGroup(T("What else changes on that day?", 28, VIOLET), T("Make a guess.", 28, VIOLET)).arrange(DOWN, buff=0.2).shift(RIGHT * 3.6 + DOWN * 0.6)
        self.go(s, 1, FadeIn(cp), rt=0.4)
        self.mid(s, 1, 0.45, FadeIn(q), rt=0.4)
        self.close(s)

        # 6 · What else changes?
        s = "reveal"; self.title(6, "What else changes?")
        rl = T("release log: a new page that morning, thumbs only after a copy", 28, GOLD).shift(UP * 2.5)
        self.go(s, 0, FadeIn(rl), rt=0.5)
        hdr = VGroup(T("", 26, DIM), T("ratings", 26, DIM), T("with a copy", 26, DIM), T("thumbs up", 26, DIM))
        r1 = VGroup(T("before", 28, INK), T("115", 30, INK), T("18%", 30, INK), T("51%", 30, GOLD))
        r2 = VGroup(T("from that day", 28, INK), T("23", 30, INK), T("100%", 30, RED), T("96%", 30, GREEN))
        tbl = VGroup(hdr, r1, r2)
        for row in tbl:
            for j, c in enumerate(row): c.move_to([-4.2 + j * 2.8, 0, 0])
        hdr.shift(UP * 1.2); r1.shift(UP * 0.3); r2.shift(DOWN * 0.6)
        self.go(s, 1, FadeIn(hdr), FadeIn(r1), rt=0.6)
        self.go(s, 2, FadeIn(r2), rt=0.6)
        self.close(s)

        # 7 · A card only with dessert
        s = "dessert"; self.title(7, "A card only with dessert")
        ds = node("dessert", GOLD, w=2.4).shift(LEFT * 3.0 + UP * 1.6)
        cd = node("comment card", GREEN, w=3.0).shift(RIGHT * 3.0 + UP * 1.6)
        self.go(s, 0, FadeIn(ds), FadeIn(cd), GrowArrow(link(ds, cd)), rt=0.6)
        lv = T("mostly diners who love the meal order dessert", 26, DIM).shift(UP * 0.5)
        self.mid(s, 0, 0.5, FadeIn(lv), rt=0.4)
        mp = VGroup(T("dessert = the copy;  the card = the thumbs", 28, GOLD), T("same food, same answers: only the group of raters changes", 26, INK)).arrange(DOWN, buff=0.25).shift(DOWN * 0.8)
        self.go(s, 1, FadeIn(mp[0]), rt=0.4)
        self.mid(s, 1, 0.55, FadeIn(mp[1]), rt=0.4)
        sb = T("selection bias: the people who rate differ from those who do not", 28, RED).shift(DOWN * 2.3)
        self.go(s, 2, FadeIn(sb), rt=0.5)
        self.close(s)

        # 8 · Fix the measurement
        s = "fix"; self.title(8, "Fix the measurement")
        hd = T("fix the measurement, not the bot", 32, GOLD).shift(UP * 2.2)
        fx = VGroup(T("thumbs back on every complete answer", 28, INK), T("show coverage next to the rate", 28, INK), T("compare rates within one version of the page", 28, INK),
                    T("tag every span with the app version", 28, GREEN)).arrange(DOWN, buff=0.3, aligned_edge=LEFT).shift(DOWN * 0.3)
        self.go(s, 0, FadeIn(hd), rt=0.4)
        self.mid(s, 0, 0.25, FadeIn(fx[0]), rt=0.4)
        self.mid(s, 0, 0.5, FadeIn(fx[1]), rt=0.4)
        self.mid(s, 0, 0.75, FadeIn(fx[2]), rt=0.4)
        self.go(s, 1, FadeIn(fx[3]), rt=0.4)
        self.close(s)

        # 9 · From signal to test case
        s = "act"; self.title(9, "From signal to test case")
        ch = VGroup(node("signal + trace ID", BLUE, w=3.2), node("error analysis", VIOLET, w=3.0), node("test case", GREEN, w=2.6)).arrange(RIGHT, buff=0.8).shift(UP * 1.8)
        self.go(s, 0, FadeIn(ch[0]), rt=0.4)
        self.mid(s, 0, 0.3, GrowArrow(link(ch[0], ch[1])), FadeIn(ch[1]), rt=0.5)
        pk = T("the worst traces, plus a few with no rating: raters are not typical", 26, DIM).next_to(ch, DOWN, buff=0.35)
        self.mid(s, 0, 0.6, FadeIn(pk), rt=0.4)
        self.go(s, 1, GrowArrow(link(ch[1], ch[2])), FadeIn(ch[2]), rt=0.5)
        pp = VGroup(node("draft: loses", RED, w=2.6), node("user edit: wins", GREEN, w=3.0)).arrange(RIGHT, buff=0.6).shift(DOWN * 1.0)
        pl = T("a preference pair: keep it only if the winner is also correct", 26, GOLD).next_to(pp, DOWN, buff=0.3)
        self.mid(s, 1, 0.4, FadeIn(pp), rt=0.5)
        self.mid(s, 1, 0.7, FadeIn(pl), rt=0.4)
        self.close(s)

        # 10 · Coverage before the rate
        s = "moral"; self.title(10, "Coverage before the rate")
        r = VGroup(T("Read the coverage before the rate.", 32, GOLD), T("Feedback picks which traces to read.", 30, BLUE), T("The eval set decides whether a change helps.", 30, GREEN)).arrange(DOWN, buff=0.35).shift(UP * 0.8)
        self.go(s, 0, FadeIn(r[0]), rt=0.4)
        self.mid(s, 0, 0.35, FadeIn(r[1]), rt=0.4)
        self.mid(s, 0, 0.65, FadeIn(r[2]), rt=0.4)
        nx = T("Next, in Review: the whole path from a trace to a test case", 28, VIOLET).to_edge(DOWN, buff=0.5)
        self.fin(s, 1, FadeIn(nx), rt=0.5)
        self.close(s)
