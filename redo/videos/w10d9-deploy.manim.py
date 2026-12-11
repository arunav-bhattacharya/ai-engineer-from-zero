"""3Blue1Brown-style twin of "Deploy with no traffic, prove it, roll back" (w10d9-deploy), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
Facts: a candidate revision with no traffic and its own URL, the smoke script, traffic moves, rollback without new
health checks; Cloud Run runs linux/amd64 only; pin packages, image digest and model IDs; offline, shadow, canary.
render: TIMELINE=.../w10d9-deploy.timeline.json manim -r 2560,1440 --fps 30 w10d9-deploy.manim.py DeployProve"""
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


class DeployProve(Scene):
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
        # 1 · Before users see it
        s = "ask"; self.title(1, "Before users see it")
        mg = node("merge to main", GREEN, w=3.0).shift(LEFT * 3.6 + UP * 0.8)
        rl = node("release", BLUE, w=2.4).shift(RIGHT * 0.4 + UP * 0.8)
        us = node("users", GOLD, w=2.0).shift(RIGHT * 4.4 + UP * 0.8)
        self.go(s, 0, FadeIn(mg), FadeIn(rl), GrowArrow(link(mg, rl)), rt=0.6)
        self.mid(s, 0, 0.3, FadeIn(us), GrowArrow(link(rl, us)), rt=0.5)
        q = T("Does the new version work before users see it?", 30, GOLD).shift(DOWN * 1.2)
        self.mid(s, 0, 0.6, FadeIn(q), rt=0.4)
        self.close(s)

        # 2 · A test drive on a private track
        s = "car"; self.title(2, "A test drive on a private track")
        cr = VGroup(T("private track", 28, INK), T("test drive", 28, INK), T("old car in the garage", 28, INK)).arrange(DOWN, buff=0.5, aligned_edge=RIGHT)
        mp = VGroup(T("a revision with no traffic", 28, BLUE), T("the smoke script", 28, GREEN), T("the old revision", 28, GOLD))
        for m, c in zip(mp, cr): m.next_to(c, RIGHT, buff=2.0)
        for m in mp: m.align_to(mp[0], LEFT)
        VGroup(cr, mp).move_to(DOWN * 0.2)
        self.go(s, 0, FadeIn(cr[0]), FadeIn(cr[1]), rt=0.5)
        self.mid(s, 0, 0.6, FadeIn(cr[2]), rt=0.4)
        ar = VGroup(*[Arrow(c.get_right(), m.get_left(), buff=0.3, color=DIM, stroke_width=3, max_tip_length_to_length_ratio=0.12) for c, m in zip(cr, mp)])
        for k, f in enumerate([0.12, 0.4, 0.7]):
            self.mid(s, 1, f, GrowArrow(ar[k]), FadeIn(mp[k]), rt=0.4)
        self.close(s)

        # 3 · Index and image
        s = "build"; self.title(3, "Index and image")
        ix = node("search index: OpenAI embeddings", BLUE, w=5.4).shift(UP * 1.8)
        wh = T("no Ollama in the service; the index must match the model it searches with", 24, DIM).next_to(ix, DOWN, buff=0.25)
        self.go(s, 0, FadeIn(ix), rt=0.5)
        self.mid(s, 0, 0.45, FadeIn(wh), rt=0.4)
        im = node("image, tagged with the commit ID", GOLD, w=5.2).shift(LEFT * 2.6 + DOWN * 1.0)
        rg = VGroup(node("registry 1", VIOLET, w=2.4), node("registry 2", VIOLET, w=2.4)).arrange(DOWN, buff=0.3).shift(RIGHT * 4.0 + DOWN * 1.0)
        self.go(s, 1, FadeIn(im), rt=0.5)
        self.mid(s, 1, 0.5, FadeIn(rg), GrowArrow(link(im, rg[0])), GrowArrow(link(im, rg[1])), rt=0.6)
        self.close(s)

        # 4 · No traffic, then all traffic
        s = "candidate"; self.title(4, "No traffic, then all traffic")
        old = node("old revision", GOLD, w=2.8).shift(LEFT * 2.6 + UP * 1.6)
        new = node("candidate: 0% traffic", GREEN, w=3.8).shift(RIGHT * 2.8 + UP * 1.6)
        us = node("users", BLUE, w=2.0).shift(LEFT * 2.6 + DOWN * 0.4)
        a1 = Arrow(us.get_top(), old.get_bottom(), buff=0.12, color=DIM, stroke_width=3)
        self.go(s, 0, FadeIn(old), FadeIn(us), GrowArrow(a1), rt=0.5)
        self.mid(s, 0, 0.3, FadeIn(new), rt=0.5)
        cu = T("its own URL", 24, DIM).next_to(new, UP, buff=0.2)
        self.mid(s, 0, 0.55, FadeIn(cu), rt=0.4)
        sm = node("smoke: a known fact, an off-topic question", VIOLET, w=6.0).shift(RIGHT * 2.0 + DOWN * 1.6)
        self.go(s, 1, FadeIn(sm), rt=0.5)
        a2 = Arrow(us.get_right(), new.get_bottom() + LEFT * 0.6, buff=0.12, color=GREEN, stroke_width=3)
        self.mid(s, 1, 0.5, FadeOut(a1), GrowArrow(a2), new.animate.set_stroke(GREEN), rt=0.7)
        rb = T("the live check fails? traffic goes back to the old revision", 26, RED).to_edge(DOWN, buff=0.35)
        self.go(s, 2, FadeIn(rb), rt=0.5)
        self.close(s)

        # 5 · Two cautions
        s = "caution"; self.title(5, "Two cautions")
        g = T("Does a rollback run the health checks again? Make a guess.", 30, VIOLET).shift(UP * 2.2)
        self.go(s, 0, FadeIn(g), rt=0.5)
        r = VGroup(T("No. A rollback moves traffic at once, without new health checks.", 28, RED),
                   T("After a split, later deploys keep the split,", 28, GOLD), T("until you send all traffic to the latest revision.", 28, GOLD)).arrange(DOWN, buff=0.25).shift(UP * 0.2)
        self.go(s, 1, FadeIn(r[0]), rt=0.5)
        self.mid(s, 1, 0.5, FadeIn(r[1:]), rt=0.5)
        hb = T("create the service by hand first: the first rollback needs an old revision", 26, GREEN).shift(DOWN * 1.8)
        self.go(s, 2, FadeIn(hb), rt=0.5)
        self.close(s)

        # 6 · One Mac trap
        s = "mac"; self.title(6, "One Mac trap")
        cr = node("Cloud Run: linux/amd64 only", BLUE, w=4.6).shift(RIGHT * 3.0 + UP * 1.2)
        mc = node("docker build on an M2 Mac: ARM", RED, w=5.0).shift(LEFT * 3.0 + UP * 1.2)
        self.go(s, 0, FadeIn(cr), rt=0.5)
        self.mid(s, 0, 0.45, FadeIn(mc), rt=0.5)
        x = T("rejected", 30, RED).shift(UP * 0.0)
        self.mid(s, 0, 0.75, FadeIn(x), rt=0.4)
        fx = VGroup(T("the workflow sets the platform", 28, GREEN), T("by hand: the same platform for docker buildx", 28, GREEN)).arrange(DOWN, buff=0.25).shift(DOWN * 1.6)
        self.go(s, 1, FadeIn(fx), rt=0.5)
        self.close(s)

        # 7 · Pin every layer
        s = "pin"; self.title(7, "Pin every layer")
        hd = T("test what you ship: pin every layer", 30, GOLD).shift(UP * 2.4)
        ly = VGroup(*[VGroup(node(a, c, w=3.0), T(b, 26, INK)).arrange(RIGHT, buff=0.5) for a, b, c in [
            ("packages", "the lock file", BLUE), ("image", "commit ID tag, then a digest: the exact image", VIOLET), ("model", "a model ID: one snapshot from 4.6 on", GOLD)]]).arrange(DOWN, buff=0.35, aligned_edge=LEFT).shift(UP * 0.2)
        self.go(s, 0, FadeIn(hd), rt=0.5)
        self.mid(s, 0, 0.3, FadeIn(ly[0]), rt=0.4)
        self.mid(s, 0, 0.6, FadeIn(ly[1]), rt=0.4)
        self.go(s, 1, FadeIn(ly[2]), rt=0.4)
        dr = T("a model can still drift a little; the nightly run notices", 26, RED).shift(DOWN * 2.0)
        self.mid(s, 1, 0.6, FadeIn(dr), rt=0.4)
        self.close(s)

        # 8 · Roll out new models slowly
        s = "rollout"; self.title(8, "Roll out new models slowly")
        st = VGroup(VGroup(node("offline", BLUE, w=2.4), T("full suite, holdout set", 22, DIM)).arrange(DOWN, buff=0.2),
                    VGroup(node("shadow", VIOLET, w=2.4), T("answers a copy; users see old", 22, DIM)).arrange(DOWN, buff=0.2),
                    VGroup(node("canary", GOLD, w=2.4), T("a small share, such as 10%", 22, DIM)).arrange(DOWN, buff=0.2),
                    VGroup(node("all traffic", GREEN, w=2.6), T("or roll back", 22, RED)).arrange(DOWN, buff=0.2)).arrange(RIGHT, buff=0.5).shift(UP * 0.6)
        self.go(s, 0, FadeIn(st[0]), rt=0.5)
        self.go(s, 1, FadeIn(st[1]), rt=0.5)
        self.mid(s, 1, 0.55, FadeIn(st[2]), rt=0.5)
        wt = T("watch thumbs, stops, errors and cost", 28, GOLD).shift(DOWN * 1.6)
        self.go(s, 2, FadeIn(wt), rt=0.4)
        self.mid(s, 2, 0.5, FadeIn(st[3]), rt=0.5)
        self.close(s)

        # 9 · Deploy, prove, roll back
        s = "moral"; self.title(9, "Deploy, prove, roll back")
        ch = VGroup(node("deploy, no traffic", BLUE, w=3.4), node("prove it", GREEN, w=2.4), node("move traffic", GOLD, w=2.8)).arrange(RIGHT, buff=0.7).shift(UP * 1.2)
        self.go(s, 0, FadeIn(ch[0]), rt=0.4)
        self.mid(s, 0, 0.2, GrowArrow(link(ch[0], ch[1])), FadeIn(ch[1]), rt=0.4)
        self.mid(s, 0, 0.35, GrowArrow(link(ch[1], ch[2])), FadeIn(ch[2]), rt=0.4)
        kp = T("keep the old revision; pin every layer; roll out new models slowly", 28, INK).shift(DOWN * 0.4)
        self.mid(s, 0, 0.55, FadeIn(kp), rt=0.5)
        nx = T("Next, in User feedback: what users tell you, and what they do", 28, VIOLET).to_edge(DOWN, buff=0.5)
        self.fin(s, 1, FadeIn(nx), rt=0.5)
        self.close(s)
