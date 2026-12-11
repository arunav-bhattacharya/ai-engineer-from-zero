"""3Blue1Brown-style twin of "Four rules for an honest AI page" (w10d8-honest), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
Facts: uncertainty in words, not a raw score (People + AI Guidebook); stop closes the connection; refusals as a calm
note; clickable cited sources; the AI notice from Article 50; the stream shows text before the citation check.
render: TIMELINE=.../w10d8-honest.timeline.json manim -r 2560,1440 --fps 30 w10d8-honest.manim.py HonestPage"""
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


class HonestPage(Scene):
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
        # 1 · What makes a page honest?
        s = "ask"; self.title(1, "What makes a page honest?")
        tr = VGroup(T("too much", 30, RED), T("too little", 30, GOLD), T("about right", 30, GREEN)).arrange(RIGHT, buff=1.4).shift(UP * 0.4)
        hd = T("a chat page decides how far people trust the bot", 30, INK).shift(UP * 1.8)
        self.go(s, 0, FadeIn(hd), rt=0.5)
        self.mid(s, 0, 0.35, LaggedStart(*[FadeIn(x) for x in tr], lag_ratio=0.3), rt=0.9)
        q = T("So what makes a page honest?", 32, GOLD).shift(DOWN * 1.6)
        self.mid(s, 0, 0.75, FadeIn(q), rt=0.4)
        self.close(s)

        # 2 · An honest tracking page
        s = "parcel"; self.title(2, "An honest tracking page")
        tp = VGroup(T("late, in plain words", 28, INK), T("back to the sender, calmly", 28, INK), T("a photo at your door", 28, INK), T("a cancel button", 28, INK)).arrange(DOWN, buff=0.45, aligned_edge=RIGHT)
        mp = VGroup(T("a warning on a weak answer", 28, GOLD), T("a refusal", 28, VIOLET), T("a source", 28, BLUE), T("the stop button", 28, RED))
        for m, t in zip(mp, tp): m.next_to(t, RIGHT, buff=2.0)
        for m in mp: m.align_to(mp[0], LEFT)
        VGroup(tp, mp).move_to(DOWN * 0.1)
        for k, f in enumerate([0.15, 0.35, 0.55, 0.78]):
            self.mid(s, 0, f, FadeIn(tp[k]), rt=0.4)
        ar = VGroup(*[Arrow(t.get_right(), m.get_left(), buff=0.3, color=DIM, stroke_width=3, max_tip_length_to_length_ratio=0.12) for t, m in zip(tp, mp)])
        for k, f in enumerate([0.12, 0.35, 0.55, 0.75]):
            self.mid(s, 1, f, GrowArrow(ar[k]), FadeIn(mp[k]), rt=0.4)
        self.close(s)

        # 3 · Rule 1: uncertainty in words
        s = "uncertain"; self.title(3, "Rule 1: uncertainty in words")
        hd = T("People + AI Guidebook (Google): numeric confidence indicators are risky", 26, DIM).shift(UP * 2.4)
        self.go(s, 0, FadeIn(hd), rt=0.5)
        sc = T("82%", 72, RED).shift(LEFT * 3.2 + UP * 0.4)
        pr = T("read as a promise the score cannot keep", 26, RED).next_to(sc, DOWN, buff=0.3)
        wn = node("a plain warning, and no raw score", GOLD, w=5.4).shift(RIGHT * 2.2 + DOWN * 1.6)
        self.go(s, 1, FadeIn(sc), rt=0.4)
        self.mid(s, 1, 0.2, FadeIn(pr), rt=0.4)
        self.mid(s, 1, 0.6, FadeIn(wn), sc.animate.set_opacity(0.3), rt=0.6)
        self.close(s)

        # 4 · Rule 2: let users stop
        s = "stop"; self.title(4, "Rule 2: let users stop")
        bt = node("stop", RED, w=1.8).shift(LEFT * 4.6 + UP * 0.8)
        hd = T("a long wrong answer wastes their time, and your money", 28, INK).shift(UP * 2.4)
        self.go(s, 0, FadeIn(hd), FadeIn(bt), rt=0.5)
        sv = node("server", BLUE, w=2.2).shift(LEFT * 0.6 + UP * 0.8)
        md = node("model", VIOLET, w=2.0).shift(RIGHT * 3.4 + UP * 0.8)
        self.go(s, 1, FadeIn(sv), GrowArrow(link(bt, sv)), rt=0.5)
        self.mid(s, 1, 0.35, FadeIn(md), GrowArrow(link(sv, md)), rt=0.5)
        bl = T("the connection closes, the model stops, the bill stops", 28, GREEN).shift(DOWN * 1.2)
        self.mid(s, 1, 0.6, FadeIn(bl), rt=0.4)
        self.close(s)

        # 5 · Rule 3: show refusals
        s = "refuse"; self.title(5, "Rule 3: show refusals")
        q = T("The docs do not cover a question. How should the page show it? Make a guess.", 28, VIOLET).shift(UP * 2.3)
        self.go(s, 0, FadeIn(q), rt=0.5)
        ok = node("The docs do not cover this.", GREEN, w=5.0).shift(UP * 0.6)
        no = VGroup(VGroup(node("Error 500", RED, w=2.6), T("never", 24, RED)).arrange(DOWN, buff=0.2), VGroup(RoundedRectangle(corner_radius=0.15, width=2.6, height=0.9, color=RED), T("never: an empty bubble", 24, RED)).arrange(DOWN, buff=0.2)).arrange(RIGHT, buff=1.2).shift(DOWN * 1.2)
        self.go(s, 1, FadeIn(ok), rt=0.5)
        self.mid(s, 1, 0.3, FadeIn(no), rt=0.5)
        gd = T("A refusal is a good answer.", 30, GOLD).to_edge(DOWN, buff=0.4)
        self.mid(s, 1, 0.7, FadeIn(gd), rt=0.4)
        self.close(s)

        # 6 · Rule 4: clickable sources
        s = "sources"; self.title(6, "Rule 4: clickable sources")
        ans = T("The late fee is ... [1] ... [2]", 30, INK).shift(UP * 2.0)
        ch = VGroup(node("1", BLUE, w=0.9), node("2", BLUE, w=0.9)).arrange(RIGHT, buff=0.4).next_to(ans, DOWN, buff=0.4)
        self.go(s, 0, FadeIn(ans), FadeIn(ch), rt=0.5)
        ex = RoundedRectangle(corner_radius=0.15, width=7.0, height=1.2, color=BLUE, stroke_width=2).shift(DOWN * 0.6)
        et = T("source 1: the exact text of its chunk", 26, INK).move_to(ex)
        self.mid(s, 0, 0.5, Create(ex), FadeIn(et), rt=0.6)
        on = T("show only the cited chunks: the chip numbers match the text", 28, GREEN).shift(DOWN * 2.2)
        self.go(s, 1, FadeIn(on), rt=0.5)
        self.close(s)

        # 7 · A notice and a look for each end
        s = "footer"; self.title(7, "A notice and a look for each end")
        nt = node("You are chatting with an AI.", VIOLET, w=5.4).shift(UP * 2.0)
        ar = T("Article 50, from PII and privacy", 24, DIM).next_to(nt, DOWN, buff=0.25)
        self.go(s, 0, FadeIn(nt), rt=0.5)
        self.mid(s, 0, 0.55, FadeIn(ar), rt=0.4)
        ends = VGroup(node("answer", GREEN, w=2.4), node("weak", GOLD, w=2.2), node("refusal", VIOLET, w=2.4), node("stopped", DIM, w=2.4), node("error", RED, w=2.2)).arrange(RIGHT, buff=0.3).shift(DOWN * 0.7)
        el = T("each way an answer can end gets its own look", 26, INK).next_to(ends, DOWN, buff=0.4)
        self.go(s, 1, LaggedStart(*[FadeIn(x) for x in ends], lag_ratio=0.2), rt=1.0)
        self.mid(s, 1, 0.5, FadeIn(el), rt=0.4)
        self.close(s)

        # 8 · Words before the check
        s = "catch"; self.title(8, "Words before the check")
        tl = Line(LEFT * 5.5, RIGHT * 5.5, color=DIM).shift(UP * 1.2)
        a = VGroup(Dot(tl.point_from_proportion(0.2), color=BLUE), T("answer on screen", 26, BLUE)); a[1].next_to(a[0], UP, buff=0.25)
        b = VGroup(Dot(tl.point_from_proportion(0.8), color=GOLD), T("citation check", 26, GOLD)); b[1].next_to(b[0], UP, buff=0.25)
        self.go(s, 0, Create(tl), FadeIn(a), rt=0.6)
        self.mid(s, 0, 0.6, FadeIn(b), rt=0.4)
        dn = VGroup(T("done event: weak", 28, GOLD), T("the page adds a warning under the answer", 28, INK)).arrange(DOWN, buff=0.25).shift(DOWN * 0.6)
        self.go(s, 1, FadeIn(dn[0]), rt=0.4)
        self.mid(s, 1, 0.5, FadeIn(dn[1]), rt=0.4)
        js = T("must never appear unchecked? call the JSON endpoint, check, then show", 26, GREEN).shift(DOWN * 2.2)
        self.go(s, 2, FadeIn(js), rt=0.5)
        self.close(s)

        # 9 · Four rules
        s = "moral"; self.title(9, "Four rules")
        r = VGroup(*[VGroup(T(f"<b>{i + 1}</b>", 30, GOLD), T(t, 28, INK)).arrange(RIGHT, buff=0.4) for i, t in enumerate(
            ["uncertainty in words", "let users stop", "show refusals calmly", "sources one click away"])]).arrange(DOWN, buff=0.3, aligned_edge=LEFT).shift(UP * 0.6)
        self.go(s, 0, LaggedStart(*[FadeIn(x, shift=RIGHT * 0.2) for x in r], lag_ratio=0.4), rt=1.6)
        nx = T("Next: feedback that leads back to a trace", 28, VIOLET).to_edge(DOWN, buff=0.5)
        self.fin(s, 1, FadeIn(nx), rt=0.5)
        self.close(s)
