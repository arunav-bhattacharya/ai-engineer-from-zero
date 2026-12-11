"""3Blue1Brown-style twin of "Cost limits and secrets in CI" (w10d9-secrets), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
Facts: free code checks on pull requests, the paid judge at night, timeout and concurrency; a CI workspace with a spend
cap (not the Default Workspace); the judge model is 16 to 19 GB against a 14 GB runner; three secrets rules; OIDC.
render: TIMELINE=.../w10d9-secrets.timeline.json manim -r 2560,1440 --fps 30 w10d9-secrets.manim.py CostSecrets"""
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


class CostSecrets(Scene):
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
        # 1 · Where do limits and keys go?
        s = "ask"; self.title(1, "Where do limits and keys go?")
        jb = node("eval job", BLUE, w=2.6).shift(UP * 1.2)
        pushes = VGroup(*[T("push", 24, DIM) for _ in range(5)]).arrange(RIGHT, buff=0.5).shift(DOWN * 0.2)
        self.go(s, 0, FadeIn(jb), rt=0.4)
        self.mid(s, 0, 0.2, LaggedStart(*[FadeIn(p) for p in pushes], lag_ratio=0.2), rt=0.8)
        q = VGroup(T("Where do the limits go?", 30, GOLD), T("Where do the keys live?", 30, GOLD)).arrange(DOWN, buff=0.25).shift(DOWN * 1.6)
        self.mid(s, 0, 0.55, FadeIn(q), rt=0.4)
        self.close(s)

        # 2 · Limits in more than one place
        s = "limits"; self.title(2, "Limits in more than one place")
        pr = VGroup(node("pull requests", BLUE, w=3.0), T("smoke set, code checks, small local model: free", 26, GREEN)).arrange(RIGHT, buff=0.5).shift(UP * 1.8)
        nt = VGroup(node("at night", VIOLET, w=3.0), T("the paid Claude judge", 26, GOLD)).arrange(RIGHT, buff=0.5).shift(UP * 0.5)
        nt.align_to(pr, LEFT)
        self.go(s, 0, FadeIn(pr[0]), rt=0.4)
        self.mid(s, 0, 0.4, FadeIn(pr[1]), rt=0.4)
        self.go(s, 1, FadeIn(nt), rt=0.5)
        ex = VGroup(T("a timeout stops a stuck job", 28, INK), T("concurrency cancels the older run of a pull request", 28, INK)).arrange(DOWN, buff=0.25).shift(DOWN * 1.5)
        self.mid(s, 1, 0.4, FadeIn(ex[0]), rt=0.4)
        self.mid(s, 1, 0.65, FadeIn(ex[1]), rt=0.4)
        self.close(s)

        # 3 · A fuel card and a key safe
        s = "car"; self.title(3, "A fuel card and a key safe")
        cr = VGroup(T("a fuel card with a monthly limit", 28, INK), T("a key safe", 28, INK), T("the glove box: never", 28, INK)).arrange(DOWN, buff=0.5, aligned_edge=RIGHT)
        mp = VGroup(T("a workspace with a spend cap", 28, GOLD), T("GitHub secrets", 28, GREEN), T("your repo", 28, RED))
        for m, c in zip(mp, cr): m.next_to(c, RIGHT, buff=2.0)
        for m in mp: m.align_to(mp[0], LEFT)
        VGroup(cr, mp).move_to(DOWN * 0.1)
        self.go(s, 0, FadeIn(cr[0]), rt=0.4)
        self.mid(s, 0, 0.55, FadeIn(cr[1:]), rt=0.4)
        ar = VGroup(*[Arrow(c.get_right(), m.get_left(), buff=0.3, color=DIM, stroke_width=3, max_tip_length_to_length_ratio=0.12) for c, m in zip(cr, mp)])
        for k, f in enumerate([0.15, 0.4, 0.7]):
            self.mid(s, 1, f, GrowArrow(ar[k]), FadeIn(mp[k]), rt=0.4)
        self.close(s)

        # 4 · A workspace for CI
        s = "workspace"; self.title(4, "A workspace for CI")
        ws = RoundedRectangle(corner_radius=0.2, width=7.4, height=2.4, color=GOLD, stroke_width=2).shift(UP * 0.8)
        wl = T("Claude workspace: CI", 28, GOLD).next_to(ws, UP, buff=0.2)
        ky = node("nightly key", BLUE, w=2.6).move_to(ws).shift(LEFT * 1.8)
        cp = node("monthly spend cap", GREEN, w=3.0).move_to(ws).shift(RIGHT * 1.7)
        self.go(s, 0, Create(ws), FadeIn(wl), FadeIn(ky), rt=0.6)
        df = T("a workspace: a group of API keys with its own limits", 26, DIM).next_to(ws, DOWN, buff=0.3)
        self.mid(s, 0, 0.5, FadeIn(df), rt=0.4)
        self.go(s, 1, FadeIn(cp), rt=0.4)
        nd = T("the Default Workspace cannot have a spend limit", 28, RED).shift(DOWN * 2.3)
        self.mid(s, 1, 0.6, FadeIn(nd), rt=0.4)
        self.close(s)

        # 5 · Why not the local judge?
        s = "judge"; self.title(5, "Why not the local judge?")
        g = T("Why not the free local judge from LLM as judge? Make a guess.", 30, VIOLET).shift(UP * 2.3)
        self.go(s, 0, FadeIn(g), rt=0.5)
        b, ls, tp = bars([19, 14, 16], ["judge model", "runner disk", "runner memory"], [RED, BLUE, BLUE], unit=0.14, w=1.3, buff=1.4, tops=["16 to 19 GB", "14 GB", "16 GB at most"])
        gg = VGroup(b, ls, tp).shift(DOWN * 0.7)
        self.go(s, 1, LaggedStart(*[GrowFromEdge(x, DOWN) for x in b], lag_ratio=0.3), FadeIn(ls), FadeIn(tp), rt=1.0)
        ng = T("and no GPU", 28, RED).next_to(gg, RIGHT, buff=0.6)
        self.mid(s, 1, 0.7, FadeIn(ng), rt=0.4)
        sm = T("the small models of the bot fit easily: they stay on the runner", 26, GREEN).to_edge(DOWN, buff=0.35)
        self.go(s, 2, FadeIn(sm), rt=0.5)
        self.close(s)

        # 6 · Three rules for secrets
        s = "secrets"; self.title(6, "Three rules for secrets")
        hd = T("keys live in GitHub secrets, encrypted, never in the repo", 28, GREEN).shift(UP * 2.3)
        self.go(s, 0, FadeIn(hd), rt=0.5)
        rl = VGroup(*[VGroup(T(f"<b>{i + 1}</b>", 30, GOLD), T(t, 28, INK)).arrange(RIGHT, buff=0.4) for i, t in enumerate([
            "no secrets for a workflow from a fork: a stranger cannot read your key",
            "a reusable workflow gets no secrets unless the caller passes them",
            "no secret directly in an if condition"])]).arrange(DOWN, buff=0.4, aligned_edge=LEFT).shift(DOWN * 0.3)
        self.go(s, 1, FadeIn(rl[0], shift=RIGHT * 0.2), rt=0.5)
        self.go(s, 2, FadeIn(rl[1], shift=RIGHT * 0.2), rt=0.5)
        self.mid(s, 2, 0.55, FadeIn(rl[2], shift=RIGHT * 0.2), rt=0.5)
        self.close(s)

        # 7 · No key at all
        s = "oidc"; self.title(7, "No key at all")
        gh = node("GitHub job", BLUE, w=2.6).shift(LEFT * 4.4 + UP * 1.0)
        tk = node("token: expires soon", GOLD, w=3.4).shift(UP * 1.0)
        gc = node("Google credentials", GREEN, w=3.4).shift(RIGHT * 4.2 + UP * 1.0)
        self.go(s, 0, FadeIn(gh), rt=0.4)
        self.mid(s, 0, 0.3, FadeIn(tk), GrowArrow(link(gh, tk)), rt=0.5)
        sg = T("a signed note that names the repo and the branch", 24, DIM).next_to(tk, DOWN, buff=0.3)
        self.mid(s, 0, 0.6, FadeIn(sg), rt=0.4)
        wif = T("Workload Identity Federation", 24, GREEN).next_to(gc, UP, buff=0.2)
        self.go(s, 1, FadeIn(gc), FadeIn(wif), GrowArrow(link(tk, gc)), rt=0.6)
        nk = VGroup(T("no key on disk: nothing can leak", 30, GOLD), T("the job only needs permission to ask for the token", 26, INK)).arrange(DOWN, buff=0.25).shift(DOWN * 1.6)
        self.mid(s, 1, 0.45, FadeIn(nk[0]), rt=0.4)
        self.mid(s, 1, 0.7, FadeIn(nk[1]), rt=0.4)
        self.close(s)

        # 8 · Free, capped, encrypted
        s = "moral"; self.title(8, "Free, capped, encrypted")
        r = VGroup(T("free checks on pull requests", 30, GREEN), T("the paid judge at night", 30, VIOLET), T("a cap on the workspace", 30, GOLD), T("keys in GitHub secrets, never in the repo", 30, BLUE)).arrange(DOWN, buff=0.3).shift(UP * 0.8)
        self.go(s, 0, LaggedStart(*[FadeIn(x) for x in r], lag_ratio=0.4), rt=1.6)
        nx = T("Next: deploy with no traffic, prove it, and roll back", 28, VIOLET).to_edge(DOWN, buff=0.5)
        self.fin(s, 1, FadeIn(nx), rt=0.5)
        self.close(s)
