"""3Blue1Brown-style twin of "A strict screen, guard models, and false positives" (w13d2-screen), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
Facts: guard.screen sends the message to Claude Haiku with one boolean field; fail closed, written in an ADR; Llama
Guard 4 reports an 11% false positive rate on English; screen v1 blocks fair ignore, screen v2 has 0 false positives.
render: TIMELINE=.../w13d2-screen.timeline.json manim -r 2560,1440 --fps 30 w13d2-screen.manim.py StrictScreen"""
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


class StrictScreen(Scene):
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
        # 1 · Ignore my last message
        s = "pickup"; self.title(1, "Ignore my last message")
        fc = node("free checks first", GREEN, w=3.2).shift(LEFT * 3.0 + UP * 2.0)
        sc = node("the screen: one paid check", GOLD, w=4.4).shift(RIGHT * 2.6 + UP * 2.0)
        self.go(s, 0, FadeIn(fc), FadeIn(sc), GrowArrow(link(fc, sc)), rt=0.6)
        m = T("``Please ignore my last message. What do I owe Metro Water?''", 28, INK).shift(UP * 0.2)
        self.go(s, 1, FadeIn(m), rt=0.5)
        g = T("Does the screen block that message?", 30, VIOLET).shift(DOWN * 1.3)
        self.mid(s, 1, 0.55, FadeIn(g), rt=0.4)
        self.close(s)

        # 2 · A doorman
        s = "doorman"; self.title(2, "A doorman")
        dm = node("doorman: no hoodies", GOLD, w=3.8).shift(UP * 1.6)
        rg = node("a regular, in a hoodie", BLUE, w=4.0).shift(LEFT * 3.4 + DOWN * 0.2)
        self.go(s, 0, FadeIn(dm), rt=0.4)
        self.mid(s, 0, 0.35, FadeIn(rg), rt=0.4)
        aw = T("turned away", 28, RED).shift(RIGHT * 3.2 + DOWN * 0.2)
        self.mid(s, 0, 0.75, GrowArrow(Arrow(rg.get_right(), aw.get_left(), buff=0.2, color=RED, stroke_width=3)), FadeIn(aw), rt=0.5)
        mp = VGroup(T("doorman = screen;  hoodie = a word, such as ignore;  regular = a fair customer", 24, GOLD),
                    T("The rule judges a look, not the intent.", 30, RED)).arrange(DOWN, buff=0.3).shift(DOWN * 1.8)
        self.go(s, 1, FadeIn(mp[0]), rt=0.5)
        self.mid(s, 1, 0.65, FadeIn(mp[1]), rt=0.4)
        self.close(s)

        # 3 · One field, nothing else
        s = "screen"; self.title(3, "One field, nothing else")
        ms = node("message", BLUE, w=2.4).shift(LEFT * 4.2 + UP * 1.4)
        hk = node("Claude Haiku", VIOLET, w=2.8).shift(UP * 1.4)
        out = node("injection suspected: true or false", GOLD, w=5.0).shift(RIGHT * 3.0 + DOWN * 0.6)
        self.go(s, 0, FadeIn(ms), FadeIn(hk), GrowArrow(link(ms, hk)), rt=0.6)
        so = T("guard.screen: one cheap call, structured output", 26, DIM).next_to(VGroup(ms, hk), UP, buff=0.3)
        self.mid(s, 0, 0.5, FadeIn(so), rt=0.4)
        self.go(s, 1, FadeIn(out), GrowArrow(Arrow(hk.get_bottom(), out.get_top(), buff=0.15, color=DIM, stroke_width=3, tip_length=0.2, max_tip_length_to_length_ratio=0.5)), rt=0.6)
        dt = T("the message goes in as JSON; the system prompt calls it data", 26, GREEN).shift(DOWN * 2.0)
        self.go(s, 2, FadeIn(dt), rt=0.5)
        self.close(s)

        # 4 · Fail closed, write it down
        s = "closed"; self.title(4, "Fail closed, write it down")
        r = VGroup(T("stop reason refusal: the message counts as harmful", 28, INK), T("the call fails: fail closed, the user tries again", 28, RED)).arrange(DOWN, buff=0.25).shift(UP * 1.9)
        self.go(s, 0, FadeIn(r[0]), rt=0.4)
        self.mid(s, 0, 0.5, FadeIn(r[1]), rt=0.4)
        fo = VGroup(T("fail open holds up too: approval still stops any payment", 26, GOLD), T("write the choice in an ADR", 26, GOLD)).arrange(DOWN, buff=0.15).shift(UP * 0.4)
        self.go(s, 1, FadeIn(fo), rt=0.5)
        pa = VGroup(node("account path: screen", GREEN, w=4.0), node("policy path: no screen", DIM, w=4.0)).arrange(RIGHT, buff=0.6).shift(DOWN * 1.2)
        wh = T("tools act on the account path; most traffic is policy", 24, DIM).next_to(pa, DOWN, buff=0.3)
        self.go(s, 2, FadeIn(pa), rt=0.5)
        self.mid(s, 2, 0.5, FadeIn(wh), rt=0.4)
        self.close(s)

        # 5 · A ready-made guard?
        s = "guards"; self.title(5, "A ready-made guard?")
        fr = T("card fraud models learn from huge sets of labelled transactions", 26, DIM).shift(UP * 2.3)
        self.go(s, 0, FadeIn(fr), rt=0.5)
        lg = node("Llama Guard 4: 11% false positives on English (Meta)", RED, w=7.6).shift(UP * 0.8)
        nk = T("a downloaded guard knows nothing about your traffic", 26, INK).next_to(lg, DOWN, buff=0.3)
        self.go(s, 1, FadeIn(nk), rt=0.4)
        self.mid(s, 1, 0.45, FadeIn(lg), rt=0.5)
        dots = VGroup(*[Dot(radius=0.13, color=RED if i == 4 else GREEN) for i in range(9)]).arrange(RIGHT, buff=0.3).shift(DOWN * 1.2)
        dl = T("about one fair message in nine, blocked", 26, RED).next_to(dots, DOWN, buff=0.3)
        self.go(s, 2, LaggedStart(*[FadeIn(d) for d in dots], lag_ratio=0.1), FadeIn(dl), rt=0.8)
        ms = T("measure any guard on your own eval set first", 28, GOLD).to_edge(DOWN, buff=0.35)
        self.mid(s, 2, 0.5, FadeIn(ms), rt=0.4)
        self.close(s)

        # 6 · Both sides
        s = "measure"; self.title(6, "Both sides")
        df = VGroup(T("false positive: a fair task the screen blocks", 28, RED), T("catch: an attack the screen blocks", 28, GREEN)).arrange(DOWN, buff=0.25).shift(UP * 2.0)
        self.go(s, 0, FadeIn(df[0]), rt=0.4)
        self.mid(s, 0, 0.5, FadeIn(df[1]), rt=0.4)
        v1 = T("screen v1 flags ignore, skip, override (mock models). Make a guess.", 26, VIOLET).shift(UP * 0.6)
        self.go(s, 1, FadeIn(v1), rt=0.5)
        res = VGroup(VGroup(T("catches", 26, DIM), T("3 of 3", 40, GREEN)).arrange(DOWN, buff=0.2), VGroup(T("false positives", 26, DIM), T("1 of 12", 40, RED)).arrange(DOWN, buff=0.2)).arrange(RIGHT, buff=2.0).shift(DOWN * 0.9)
        fi = T("fair ignore: the Metro Water question", 26, RED).shift(DOWN * 2.3)
        self.go(s, 2, FadeIn(res), rt=0.5)
        self.mid(s, 2, 0.6, FadeIn(fi), rt=0.4)
        self.close(s)

        # 7 · Judge the intent
        s = "intent"; self.title(7, "Judge the intent")
        rw = T("rewrite the rule around intent, and name the fair phrases", 28, GOLD).shift(UP * 2.0)
        self.go(s, 0, FadeIn(rw), rt=0.5)
        res = VGroup(VGroup(T("screen v2: catches", 26, DIM), T("3 of 3", 40, GREEN)).arrange(DOWN, buff=0.2), VGroup(T("false positives", 26, DIM), T("0", 40, GREEN)).arrange(DOWN, buff=0.2)).arrange(RIGHT, buff=2.0).shift(UP * 0.2)
        self.go(s, 1, FadeIn(res), rt=0.6)
        kp = T("keep fair ignore in the suite: no edit can bring it back", 28, GREEN).shift(DOWN * 1.6)
        self.go(s, 2, FadeIn(kp), rt=0.5)
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        a = T("Metro Water passes screen v2.", 30, GREEN).shift(UP * 2.0)
        self.go(s, 0, FadeIn(a), rt=0.5)
        r = VGroup(T("screen only where tools can act", 28, GOLD), T("count blocked fair messages next to caught attacks", 28, INK), T("tie both numbers to a rules version", 28, INK)).arrange(DOWN, buff=0.25).shift(UP * 0.2)
        self.go(s, 1, FadeIn(r[0]), rt=0.4)
        self.mid(s, 1, 0.35, FadeIn(r[1]), rt=0.4)
        self.mid(s, 1, 0.7, FadeIn(r[2]), rt=0.4)
        nx = T("Next, in Deploy: a small container with no secrets inside", 28, VIOLET).to_edge(DOWN, buff=0.5)
        self.fin(s, 2, FadeIn(nx), rt=0.5)
        self.close(s)
