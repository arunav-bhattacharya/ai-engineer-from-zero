"""3Blue1Brown-style twin of "Where traces go: a file, Phoenix, or a shared backend" (w10d1-where), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
Facts: Phoenix on port 6006 (make up), OTLP over HTTP for Langfuse (no gRPC), Basic auth from the public and secret keys,
an ingestion version header set to 4 (else up to 10 minutes late), no Java SDK; LangSmith: one endpoint variable and one header.
render: TIMELINE=.../w10d1-where.timeline.json manim -r 2560,1440 --fps 30 w10d1-where.manim.py WhereTraces"""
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


class WhereTraces(Scene):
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
        # 1 · Where do the spans go?
        s = "ask"; self.title(1, "Where do the spans go?")
        bot = node("bill-pay bot", VIOLET, w=3.0).shift(LEFT * 4 + UP * 0.6)
        sp = VGroup(*[node("span", BLUE, w=1.3, h=0.55, size=22) for _ in range(4)]).arrange(DOWN, buff=0.15).shift(LEFT * 0.6 + UP * 0.6)
        q = T("?", 72, GOLD).shift(RIGHT * 2.6 + UP * 0.6)
        self.go(s, 0, FadeIn(bot), rt=0.5)
        self.play(LaggedStart(*[FadeIn(x, shift=RIGHT * 0.3) for x in sp], lag_ratio=0.3), GrowArrow(link(bot, sp)), run_time=1.0)
        self.play(Write(q), run_time=0.5)
        pl = VGroup(T("laptop: two easy places", 30, GREEN), T("team: a third", 30, GOLD)).arrange(DOWN, buff=0.25, aligned_edge=LEFT).shift(DOWN * 2.0)
        self.go(s, 1, FadeIn(pl[0]), rt=0.5)
        self.mid(s, 1, 0.55, FadeIn(pl[1]), rt=0.5)
        self.close(s)

        # 2 · Two places on a laptop
        s = "laptop"; self.title(2, "Two places on a laptop")
        f = node("1  a file", GREEN, w=3.0).shift(LEFT * 3.4 + UP * 1.6)
        recs = T('one JSON record per line', 26, DIM).next_to(f, DOWN, buff=0.3)
        self.go(s, 0, FadeIn(f), FadeIn(recs), rt=0.6)
        ph = node("2  Phoenix", GREEN, w=3.0).shift(RIGHT * 2.8 + UP * 1.6)
        pt = T("a trace page at port 6006", 26, DIM).next_to(ph, DOWN, buff=0.3)
        self.go(s, 1, FadeIn(ph), FadeIn(pt), rt=0.6)
        mk = node("make up", GOLD, w=2.4, h=0.7).shift(RIGHT * 2.8 + DOWN * 1.2)
        st = T("one command starts it", 26, DIM).next_to(mk, DOWN, buff=0.25)
        self.go(s, 2, FadeIn(mk), FadeIn(st), GrowArrow(link(mk, pt)), rt=0.6)
        self.close(s)

        # 3 · Notebook, screen, tracking site
        s = "depot"; self.title(3, "Notebook, screen, tracking site")
        a = VGroup(node("notebook", GOLD, w=3.0), node("depot screen", GOLD, w=3.0), node("tracking site", GOLD, w=3.0)).arrange(RIGHT, buff=1.0).shift(UP * 1.4)
        self.go(s, 0, FadeIn(a[0]), rt=0.5)
        self.mid(s, 0, 0.6, FadeIn(a[1]), rt=0.5)
        self.go(s, 1, FadeIn(a[2]), rt=0.5)
        b = VGroup(node("the file", GREEN, w=3.0), node("Phoenix, local", GREEN, w=3.0), node("shared backend", VIOLET, w=3.0)).arrange(RIGHT, buff=1.0).shift(DOWN * 0.9)
        ar = VGroup(*[Arrow(x.get_bottom(), y.get_top(), buff=0.12, color=DIM, stroke_width=3) for x, y in zip(a, b)])
        self.go(s, 2, LaggedStart(*[AnimationGroup(GrowArrow(r), FadeIn(y)) for r, y in zip(ar, b)], lag_ratio=0.6), rt=2.0)
        self.close(s)

        # 4 · One wire format: OTLP
        s = "otlp"; self.title(4, "One wire format: OTLP")
        o = node("OTLP: the OpenTelemetry protocol", BLUE, w=6.4).shift(UP * 1.8)
        self.go(s, 0, FadeIn(o), rt=0.6)
        bs = VGroup(node("Arize Phoenix", GREEN, w=3.2), node("Langfuse", VIOLET, w=3.2), node("LangSmith", GOLD, w=3.2)).arrange(RIGHT, buff=0.7).shift(DOWN * 0.4)
        ns = [T("open source, in your compose file", 22, DIM), T("open source; the course uses its Cloud", 22, DIM), T("from the LangChain team", 22, DIM)]
        for n_, b_ in zip(ns, bs):
            n_.next_to(b_, DOWN, buff=0.25)
        ars = VGroup(*[Arrow(o.get_bottom(), b_.get_top(), buff=0.1, stroke_width=3, color=DIM, max_tip_length_to_length_ratio=0.15) for b_ in bs])
        self.go(s, 1, GrowArrow(ars[0]), FadeIn(bs[0]), FadeIn(ns[0]), rt=0.7)
        self.go(s, 2, GrowArrow(ars[1]), FadeIn(bs[1]), FadeIn(ns[1]), rt=0.7)
        sh = T("self-hosted Langfuse: six services", 26, GOLD).shift(DOWN * 2.6)
        self.mid(s, 2, 0.35, FadeIn(sh), rt=0.5)
        self.mid(s, 2, 0.75, GrowArrow(ars[2]), FadeIn(bs[2]), FadeIn(ns[2]), rt=0.7)
        self.close(s)

        # 5 · Phoenix
        s = "phoenix"; self.title(5, "Phoenix")
        sp = node("spans", BLUE, w=2.0).shift(LEFT * 5.0 + UP * 0.8)
        ph = node("Phoenix", GREEN, w=2.6).shift(LEFT * 0.4 + UP * 0.8)
        pj = node("project", VIOLET, w=2.4).shift(RIGHT * 4.4 + UP * 0.8)
        a1, a2 = link(sp, ph), link(ph, pj)
        l1 = T("OTLP over HTTP", 24, DIM).next_to(a1, UP, buff=0.3)
        l2 = T("named by one resource attribute", 22, DIM).next_to(pj, DOWN, buff=0.25)
        self.go(s, 0, FadeIn(sp), FadeIn(ph), GrowArrow(a1), FadeIn(l1), rt=0.8)
        self.play(GrowArrow(a2), FadeIn(pj), FadeIn(l2), run_time=0.6)
        cv = T("newer versions convert the GenAI names as spans arrive", 28, INK).shift(DOWN * 1.2)
        sh = T("the model and the token counts, with no extra code", 28, GREEN).next_to(cv, DOWN, buff=0.3)
        self.go(s, 1, FadeIn(cv), rt=0.5)
        self.mid(s, 1, 0.55, FadeIn(sh), rt=0.5)
        self.close(s)

        # 6 · A gRPC exporter
        s = "grpc"; self.title(6, "A gRPC exporter")
        ex = node("exporter: gRPC", GOLD, w=3.4).shift(LEFT * 3.6 + UP * 0.8)
        lf = node("Langfuse", VIOLET, w=2.8).shift(RIGHT * 3.4 + UP * 0.8)
        dd = T("the part of the SDK that sends spans out", 24, DIM).next_to(ex, DOWN, buff=0.25)
        self.go(s, 0, FadeIn(ex), FadeIn(dd), rt=0.6)
        a = link(ex, lf)
        self.mid(s, 0, 0.45, GrowArrow(a), FadeIn(lf), rt=0.6)
        g = T("Make a guess: what arrives?", 36, VIOLET).shift(DOWN * 1.6)
        self.mid(s, 0, 0.78, Write(g), rt=0.7)
        x = Cross(a, stroke_color=RED, stroke_width=6).scale(0.4)
        r = T("Nothing. Langfuse reads OTLP over HTTP only.", 34, RED).move_to(g)
        self.go(s, 1, Create(x), ReplacementTransform(g, r), rt=0.7)
        self.close(s)

        # 7 · Sharp edges of Langfuse
        s = "edges"; self.title(7, "Sharp edges of Langfuse")
        e = VGroup(*[VGroup(T(f"<b>{i + 1}</b>", 32, GOLD), T(t, 30, c)).arrange(RIGHT, buff=0.4) for i, (t, c) in enumerate(
            [("Basic auth, from the public key and the secret key", INK), ("ingestion version header = 4", INK), ("without it: traces up to 10 minutes late", RED), ("no Java SDK: a JVM app sends plain OTLP", INK)])]).arrange(DOWN, buff=0.45, aligned_edge=LEFT).shift(DOWN * 0.1)
        e[2][0].set_opacity(0)
        self.go(s, 0, FadeIn(e[0], shift=RIGHT * 0.2), rt=0.5)
        self.go(s, 1, FadeIn(e[1], shift=RIGHT * 0.2), rt=0.5)
        self.mid(s, 1, 0.5, FadeIn(e[2], shift=RIGHT * 0.2), rt=0.5)
        e[3][0].become(T("<b>3</b>", 32, GOLD).move_to(e[3][0]))
        self.go(s, 2, FadeIn(e[3], shift=RIGHT * 0.2), rt=0.5)
        self.close(s)

        # 8 · LangSmith, and one switch
        s = "swap"; self.title(8, "LangSmith, and one switch")
        ls = VGroup(node("LangSmith", GOLD, w=2.8), rows([("1 endpoint variable: its address", INK), ("1 header: your API key", INK)], 28)).arrange(RIGHT, buff=0.6).shift(UP * 1.8)
        self.go(s, 0, FadeIn(ls), rt=0.7)
        sc = node("your OpenTelemetry script", BLUE, w=4.6).shift(LEFT * 3.4 + DOWN * 1.2)
        ph = node("local Phoenix", GREEN, w=3.0).shift(RIGHT * 3.4 + DOWN * 0.4)
        lf = node("Langfuse", VIOLET, w=3.0).shift(RIGHT * 3.4 + DOWN * 2.0)
        a1, a2 = link(sc, ph), link(sc, lf)
        d = T("by default", 22, DIM).next_to(a1, UP, buff=0.05)
        self.go(s, 1, FadeIn(sc), FadeIn(ph), GrowArrow(a1), FadeIn(d), rt=0.8)
        v = T("set 3 Langfuse variables", 22, GOLD).next_to(a2, DOWN, buff=0.05)
        self.mid(s, 1, 0.6, FadeOut(a1), FadeOut(d), GrowArrow(a2), FadeIn(lf), FadeIn(v), rt=0.8)
        self.close(s)

        # 9 · File, Phoenix, or a backend
        s = "moral"; self.title(9, "File, Phoenix, or a backend")
        lap = VGroup(T("on a laptop", 30, DIM), node("a file", GREEN, w=2.4), node("Phoenix", GREEN, w=2.4)).arrange(DOWN, buff=0.3).shift(LEFT * 3.2 + UP * 0.5)
        tm = VGroup(T("in a team", 30, DIM), node("OTLP", BLUE, w=2.4), node("shared backend", VIOLET, w=3.2)).arrange(DOWN, buff=0.55).shift(RIGHT * 3.2 + UP * 0.5)
        self.go(s, 0, FadeIn(lap), rt=0.6)
        self.mid(s, 0, 0.45, FadeIn(tm), GrowArrow(link(tm[1], tm[2])), rt=0.7)
        n = T("Next: read one trace, and find the cause of a wrong late fee", 28, GOLD).to_edge(DOWN, buff=0.6)
        self.fin(s, 1, FadeIn(n), rt=0.5)
        self.close(s)
