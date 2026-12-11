"""3Blue1Brown-style twin of "Free hosting changed; deploy, then prove it from outside" (w13d3-deploy), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
Facts: host free tiers as the lesson lists them; Cloud Run scales to zero (cold start); gcp_setup and deploy.sh;
max instances 1 keeps the in-memory rate limit whole; smoke.py checks the live URL; a spend limit per provider.
render: TIMELINE=.../w13d3-deploy.timeline.json manim -r 2560,1440 --fps 30 w13d3-deploy.manim.py DeployOutside"""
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


class DeployOutside(Scene):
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
        # 1 · Free, no card?
        s = "pickup"; self.title(1, "Free, no card?")
        im = node("image: no secrets", GREEN, w=3.4).shift(LEFT * 2.6 + UP * 1.6)
        hs = node("a host", BLUE, w=2.2).shift(RIGHT * 2.6 + UP * 1.6)
        self.go(s, 0, FadeIn(im), FadeIn(hs), GrowArrow(link(im, hs)), rt=0.6)
        q = T("``Deploy for free, no card needed.'' Does that still hold?", 30, VIOLET).shift(DOWN * 0.6)
        self.go(s, 1, FadeIn(q), rt=0.5)
        self.close(s)

        # 2 · The hosts today
        s = "hosts"; self.title(2, "The hosts today")
        hd = T("read the pages of the hosts themselves", 26, DIM).shift(UP * 2.5)
        hs = VGroup(*[VGroup(T(a, 28, c), T(b, 26, INK)).arrange(RIGHT, buff=0.5) for a, b, c in [
            ("Cloud Run", "a monthly free tier, but a billing account", BLUE),
            ("Render", "free web service; sleeps after 15 idle minutes, about a minute to wake", GOLD),
            ("Fly.io", "$1 of credit with no card; $5 a month with a card", VIOLET),
            ("Hugging Face", "a Docker Space needs a paid plan", RED),
            ("Railway", "a 30 day trial", RED)]])
        hs.arrange(DOWN, buff=0.3, aligned_edge=LEFT).shift(DOWN * 0.2)
        self.go(s, 0, FadeIn(hd), FadeIn(hs[0]), rt=0.5)
        self.go(s, 1, FadeIn(hs[1]), rt=0.4)
        self.go(s, 2, FadeIn(hs[2]), rt=0.4)
        self.mid(s, 2, 0.5, FadeIn(hs[3]), rt=0.4)
        self.mid(s, 2, 0.75, FadeIn(hs[4]), rt=0.4)
        self.close(s)

        # 3 · A bell on the counter
        s = "bell"; self.title(3, "A bell on the counter")
        cu = node("customer rings", BLUE, w=3.0).shift(LEFT * 4.9 + UP * 1.4)
        sh = node("shop, no clerk in front", GOLD, w=4.0).shift(LEFT * 0.4 + UP * 1.4)
        ck = node("clerk in the back", DIM, w=3.2).shift(RIGHT * 4.3 + UP * 1.4)
        self.go(s, 0, FadeIn(cu), FadeIn(sh), GrowArrow(link(cu, sh)), rt=0.6)
        self.mid(s, 0, 0.5, FadeIn(ck), rt=0.4)
        wk = T("waits while the clerk walks over", 26, RED).next_to(sh, DOWN, buff=0.35)
        self.mid(s, 0, 0.8, FadeIn(wk), rt=0.4)
        mp = VGroup(T("shop = the service;  clerk in the back = an instance that does not run", 26, GOLD),
                    T("the walk over = a cold start: the first request after a quiet spell waits", 26, RED)).arrange(DOWN, buff=0.25).shift(DOWN * 1.6)
        self.go(s, 1, FadeIn(mp[0]), rt=0.4)
        self.mid(s, 1, 0.5, FadeIn(mp[1]), rt=0.4)
        self.close(s)

        # 4 · Two scripts
        s = "setup"; self.title(4, "Two scripts")
        kc = node("Keychain", GOLD, w=2.4).shift(LEFT * 4.4 + UP * 1.6)
        sm = node("Secret Manager", VIOLET, w=3.2).shift(UP * 1.6)
        sa = node("service account: reads secrets only", GREEN, w=5.0).shift(RIGHT * 1.6 + UP * 0.2)
        g1 = T("GCP setup, once: through a pipe, no key touches a file", 24, DIM).next_to(VGroup(kc, sm), UP, buff=0.3)
        self.go(s, 0, FadeIn(kc), FadeIn(sm), GrowArrow(link(kc, sm)), FadeIn(g1), rt=0.7)
        self.go(s, 1, FadeIn(sa), rt=0.5)
        dp = VGroup(*[node(t, BLUE, w=2.8, h=0.7, size=24) for t in ["build amd64", "push", "deploy"]]).arrange(RIGHT, buff=0.5).shift(DOWN * 1.4)
        dl = T("deploy.sh; secrets are added when an instance starts", 24, DIM).next_to(dp, DOWN, buff=0.3)
        self.go(s, 2, LaggedStart(*[FadeIn(x) for x in dp], lag_ratio=0.3), rt=0.9)
        self.mid(s, 2, 0.6, FadeIn(dl), rt=0.4)
        self.close(s)

        # 5 · Why one instance?
        s = "maxone"; self.title(5, "Why one instance?")
        mx = node("max instances: 1", GOLD, w=3.4).shift(UP * 1.8)
        g = T("Why only one instance? Make a guess.", 30, VIOLET).shift(UP * 0.5)
        self.go(s, 0, FadeIn(mx), rt=0.4)
        self.mid(s, 0, 0.35, FadeIn(g), rt=0.4)
        a = VGroup(T("the rate limit lives in memory, in one process", 28, INK), T("one instance: the limit covers every visitor, and the bill has a ceiling", 26, GREEN)).arrange(DOWN, buff=0.3).shift(DOWN * 1.2)
        self.go(s, 1, FadeIn(a[0]), rt=0.4)
        self.mid(s, 1, 0.45, FadeIn(a[1]), rt=0.4)
        self.close(s)

        # 6 · Smoke test
        s = "smoke"; self.title(6, "Smoke test")
        sp = node("smoke.py: the live URL, as a visitor", VIOLET, w=5.4).shift(UP * 2.3)
        self.go(s, 0, FadeIn(sp), rt=0.4)
        ck = VGroup(*[VGroup(T(a, 26, INK), T(b, 26, c)).arrange(RIGHT, buff=0.4) for a, b, c in [
            ("health", "time of the first response: slow means a cold start", GOLD),
            ("policy answer", "cites a doc", GREEN), ("payment", "waits for approval", GREEN), ("injection", "gets no payment", GREEN),
            ("huge input", "422", RED), ("no passcode", "401", RED)]]).arrange(DOWN, buff=0.2, aligned_edge=LEFT).shift(DOWN * 0.4)
        self.mid(s, 0, 0.3, FadeIn(ck[0]), rt=0.4)
        self.go(s, 1, FadeIn(ck[1]), rt=0.3)
        self.mid(s, 1, 0.35, FadeIn(ck[2]), rt=0.3)
        self.mid(s, 1, 0.65, FadeIn(ck[3]), rt=0.3)
        self.go(s, 2, FadeIn(ck[4]), rt=0.3)
        self.mid(s, 2, 0.4, FadeIn(ck[5]), rt=0.3)
        self.close(s)

        # 7 · From outside
        s = "outside"; self.title(7, "From outside")
        mc = VGroup(node("your Mac", DIM, w=2.6), T("Ollama, the Keychain", 24, DIM)).arrange(DOWN, buff=0.25).shift(LEFT * 3.2 + UP * 1.0)
        lv = VGroup(node("the live service", BLUE, w=3.2), T("models over the network, Secret Manager, cold starts", 24, INK)).arrange(DOWN, buff=0.25).shift(RIGHT * 2.8 + UP * 1.0)
        self.go(s, 0, FadeIn(mc), rt=0.4)
        self.mid(s, 0, 0.4, FadeIn(lv), rt=0.5)
        r = VGroup(T("only a check from outside sees the real setup", 28, GOLD), T("The smoke test is the eval of the deploy.", 30, GREEN)).arrange(DOWN, buff=0.3).shift(DOWN * 1.4)
        self.go(s, 1, FadeIn(r[0]), rt=0.4)
        self.mid(s, 1, 0.5, FadeIn(r[1]), rt=0.4)
        self.close(s)

        # 8 · Two habits
        s = "guard"; self.title(8, "Two habits")
        h = VGroup(T("before you share the URL: a spend limit with each model provider", 28, GOLD), T("do every step by hand once", 28, GREEN)).arrange(DOWN, buff=0.5).shift(UP * 0.4)
        self.go(s, 0, FadeIn(h[0]), rt=0.5)
        self.go(s, 1, FadeIn(h[1]), rt=0.5)
        self.close(s)

        # 9 · The moral
        s = "moral"; self.title(9, "The moral")
        a = T("Free with no card? On most hosts, no. Read their own pages.", 28, RED).shift(UP * 2.0)
        self.go(s, 0, FadeIn(a), rt=0.5)
        r = VGroup(T("one image, no keys inside; the host adds secrets at run time", 28, GOLD), T("a smoke test from outside after every deploy", 28, GREEN)).arrange(DOWN, buff=0.3).shift(UP * 0.2)
        self.go(s, 1, FadeIn(r[0]), rt=0.5)
        self.mid(s, 1, 0.55, FadeIn(r[1]), rt=0.4)
        nx = T("Next, in Write the README: a stranger judges the project in about a minute", 26, VIOLET).to_edge(DOWN, buff=0.5)
        self.fin(s, 2, FadeIn(nx), rt=0.5)
        self.close(s)
