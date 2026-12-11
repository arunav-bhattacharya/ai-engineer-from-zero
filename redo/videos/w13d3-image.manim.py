"""3Blue1Brown-style twin of "A small image with no secrets in it" (w13d3-image), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
Facts: an image keeps every ARG and ENV value; two stages, pinned base, four-path ignore file, no root; a secret mount;
GitGuardian: about 29 million new secrets in 2025, 64% of keys valid in 2022 still work; Hadolint line 4; amd64.
render: TIMELINE=.../w13d3-image.timeline.json manim -r 2560,1440 --fps 30 w13d3-image.manim.py SmallImage"""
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


class SmallImage(Scene):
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
        # 1 · One ENV line
        s = "pickup"; self.title(1, "One ENV line")
        fd = node("front door works", GREEN, w=3.2).shift(LEFT * 2.6 + UP * 2.0)
        bx = node("the box that ships it", BLUE, w=3.8).shift(RIGHT * 2.6 + UP * 2.0)
        self.go(s, 0, FadeIn(fd), FadeIn(bx), GrowArrow(link(fd, bx)), rt=0.6)
        c1 = VGroup(T("commit 1:", 26, DIM), T("ENV ANTHROPIC_API_KEY=...", 28, RED)).arrange(RIGHT, buff=0.3)
        c2 = VGroup(T("commit 2:", 26, DIM), T("line removed", 28, GREEN)).arrange(RIGHT, buff=0.3)
        cm = VGroup(c1, c2).arrange(DOWN, buff=0.3, aligned_edge=LEFT).shift(DOWN * 0.1)
        self.go(s, 1, FadeIn(c1), rt=0.4)
        self.mid(s, 1, 0.45, FadeIn(c2), rt=0.4)
        q = T("Is the key safe now?", 30, VIOLET).shift(DOWN * 1.6)
        self.mid(s, 1, 0.7, FadeIn(q), rt=0.4)
        self.close(s)

        # 2 · A JAR with its JDK
        s = "jar"; self.title(2, "A JAR with its JDK")
        jr = VGroup(node("JAR + signature", GOLD, w=3.2), node("exact JDK", BLUE, w=2.6)).arrange(RIGHT, buff=0.4).shift(UP * 2.0)
        on = T("one artifact, the same everywhere", 26, DIM).next_to(jr, DOWN, buff=0.3)
        self.go(s, 0, FadeIn(jr), rt=0.5)
        self.mid(s, 0, 0.6, FadeIn(on), rt=0.4)
        mp = T("JAR = your code;  JDK = base image;  signature = the pinned version", 26, GOLD).shift(DOWN * 0.1)
        self.go(s, 1, FadeIn(mp), rt=0.5)
        br = VGroup(T("the picture breaks at secrets", 28, RED), T("an image keeps every ARG and ENV value inside it", 28, INK)).arrange(DOWN, buff=0.25).shift(DOWN * 1.7)
        self.go(s, 2, FadeIn(br[0]), rt=0.4)
        self.mid(s, 2, 0.55, FadeIn(br[1]), rt=0.4)
        self.close(s)

        # 3 · Two stages
        s = "stages"; self.title(3, "Two stages")
        pb = T("treat the image as public; build it small", 28, GOLD).shift(UP * 2.5)
        st = VGroup(node("stage 1: build the search index", VIOLET, w=5.0), node("stage 2: run the app", GREEN, w=3.8)).arrange(RIGHT, buff=0.8).shift(UP * 1.2)
        self.go(s, 0, FadeIn(pb), rt=0.4)
        self.mid(s, 0, 0.45, FadeIn(st[0]), rt=0.4)
        self.mid(s, 0, 0.7, GrowArrow(link(st[0], st[1])), FadeIn(st[1]), rt=0.5)
        rl = VGroup(T("build tools never ship", 26, INK), T("the base image is pinned: tags such as latest move", 26, INK),
                    T("the ignore file lets in four paths: no .env, no .git", 26, INK), T("the app runs as a user without root rights", 26, GREEN)).arrange(DOWN, buff=0.22, aligned_edge=LEFT).shift(DOWN * 1.0)
        self.go(s, 1, FadeIn(rl[0]), rt=0.4)
        self.mid(s, 1, 0.45, FadeIn(rl[1]), rt=0.4)
        self.go(s, 2, FadeIn(rl[2]), rt=0.4)
        self.mid(s, 2, 0.6, FadeIn(rl[3]), rt=0.4)
        self.close(s)

        # 4 · A secret mount
        s = "mount"; self.title(4, "A secret mount")
        k = node("key", GOLD, w=1.8).shift(LEFT * 4.0 + UP * 1.4)
        ins = node("one instruction", BLUE, w=3.2).shift(UP * 1.4)
        self.go(s, 0, FadeIn(k), FadeIn(ins), GrowArrow(link(k, ins)), rt=0.6)
        ix = T("the index step: your OpenAI key embeds the docs", 26, INK).shift(UP * 0.1)
        fi = node("final image: no key", GREEN, w=3.6).shift(RIGHT * 4.0 + UP * 1.4)
        self.go(s, 1, FadeIn(ix), rt=0.4)
        self.mid(s, 1, 0.5, FadeIn(fi), GrowArrow(link(ins, fi)), rt=0.5)
        rt_ = T("at run time: environment variables from the secret store of the host", 26, VIOLET).shift(DOWN * 1.6)
        self.go(s, 2, FadeIn(rt_), rt=0.5)
        self.close(s)

        # 5 · How long is a leak dangerous?
        s = "leaks"; self.title(5, "How long is a leak dangerous?")
        g = T("How long does a key stay dangerous after a leak? Make a guess.", 28, VIOLET).shift(UP * 2.3)
        self.go(s, 0, FadeIn(g), rt=0.5)
        nums = VGroup(VGroup(T("about 29 million", 40, RED), T("new secrets on public GitHub in 2025", 24, DIM)).arrange(DOWN, buff=0.2),
                      VGroup(T("64%", 40, RED), T("of keys valid in 2022 still work four years later", 24, DIM)).arrange(DOWN, buff=0.2)).arrange(RIGHT, buff=1.0).shift(UP * 0.4)
        src = T("a GitGuardian study", 24, DIM).next_to(nums, DOWN, buff=0.3)
        self.go(s, 1, FadeIn(nums[0]), FadeIn(src), rt=0.5)
        self.mid(s, 1, 0.5, FadeIn(nums[1]), rt=0.5)
        rot = T("dangerous until you rotate: make a new key, cancel the old one", 28, GOLD).shift(DOWN * 1.9)
        self.go(s, 2, FadeIn(rot), rt=0.5)
        self.close(s)

        # 6 · Lint the leaky file
        s = "lint"; self.title(6, "Lint the leaky file")
        df = VGroup(*[VGroup(T(str(i + 1), 24, DIM), Rectangle(width=5.0, height=0.36, stroke_width=0, fill_opacity=0.5, fill_color=RED if i == 3 else DIM)).arrange(RIGHT, buff=0.3) for i in range(5)]).arrange(DOWN, buff=0.14, aligned_edge=LEFT).shift(LEFT * 3.2 + UP * 0.9)
        hl = T("Hadolint: five warnings, one per line", 26, DIM).next_to(df, UP, buff=0.3)
        self.go(s, 0, FadeIn(hl), FadeIn(df), rt=0.6)
        l4 = T("line 4: the ENV line with the key", 26, RED).shift(RIGHT * 3.0 + UP * 1.4)
        self.mid(s, 0, 0.65, FadeIn(l4), Indicate(df[3], color=RED), rt=0.6)
        ev = VGroup(T("inside every image, and the git history", 24, INK), T("removing the line undoes neither", 24, INK), T("rotate first, then fix the file", 26, GOLD)).arrange(DOWN, buff=0.18).shift(RIGHT * 3.0 + UP * 0.1)
        self.go(s, 1, FadeIn(ev[0]), rt=0.4)
        self.mid(s, 1, 0.4, FadeIn(ev[1]), rt=0.4)
        self.mid(s, 1, 0.7, FadeIn(ev[2]), rt=0.4)
        ms = VGroup(T("the linter flags line 4 by the variable name; a key in a config file passes", 24, DIM), T("so the ship check scans every file that git tracks", 26, GREEN)).arrange(DOWN, buff=0.2).shift(DOWN * 1.9)
        self.go(s, 2, FadeIn(ms[0]), rt=0.4)
        self.mid(s, 2, 0.6, FadeIn(ms[1]), rt=0.4)
        self.close(s)

        # 7 · One Mac trap
        s = "mac"; self.title(7, "One Mac trap")
        m2 = node("M2 builds arm64", GOLD, w=3.4).shift(LEFT * 3.2 + UP * 0.8)
        cr = node("Cloud Run: linux/amd64 only", BLUE, w=4.6).shift(RIGHT * 2.8 + UP * 0.8)
        self.go(s, 0, FadeIn(cr), rt=0.4)
        self.mid(s, 0, 0.45, FadeIn(m2), rt=0.4)
        bx = T("build with buildx and the platform flag", 30, GREEN).shift(DOWN * 1.0)
        self.go(s, 1, FadeIn(bx), rt=0.5)
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        a = T("Safe after the commit? No: old images and git history hold it. Rotate.", 28, RED).shift(UP * 2.0)
        self.go(s, 0, FadeIn(a), rt=0.5)
        r = VGroup(T("one small linux/amd64 image: pinned base, no root", 28, GOLD), T("every key stays out of ARG and ENV", 28, GREEN)).arrange(DOWN, buff=0.3).shift(UP * 0.3)
        self.go(s, 1, FadeIn(r[0]), rt=0.4)
        self.mid(s, 1, 0.55, FadeIn(r[1]), rt=0.4)
        nx = T("Next: the hosts and their free tiers, then deploy and prove it from outside", 26, VIOLET).to_edge(DOWN, buff=0.5)
        self.fin(s, 2, FadeIn(nx), rt=0.5)
        self.close(s)
