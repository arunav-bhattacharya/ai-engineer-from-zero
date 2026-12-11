"""3Blue1Brown-style twin of "After the 200: retry, resume or stop" (w10d6-after200), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
Facts: retry 429 (honour retry-after), 529, 500 and 504 with backoff; stop on 413 and on a spend-cap 429; the Claude
SDK retries twice by default; resume plain text from the partial reply; tool-use and thinking blocks come back only whole.
render: TIMELINE=.../w10d6-after200.timeline.json manim -r 2560,1440 --fps 30 w10d6-after200.manim.py After200"""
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


class After200(Scene):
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
        # 1 · Retry, resume or stop?
        s = "ask"; self.title(1, "Retry, resume or stop?")
        st = VGroup(*[Rectangle(width=0.5, height=0.5, color=GREEN, fill_opacity=0.6, stroke_width=0) for _ in range(6)],
                    *[Rectangle(width=0.5, height=0.5, color=DIM, fill_opacity=0.0, stroke_width=1.5) for _ in range(6)]).arrange(RIGHT, buff=0.08).shift(UP * 1.6)
        ev = T("error event", 30, RED).next_to(st, DOWN, buff=0.4)
        self.go(s, 0, LaggedStart(*[FadeIn(x) for x in st[:6]], lag_ratio=0.15), rt=0.9)
        self.mid(s, 0, 0.3, FadeIn(st[6:]), FadeIn(ev), rt=0.5)
        ch = VGroup(node("retry", GOLD, w=2.2), node("resume", GREEN, w=2.2), node("stop", RED, w=2.2)).arrange(RIGHT, buff=0.8).shift(DOWN * 1.2)
        self.mid(s, 0, 0.6, LaggedStart(*[FadeIn(x) for x in ch], lag_ratio=0.3), rt=0.9)
        self.close(s)

        # 2 · Three choices on air
        s = "radio"; self.title(2, "Three choices on air")
        rd = VGroup(T("wait, and go back on air", 28, INK), T("pick up the commentary where it stopped", 28, INK), T("end the broadcast for today", 28, INK)).arrange(DOWN, buff=0.5, aligned_edge=RIGHT)
        mp = VGroup(T("retry", 30, GOLD), T("resume", 30, GREEN), T("stop", 30, RED))
        for m, r in zip(mp, rd): m.next_to(r, RIGHT, buff=2.0)
        for m in mp: m.align_to(mp[0], LEFT)
        VGroup(rd, mp).move_to(UP * 0.2)
        hd = T("the signal drops in the middle of the match", 26, DIM).next_to(rd, UP, buff=0.6)
        self.go(s, 0, FadeIn(hd), rt=0.4)
        self.mid(s, 0, 0.4, FadeIn(rd[0]), rt=0.4)
        self.mid(s, 0, 0.6, FadeIn(rd[1]), rt=0.4)
        self.mid(s, 0, 0.82, FadeIn(rd[2]), rt=0.4)
        ar = VGroup(*[Arrow(r.get_right(), m.get_left(), buff=0.3, color=DIM, stroke_width=3, max_tip_length_to_length_ratio=0.12) for r, m in zip(rd, mp)])
        self.go(s, 1, GrowArrow(ar[0]), FadeIn(mp[0]), rt=0.4)
        self.mid(s, 1, 0.35, GrowArrow(ar[1]), FadeIn(mp[1]), rt=0.4)
        self.mid(s, 1, 0.7, GrowArrow(ar[2]), FadeIn(mp[2]), rt=0.4)
        self.close(s)

        # 3 · Which errors to retry
        s = "codes"; self.title(3, "Which errors to retry")
        r1 = VGroup(T("429", 40, GOLD), T("rate limit: retry with backoff, honour retry-after", 28, INK)).arrange(RIGHT, buff=0.5)
        r2 = VGroup(T("529", 40, GOLD), T("service busy: retry with backoff", 28, INK)).arrange(RIGHT, buff=0.5)
        r3 = VGroup(T("500, 504", 40, GOLD), T("retry a few times", 28, INK)).arrange(RIGHT, buff=0.5)
        rows_ = VGroup(r1, r2, r3).arrange(DOWN, buff=0.4, aligned_edge=LEFT).shift(UP * 0.9)
        self.go(s, 0, FadeIn(r1), rt=0.5)
        bo = VGroup(*[VGroup(Rectangle(width=w, height=0.35, color=BLUE, fill_opacity=0.6, stroke_width=0), T(t, 24, BLUE)).arrange(DOWN, buff=0.12) for w, t in [(0.6, "1 s"), (1.2, "2 s"), (2.4, "4 s")]]).arrange(RIGHT, buff=0.4, aligned_edge=DOWN).shift(DOWN * 2.0)
        bl = T("backoff:", 26, BLUE).next_to(bo, LEFT, buff=0.5)
        self.go(s, 1, FadeIn(bl), LaggedStart(*[FadeIn(x) for x in bo], lag_ratio=0.3), rt=0.9)
        self.go(s, 2, FadeIn(r2), rt=0.4)
        self.mid(s, 2, 0.55, FadeIn(r3), rt=0.4)
        self.close(s)

        # 4 · When to stop
        s = "stop"; self.title(4, "When to stop")
        g = T("Does every error deserve a retry? Make a guess.", 32, VIOLET).shift(UP * 2.2)
        self.go(s, 0, FadeIn(g), rt=0.5)
        a = VGroup(T("413", 44, RED), T("over 32 MB: a retry sends the same problem again", 28, INK)).arrange(RIGHT, buff=0.5).shift(UP * 0.6)
        b = VGroup(T("429", 44, RED), T("spend cap: no retry-after, fails until access resumes", 28, INK)).arrange(RIGHT, buff=0.5).shift(DOWN * 0.6)
        self.go(s, 1, FadeIn(a), rt=0.5)
        self.go(s, 2, FadeIn(b), rt=0.5)
        sp = T("Stop, and tell a person.", 32, GOLD).shift(DOWN * 2.1)
        self.mid(s, 2, 0.7, FadeIn(sp), rt=0.4)
        self.close(s)

        # 5 · The SDK retries already
        s = "sdk"; self.title(5, "The SDK retries already")
        sdk = node("Claude SDK: retries twice, with backoff", BLUE, w=6.2).shift(UP * 1.8)
        wh = T("connection errors, 429s, 500s", 28, DIM).next_to(sdk, DOWN, buff=0.3)
        self.go(s, 0, FadeIn(sdk), rt=0.5)
        self.mid(s, 0, 0.5, FadeIn(wh), rt=0.4)
        lp = node("your retry loop", RED, w=3.4).shift(DOWN * 0.6)
        mu = T("a second loop only multiplies the attempts", 28, RED).next_to(lp, DOWN, buff=0.3)
        one = T("One retry owner is enough.", 32, GOLD).to_edge(DOWN, buff=0.5)
        self.go(s, 1, FadeIn(lp), FadeIn(mu), rt=0.5)
        self.mid(s, 1, 0.55, Write(one), rt=0.6)
        self.close(s)

        # 6 · Resume plain text
        s = "resume"; self.title(6, "Resume plain text")
        pt = node("partial reply", GREEN, w=3.0).shift(LEFT * 4.2 + UP * 1.2)
        um = node("user message: continue", BLUE, w=4.0).shift(UP * 1.2)
        md = node("model", VIOLET, w=2.0).shift(RIGHT * 4.4 + UP * 1.2)
        self.go(s, 0, FadeIn(pt), rt=0.4)
        self.mid(s, 0, 0.35, FadeIn(um), GrowArrow(link(pt, um)), rt=0.5)
        self.mid(s, 0, 0.6, FadeIn(md), GrowArrow(link(um, md)), rt=0.5)
        dc = T("the streaming docs: Claude 4.6 and later models", 26, DIM).shift(DOWN * 0.4)
        hv = VGroup(Rectangle(width=3.0, height=0.5, color=GREEN, fill_opacity=0.6, stroke_width=0), Rectangle(width=3.0, height=0.5, color=VIOLET, fill_opacity=0.6, stroke_width=0)).arrange(RIGHT, buff=0).shift(DOWN * 1.5)
        hl = VGroup(T("first half: kept", 24, GREEN).next_to(hv[0], DOWN, buff=0.2), T("the rest: new", 24, VIOLET).next_to(hv[1], DOWN, buff=0.2))
        self.go(s, 1, FadeIn(dc), rt=0.4)
        self.mid(s, 1, 0.4, FadeIn(hv[0]), FadeIn(hl[0]), rt=0.4)
        self.mid(s, 1, 0.65, GrowFromEdge(hv[1], LEFT), FadeIn(hl[1]), rt=0.5)
        self.close(s)

        # 7 · Retry some calls whole
        s = "whole"; self.title(7, "Retry some calls whole")
        bl = VGroup(VGroup(node("tool-use block", GOLD, w=3.2), T("a request to run a function", 24, DIM)).arrange(DOWN, buff=0.25),
                    VGroup(node("thinking block", VIOLET, w=3.2), T("the reasoning of the model", 24, DIM)).arrange(DOWN, buff=0.25)).arrange(RIGHT, buff=1.4).shift(UP * 0.8)
        hd = T("these come back only whole", 28, RED).next_to(bl, UP, buff=0.5)
        self.go(s, 0, FadeIn(hd), rt=0.4)
        self.mid(s, 0, 0.35, FadeIn(bl[0]), rt=0.4)
        self.mid(s, 0, 0.7, FadeIn(bl[1]), rt=0.4)
        rw = T("one in flight: retry the whole call", 32, GOLD).shift(DOWN * 1.8)
        self.go(s, 1, Write(rw), rt=0.6)
        self.close(s)

        # 8 · What the client does
        s = "client"; self.title(8, "What the client does")
        sc = RoundedRectangle(corner_radius=0.15, width=6.0, height=1.8, color=DIM, stroke_width=2).shift(UP * 1.3 + LEFT * 1.5)
        tx = T("partial text stays on screen...", 26, INK).move_to(sc).shift(UP * 0.3)
        btn = node("retry", GOLD, w=1.6, h=0.6, size=24).next_to(sc, RIGHT, buff=0.4)
        self.go(s, 0, Create(sc), FadeIn(tx), rt=0.5)
        self.mid(s, 0, 0.3, FadeIn(btn), rt=0.4)
        ex = T("a script exits with code 1: a failure never looks like a success", 26, RED).shift(DOWN * 0.4)
        self.mid(s, 0, 0.6, FadeIn(ex), rt=0.4)
        rid = T("log the request ID of every Claude response, next to your own", 28, GREEN).shift(DOWN * 1.6)
        self.go(s, 1, FadeIn(rid), rt=0.5)
        self.close(s)

        # 9 · Retry, resume, stop
        s = "moral"; self.title(9, "Retry, resume, stop")
        r = VGroup(T("retry with backoff: rate limits, busy errors, server errors", 28, GOLD),
                   T("resume plain text; retry tool calls whole", 28, GREEN),
                   T("stop on a 413 or a spend cap", 28, RED)).arrange(DOWN, buff=0.35).shift(UP * 0.8)
        self.go(s, 0, FadeIn(r[0]), rt=0.4)
        self.mid(s, 0, 0.45, FadeIn(r[1]), rt=0.4)
        self.mid(s, 0, 0.75, FadeIn(r[2]), rt=0.4)
        nx = T("Next: who owns the retries, and the Quarkus version", 28, VIOLET).to_edge(DOWN, buff=0.5)
        self.fin(s, 1, FadeIn(nx), rt=0.5)
        self.close(s)
