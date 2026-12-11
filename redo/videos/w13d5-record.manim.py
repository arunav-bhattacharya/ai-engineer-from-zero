"""3Blue1Brown-style twin of "Record it, check it, and plan the live demo" (w13d5-record), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
Facts: VHS, Shift Command 5, OBS Studio, Loom (25 videos up to 5 minutes free); GitHub 10 MB limits; what a
recording keeps; the preflight catches a key line and a 12 MB GIF; a runbook; show the trace on a failure.
render: TIMELINE=.../w13d5-record.timeline.json manim -r 2560,1440 --fps 30 w13d5-record.manim.py RecordDemo"""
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


class RecordDemo(Scene):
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
        # 1 · The helper hangs
        s = "pickup"; self.title(1, "The helper hangs")
        tp = node("the tape writes the GIF", GREEN, w=4.0).shift(LEFT * 2.8 + UP * 2.0)
        nx = node("walkthrough, check, live demo", BLUE, w=4.8).shift(RIGHT * 2.8 + UP * 2.0)
        self.go(s, 0, FadeIn(tp), FadeIn(nx), GrowArrow(link(tp, nx)), rt=0.6)
        iv = node("the interview: the live helper hangs mid-question", RED, w=7.0).shift(DOWN * 0.1)
        q = T("Is the demo lost?", 30, VIOLET).shift(DOWN * 1.5)
        self.go(s, 1, FadeIn(iv), rt=0.5)
        self.mid(s, 1, 0.55, FadeIn(q), rt=0.4)
        self.close(s)

        # 2 · Pick the tool
        s = "tools"; self.title(2, "Pick the tool")
        tl = VGroup(*[VGroup(T(a, 28, c), T(b, 24, INK)).arrange(DOWN, buff=0.15) for a, b, c in [
            ("VHS", "the terminal GIF from the tape", GREEN), ("Shift Command 5", "the screen and your voice", BLUE),
            ("OBS Studio", "free on all three desktop systems", VIOLET), ("Loom", "fastest link; free: 25 videos, up to 5 min", GOLD)]]).arrange_in_grid(2, 2, buff=(1.0, 0.6)).shift(UP * 0.7)
        self.go(s, 0, FadeIn(tl[0]), rt=0.4)
        self.mid(s, 0, 0.5, FadeIn(tl[1]), rt=0.4)
        self.go(s, 1, FadeIn(tl[2]), rt=0.4)
        self.mid(s, 1, 0.45, FadeIn(tl[3]), rt=0.4)
        rd = T("README: the GIF at the top, a two minute walkthrough linked under it", 26, GOLD).shift(DOWN * 2.0)
        self.go(s, 2, FadeIn(rd), rt=0.5)
        self.close(s)

        # 3 · Ten megabytes
        s = "size"; self.title(3, "Ten megabytes")
        lm = VGroup(node("GIF: up to 10 MB", GREEN, w=3.6), node("video: up to 10 MB (free plans)", BLUE, w=5.0)).arrange(RIGHT, buff=0.6).shift(UP * 1.4)
        self.go(s, 0, FadeIn(lm), rt=0.6)
        un = T("plays inside a README? the page does not say", 26, DIM).shift(DOWN * 0.1)
        pl = T("so the GIF goes in the README; the video goes behind a link", 28, GOLD).shift(DOWN * 1.3)
        self.go(s, 1, FadeIn(un), rt=0.4)
        self.mid(s, 1, 0.5, FadeIn(pl), rt=0.4)
        self.close(s)

        # 4 · What a recording keeps
        s = "privacy"; self.title(4, "What a recording keeps")
        hd = T("a recording keeps everything on screen", 28, DIM).shift(UP * 2.5)
        it = VGroup(*[T(t, 26, c) for t, c in [("an env command that prints a key", RED), ("an open .env file", RED), ("notifications with real names", RED),
                    ("anything from your employer", RED), ("real card numbers", RED), ("the public Stripe test card: fine", GREEN)]]).arrange(DOWN, buff=0.22, aligned_edge=LEFT).shift(DOWN * 0.2)
        self.go(s, 0, FadeIn(hd), FadeIn(it[0]), rt=0.4)
        self.mid(s, 0, 0.55, FadeIn(it[1]), rt=0.4)
        self.go(s, 1, FadeIn(it[2]), rt=0.4)
        self.mid(s, 1, 0.3, FadeIn(it[3]), rt=0.4)
        self.mid(s, 1, 0.55, FadeIn(it[4]), rt=0.4)
        self.mid(s, 1, 0.75, FadeIn(it[5]), rt=0.4)
        self.close(s)

        # 5 · The preflight
        s = "preflight"; self.title(5, "The preflight")
        pf = node("preflight: size + scan the tape", VIOLET, w=5.0).shift(UP * 2.2)
        self.go(s, 0, FadeIn(pf), rt=0.4)
        fd = VGroup(node("a key on one tape line", RED, w=4.0), node("a GIF of 12 MB", RED, w=3.4)).arrange(RIGHT, buff=0.6).shift(UP * 0.8)
        self.mid(s, 0, 0.4, FadeIn(fd), rt=0.5)
        g = T("What does the preflight catch? Make a guess.", 28, VIOLET).shift(DOWN * 0.4)
        self.go(s, 1, FadeIn(g), rt=0.4)
        bt = T("Both: delete the line, rotate the key, trim the sleeps, run again", 26, GOLD).shift(DOWN * 1.3)
        self.go(s, 2, FadeIn(bt), rt=0.5)
        px = T("it cannot see pixels: watch every recording once yourself", 26, GREEN).shift(DOWN * 2.3)
        self.go(s, 3, FadeIn(px), rt=0.5)
        self.close(s)

        # 6 · A runbook
        s = "runbook"; self.title(6, "A runbook")
        rb = node("on-call runbook: written before the incident", GOLD, w=6.2).shift(UP * 2.3)
        self.go(s, 0, FadeIn(rb), rt=0.5)
        mp = T("incident = a live failure;  runbook = demo notes;  on call = you", 26, GOLD).shift(UP * 1.2)
        self.go(s, 1, FadeIn(mp), rt=0.5)
        st = VGroup(*[node(t, c, w=3.0, h=0.8, size=22) for t, c in [("reset the fake data", BLUE), ("call health early", BLUE), ("fallback: video tab", GREEN), ("rehearse with a timer", GREEN)]]).arrange(RIGHT, buff=0.3).shift(DOWN * 0.4)
        self.go(s, 2, FadeIn(st[0]), rt=0.4)
        self.mid(s, 2, 0.5, FadeIn(st[1]), rt=0.4)
        self.go(s, 3, FadeIn(st[2]), rt=0.4)
        self.mid(s, 3, 0.6, FadeIn(st[3]), rt=0.4)
        fb = T("screenshots in another tab; a sleeping free host is awake", 24, DIM).shift(DOWN * 1.6)
        self.mid(s, 3, 0.3, FadeIn(fb), rt=0.4)
        self.close(s)

        # 7 · Show the trace
        s = "failure"; self.title(7, "Show the trace")
        k = T("know your trace IDs", 30, GOLD).shift(UP * 2.0)
        self.go(s, 0, FadeIn(k), rt=0.4)
        sy = T("``Let me show you the trace.''", 32, GREEN).shift(UP * 0.7)
        rd = T("read the tree from the root down", 26, INK).next_to(sy, DOWN, buff=0.3)
        self.go(s, 1, FadeIn(sy), rt=0.4)
        self.mid(s, 1, 0.35, FadeIn(rd), rt=0.4)
        bz = VGroup(T("Barry Zhang: think like your agent;", 26, VIOLET), T("look at what the model actually saw", 26, VIOLET)).arrange(DOWN, buff=0.15).shift(DOWN * 1.6)
        self.go(s, 2, FadeIn(bz), rt=0.5)
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        a = T("Not lost: the fallback tab and the trace carry it.", 30, GREEN).shift(UP * 2.0)
        self.go(s, 0, FadeIn(a), rt=0.5)
        r = VGroup(T("script the GIF; keep it under 10 MB", 28, GOLD), T("watch every recording before you upload it", 28, INK), T("plan the live demo like a runbook", 28, INK)).arrange(DOWN, buff=0.25).shift(UP * 0.2)
        self.go(s, 1, FadeIn(r[0]), rt=0.4)
        self.mid(s, 1, 0.35, FadeIn(r[1]), rt=0.4)
        self.mid(s, 1, 0.7, FadeIn(r[2]), rt=0.4)
        nx = T("Next, in Fix what evals found: a price for each failure, then the cheapest fix", 26, VIOLET).to_edge(DOWN, buff=0.5)
        self.fin(s, 2, FadeIn(nx), rt=0.5)
        self.close(s)
