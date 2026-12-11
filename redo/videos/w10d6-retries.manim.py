"""3Blue1Brown-style twin of "One retry owner, and the Quarkus version" (w10d6-retries), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
Facts: SDK one call plus two retries inside each Temporal attempt; five attempts make fifteen calls; set SDK max retries
to zero inside activities; Quarkus returns a Mutiny Multi as SSE; exception mappers do not run on a stream.
render: TIMELINE=.../w10d6-retries.timeline.json manim -r 2560,1440 --fps 30 w10d6-retries.manim.py OneRetryOwner"""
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


class OneRetryOwner(Scene):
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
        # 1 · How many calls?
        s = "ask"; self.title(1, "How many calls?")
        wf = node("workflow engine: retries", VIOLET, w=4.4).shift(LEFT * 3.4 + UP * 1.0)
        sdk = node("SDK: retries", BLUE, w=3.0).shift(RIGHT * 1.6 + UP * 1.0)
        md = node("model", GOLD, w=2.0).shift(RIGHT * 5.2 + UP * 1.0)
        self.go(s, 0, FadeIn(sdk), FadeIn(md), GrowArrow(link(sdk, md)), rt=0.6)
        self.mid(s, 0, 0.4, FadeIn(wf), GrowArrow(link(wf, sdk)), rt=0.6)
        q = T("How many calls reach the model?", 32, GOLD).shift(DOWN * 1.4)
        self.mid(s, 0, 0.7, FadeIn(q), rt=0.4)
        self.close(s)

        # 2 · Two retry layers
        s = "temporal"; self.title(2, "Two retry layers")
        outer = RoundedRectangle(corner_radius=0.2, width=9.0, height=3.4, color=VIOLET, stroke_width=2).shift(DOWN * 0.2)
        ol = T("Temporal activity: retries on its own policy", 26, VIOLET).next_to(outer, UP, buff=0.2)
        self.go(s, 0, Create(outer), FadeIn(ol), rt=0.7)
        inner = VGroup(*[node(t, c, w=2.4) for t, c in [("call", GOLD), ("retry 1", BLUE), ("retry 2", BLUE)]]).arrange(RIGHT, buff=0.5).move_to(outer).shift(UP * 0.3)
        il = T("inside: the SDK makes three tries for each attempt", 26, INK).next_to(inner, DOWN, buff=0.4)
        self.go(s, 1, LaggedStart(*[FadeIn(x) for x in inner], lag_ratio=0.3), rt=0.9)
        self.mid(s, 1, 0.5, FadeIn(il), rt=0.4)
        self.close(s)

        # 3 · The layers multiply
        s = "multiply"; self.title(3, "The layers multiply")
        g = T("Five Temporal attempts. How many model calls? Make a guess.", 30, VIOLET).shift(UP * 2.4)
        self.go(s, 0, FadeIn(g), rt=0.5)
        grid = VGroup(*[VGroup(*[Square(0.45, color=GOLD, fill_opacity=0.6, stroke_width=0) for _ in range(3)]).arrange(RIGHT, buff=0.1) for _ in range(5)]).arrange(RIGHT, buff=0.45).shift(UP * 0.6)
        al = VGroup(*[T(f"attempt {i + 1}", 22, DIM).next_to(grid[i], DOWN, buff=0.2) for i in range(5)])
        self.go(s, 1, LaggedStart(*[FadeIn(x) for x in grid], lag_ratio=0.15), FadeIn(al), rt=1.0)
        n = T("5 x 3 = 15", 44, RED).shift(DOWN * 1.0)
        self.mid(s, 1, 0.15, Write(n), rt=0.5)
        dp = T("the default Temporal policy has no limit on attempts at all", 28, RED).shift(DOWN * 2.2)
        self.mid(s, 1, 0.5, FadeIn(dp), rt=0.4)
        self.close(s)

        # 4 · Two people restart
        s = "radio"; self.title(4, "Two people restart")
        en = node("engineer", VIOLET, w=2.6).shift(LEFT * 3.0 + UP * 1.4)
        pr = node("presenter", BLUE, w=2.6).shift(RIGHT * 3.0 + UP * 1.4)
        self.go(s, 0, FadeIn(en), FadeIn(pr), rt=0.5)
        tw = T("listeners hear every restart twice", 28, RED).shift(DOWN * 0.7)
        self.mid(s, 0, 0.6, FadeIn(tw), rt=0.4)
        m1 = T("= Temporal", 28, VIOLET).next_to(en, DOWN, buff=0.3)
        m2 = T("= the SDK", 28, BLUE).next_to(pr, DOWN, buff=0.3)
        self.go(s, 1, FadeIn(m1), FadeIn(m2), rt=0.5)
        on = T("One person must own the restart.", 32, GOLD).shift(DOWN * 2.0)
        self.mid(s, 1, 0.6, Write(on), rt=0.6)
        self.close(s)

        # 5 · One retry owner
        s = "owner"; self.title(5, "One retry owner")
        c = VGroup(node("Temporal: owns retries", VIOLET, w=4.2), node("SDK inside activities: max retries 0", BLUE, w=5.6)).arrange(DOWN, buff=0.35).shift(UP * 1.4)
        rc = T("the Claude loop recipe from Temporal does exactly this", 26, DIM).next_to(c, DOWN, buff=0.3)
        self.go(s, 0, FadeIn(c[1]), rt=0.5)
        self.mid(s, 0, 0.3, FadeIn(c[0]), rt=0.4)
        self.mid(s, 0, 0.65, FadeIn(rc), rt=0.4)
        hb = VGroup(T("ramp traffic up slowly: sharp jumps cause acceleration limit errors", 26, GOLD),
                    T("near ten minutes: stream it, or send it to Batch", 26, GOLD)).arrange(DOWN, buff=0.25).shift(DOWN * 1.6)
        self.go(s, 1, FadeIn(hb[0]), rt=0.4)
        self.mid(s, 1, 0.55, FadeIn(hb[1]), rt=0.4)
        self.close(s)

        # 6 · The Quarkus version
        s = "quarkus"; self.title(6, "The Quarkus version")
        rs = node("REST resource", BLUE, w=3.0).shift(LEFT * 3.6 + UP * 1.6)
        mu = node("Mutiny Multi", VIOLET, w=3.0).shift(RIGHT * 2.0 + UP * 1.6)
        items = VGroup(*[Dot(radius=0.1, color=VIOLET) for _ in range(5)]).arrange(RIGHT, buff=0.25).next_to(mu, RIGHT, buff=0.4)
        self.go(s, 0, FadeIn(rs), FadeIn(mu), GrowArrow(link(rs, mu)), rt=0.6)
        il = T("a stream of items that arrive over time", 26, DIM).next_to(mu, DOWN, buff=0.3)
        self.mid(s, 0, 0.5, LaggedStart(*[FadeIn(d) for d in items], lag_ratio=0.2), FadeIn(il), rt=0.8)
        an = VGroup(T("one annotation: a server-sent events endpoint", 26, INK), T("another: each item as JSON", 26, INK),
                    T("a LangChain4j AI service returns a Multi of strings, token by token", 26, GREEN),
                    T("so the resource mostly maps tokens to events", 26, GOLD)).arrange(DOWN, buff=0.22).shift(DOWN * 1.2)
        self.go(s, 1, FadeIn(an[0]), rt=0.4)
        self.mid(s, 1, 0.2, FadeIn(an[1]), rt=0.4)
        self.mid(s, 1, 0.45, FadeIn(an[2]), rt=0.4)
        self.mid(s, 1, 0.8, FadeIn(an[3]), rt=0.4)
        self.close(s)

        # 7 · No mapper on a stream
        s = "mapper"; self.title(7, "No mapper on a stream")
        mp = node("exception mapper", DIM, w=3.4).shift(UP * 1.6)
        x = T("does not run on a stream", 28, RED).next_to(mp, DOWN, buff=0.3)
        self.go(s, 0, FadeIn(mp), FadeIn(x), rt=0.5)
        sl = T("your tidy JSON failure stays silent", 26, DIM).next_to(x, DOWN, buff=0.25)
        self.mid(s, 0, 0.55, FadeIn(sl), rt=0.4)
        fx = VGroup(node("recover inside the Multi", GREEN, w=4.4), node("emit an error item", GOLD, w=3.4)).arrange(RIGHT, buff=0.6).shift(DOWN * 1.4)
        ar = link(fx[0], fx[1])
        py = T("the same way that the Python app sends an error event", 24, DIM).next_to(fx, DOWN, buff=0.3)
        self.go(s, 1, FadeIn(fx[0]), rt=0.4)
        self.mid(s, 1, 0.3, GrowArrow(ar), FadeIn(fx[1]), rt=0.5)
        self.mid(s, 1, 0.6, FadeIn(py), rt=0.4)
        self.close(s)

        # 8 · Guardrails and long work
        s = "guards"; self.title(8, "Guardrails and long work")
        gm = node("output guardrails on a Multi", RED, w=5.0).shift(UP * 1.6)
        hw = T("hold the whole reply by default: the stream stops being a stream", 26, RED).next_to(gm, DOWN, buff=0.3)
        self.go(s, 0, FadeIn(gm), rt=0.5)
        self.mid(s, 0, 0.4, FadeIn(hw), rt=0.4)
        lw = VGroup(node("an agent schedules a payment", GOLD, w=4.8), node("Temporal workflow", VIOLET, w=3.4)).arrange(RIGHT, buff=0.8).shift(DOWN * 1.0)
        ar = link(lw[0], lw[1])
        sp = T("streams its progress", 26, VIOLET).next_to(lw[1], DOWN, buff=0.3)
        self.go(s, 1, FadeIn(lw[0]), rt=0.4)
        self.mid(s, 1, 0.3, GrowArrow(ar), FadeIn(lw[1]), rt=0.5)
        self.mid(s, 1, 0.55, FadeIn(sp), rt=0.4)
        self.close(s)

        # 9 · One owner, one recovery
        s = "moral"; self.title(9, "One owner, one recovery")
        r = VGroup(T("Give the retries one owner, and cap the attempts.", 32, GOLD),
                   T("On Quarkus, recover inside the Multi: no mapper catches a stream.", 30, GREEN)).arrange(DOWN, buff=0.4).shift(UP * 0.8)
        self.go(s, 0, FadeIn(r[0]), rt=0.5)
        self.mid(s, 0, 0.5, FadeIn(r[1]), rt=0.5)
        nx = T("Next, in A chat UI with sources and streaming: how an answer ended", 28, VIOLET).to_edge(DOWN, buff=0.5)
        self.fin(s, 1, FadeIn(nx), rt=0.5)
        self.close(s)
