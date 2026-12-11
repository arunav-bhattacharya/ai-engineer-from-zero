"""3Blue1Brown-style twin of "One canvas, then a scope with numbers" (w12d1-canvas), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
The story: one month into a build, nobody can say whether an SQL query could do the job.
render: TIMELINE=.../w12d1-canvas.timeline.json manim -r 2560,1440 --fps 30 w12d1-canvas.manim.py OneCanvas"""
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


def tag(label, color, size=18):
    t = T(label, size, color)
    box = RoundedRectangle(corner_radius=0.1, width=t.width + 0.24, height=t.height + 0.16, stroke_color=color, stroke_width=2, fill_color=BG, fill_opacity=1)
    return VGroup(box, t.move_to(box))


def arrow(a, b, color=DIM, buff=0.08):
    return Arrow(a, b, buff=buff, stroke_width=3, color=color, max_tip_length_to_length_ratio=0.15)


def chain(labels, colors, w=2.6, buff=0.8, h=0.9, size=28):
    boxes = VGroup(*[node(t, c, w=w, h=h, size=size) for t, c in zip(labels, colors)]).arrange(RIGHT, buff=buff)
    arrows = VGroup(*[Arrow(boxes[i].get_right(), boxes[i + 1].get_left(), buff=0.06, stroke_width=3, color=DIM,
                            max_tip_length_to_length_ratio=0.3) for i in range(len(boxes) - 1)])
    return boxes, arrows


def rows(items, size=30, buff=0.4):
    """Numbered rows: [(n, text, color)], left aligned."""
    return VGroup(*[VGroup(T(f"<b>{n}</b>", size + 4, GOLD), T(t, size, c)).arrange(RIGHT, buff=0.4) for n, t, c in items]).arrange(DOWN, buff=buff, aligned_edge=LEFT)


class OneCanvas(Scene):
    def until(self, t):
        dt = t - self.renderer.time
        if dt > 1e-3:
            self.wait(dt)

    def line(self, sid, k):
        return SC[sid]["lines"][k]["start"]

    def go(self, sid, k, *anims, rt=0.8):
        t, lim = self.line(sid, k), SC[sid]["end"] - 1.65  # every line fully drawn by the scene end minus 1.6 s
        if anims:
            rt = min(rt, max(0.4, lim - t)); t = min(t, lim - rt)
        self.until(t)
        if anims:
            self.play(*anims, run_time=rt)

    def mid(self, sid, k, frac, *anims, rt=0.5):  # an animation part way through line k
        ln = SC[sid]["lines"][k]
        self.until(ln["start"] + frac * (ln["end"] - ln["start"]))
        self.play(*anims, run_time=rt)

    def close(self, sid):
        self.until(SC[sid]["end"] - 0.55)
        if self.mobjects:
            self.play(*[FadeOut(m) for m in self.mobjects], run_time=0.45)
        self.until(SC[sid]["end"])

    def title(self, n, text):
        self.add(T(f"<b>{n}</b>    {text}", 28, DIM).to_corner(UL, buff=0.45))

    def construct(self):
        # 1 · One month in
        s = "pickup"; self.title(1, "One month in")
        tm = node("The team", BLUE, w=2.6).shift(LEFT * 3.6 + UP * 1.4)
        cd = node("One month of code", VIOLET, w=3.6).shift(RIGHT * 2.8 + UP * 1.4)
        ar = arrow(tm.get_right(), cd.get_left())
        self.go(s, 0, FadeIn(tm), GrowArrow(ar), FadeIn(cd), rt=0.7)
        q = T("“Can SQL do this?”", 36, GOLD).shift(DOWN * 0.3)
        self.mid(s, 1, 0.1, FadeIn(q), rt=0.5)
        ng = T("no good answer", 30, RED).next_to(q, DOWN, buff=0.4)
        self.mid(s, 1, 0.6, FadeIn(ng), rt=0.4)
        self.close(s)

        # 2 · Does it need AI?
        s = "need"; self.title(2, "Does it need AI?")
        h = T("The question teams skip: does it need AI?", 34, VIOLET).shift(UP * 2.2)
        self.go(s, 0, Write(h), rt=0.8)
        r = node("a rule or SQL? write that", GREEN, w=5.4, h=0.8, size=28).shift(UP * 0.6)
        self.go(s, 1, FadeIn(r), rt=0.5)
        cs = VGroup(*[T(t, 28, GREEN) for t in ("code: cheaper", "code: faster", "code: easier to test")]).arrange(RIGHT, buff=0.8).shift(DOWN * 0.9)
        self.mid(s, 1, 0.5, LaggedStart(*[FadeIn(c) for c in cs], lag_ratio=0.3), rt=0.9)
        self.close(s)

        # 3 · One page first
        s = "request"; self.title(3, "One page first")
        pg = VGroup(Rectangle(width=3.2, height=3.4, stroke_color=INK, stroke_width=2, fill_color=BG, fill_opacity=1))
        pl = VGroup(*[T(t, 24, c) for t, c in [("what changes", INK), ("for whom", INK), ("what can go wrong", RED)]]).arrange(DOWN, buff=0.35, aligned_edge=LEFT)
        pl.move_to(pg)
        pg.add(pl).shift(LEFT * 3.6 + DOWN * 0.1)
        ch = T("A payments change", 26, DIM).next_to(pg, UP, buff=0.2)
        self.go(s, 0, FadeIn(ch), Create(pg[0]), rt=0.6)
        self.mid(s, 0, 0.5, LaggedStart(*[FadeIn(x) for x in pl], lag_ratio=0.3), rt=0.9)
        m1 = T("the page = the canvas", 32, VIOLET).shift(RIGHT * 3.0 + UP * 0.8)
        m2 = T("filled in before any code", 28, GOLD).next_to(m1, DOWN, buff=0.3)
        m3 = T("from the AI Canvas, in HBR", 24, DIM).next_to(m2, DOWN, buff=0.35)
        self.go(s, 1, FadeIn(m1), rt=0.5)
        self.mid(s, 1, 0.3, FadeIn(m2), rt=0.4)
        self.mid(s, 1, 0.65, FadeIn(m3), rt=0.4)
        self.close(s)

        # 4 · Nine fields
        s = "fields"; self.title(4, "Nine fields")
        names = ["problem", "users", "job to be done", "data", "model approach", "risks", "human in the loop", "cost", "upkeep"]
        cells = VGroup(*[node(f"{k + 1} · {n}", VIOLET if k > 4 else BLUE, w=3.8, h=0.8, size=24) for k, n in enumerate(names)]).arrange_in_grid(3, 3, buff=(0.3, 0.3)).shift(UP * 0.3)
        self.go(s, 0, LaggedStart(*[FadeIn(c) for c in cells[:5]], lag_ratio=0.3), rt=1.4)
        self.go(s, 1, LaggedStart(*[FadeIn(c) for c in cells[5:]], lag_ratio=0.3), rt=1.0)
        hl = VGroup(*[SurroundingRectangle(c, color=GOLD, buff=0.06, corner_radius=0.2) for c in cells[5:]])
        mc = T("most care: fields 6 to 9 · where AI work differs from backend work", 26, GOLD).to_edge(DOWN, buff=0.6)
        self.mid(s, 1, 0.5, Create(hl), FadeIn(mc), rt=0.7)
        self.close(s)

        # 5 · The scope
        s = "scope"; self.title(5, "The scope")
        sc = node("SCOPE.md", GOLD, w=2.8).shift(UP * 2.1)
        yb = T("one page you build against", 24, GOLD).next_to(sc, DOWN, buff=0.15)
        self.go(s, 0, FadeIn(sc), FadeIn(yb), rt=0.5)
        k4 = node("keeps 4 canvas fields", BLUE, w=3.8, h=0.7, size=24).shift(LEFT * 4.3 + UP * 0.2)
        a1 = node("adds: success metrics", GREEN, w=3.8, h=0.7, size=24).shift(UP * 0.2)
        a2 = node("adds: out of scope", RED, w=3.8, h=0.7, size=24).shift(RIGHT * 4.3 + UP * 0.2)
        self.mid(s, 0, 0.45, FadeIn(k4), rt=0.4)
        self.mid(s, 0, 0.7, FadeIn(a1), FadeIn(a2), rt=0.5)
        df = T("out of scope: defend what you left out", 28, RED).shift(DOWN * 1.1)
        self.go(s, 1, FadeIn(df), rt=0.5)
        c1 = T("a cut on a page: 1 minute", 28, GREEN).shift(LEFT * 3.2 + DOWN * 2.2)
        c2 = T("a cut in a repo: days", 28, RED).shift(RIGHT * 3.2 + DOWN * 2.2)
        self.mid(s, 1, 0.45, FadeIn(c1), rt=0.4)
        self.mid(s, 1, 0.7, FadeIn(c2), rt=0.4)
        self.close(s)

        # 6 · Did the demo fail?
        s = "predict"; self.title(6, "Did the demo fail?")
        sf = node("Scope: fast answers", GOLD, w=4.0).shift(LEFT * 3.4 + UP * 1.6)
        dm = node("demo: 9 seconds", RED, w=3.6).shift(RIGHT * 3.4 + UP * 1.6)
        self.go(s, 0, FadeIn(sf), rt=0.5)
        self.mid(s, 0, 0.4, FadeIn(dm), rt=0.5)
        q = T("Did it fail?", 34, VIOLET).shift(UP * 0.3)
        self.mid(s, 0, 0.7, FadeIn(q), rt=0.4)
        nk = T("nobody knows: “fast” can never fail a test", 28, RED).shift(DOWN * 0.6)
        self.go(s, 1, FadeOut(q), FadeIn(nk), rt=0.5)
        tg = node("p95 under 4 s per turn", GREEN, w=4.6, h=0.8, size=28).shift(DOWN * 1.6)
        tl = T("a target can fail a test", 24, GREEN).next_to(tg, RIGHT, buff=0.3)
        self.mid(s, 1, 0.25, FadeIn(tg), FadeIn(tl), rt=0.5)
        wi = T("no number: a wish", 30, GOLD).to_edge(DOWN, buff=0.35)
        self.mid(s, 1, 0.85, FadeIn(wi), rt=0.4)
        self.close(s)

        # 7 · Three levels
        s = "levels"; self.title(7, "Three levels")
        h = T("every metric: a number, at three levels", 30, INK).shift(UP * 2.6)
        lv = VGroup(*[node(t, c, w=9.0, h=0.85, size=26) for t, c in [("Outcome: fewer tickets that ask for a due date", GREEN),
                                                                       ("Product: questions solved, no hand-off", BLUE),
                                                                       ("Model and system: eval accuracy, faithfulness, p95, cost", VIOLET)]]).arrange(DOWN, buff=0.45).shift(UP * 0.2)
        self.go(s, 0, FadeIn(h), rt=0.4)
        self.mid(s, 0, 0.4, FadeIn(lv[0]), rt=0.5)
        self.go(s, 1, FadeIn(lv[1]), rt=0.5)
        self.go(s, 2, FadeIn(lv[2]), rt=0.5)
        ups = VGroup(*[Arrow(lv[k + 1].get_top(), lv[k].get_bottom(), buff=0.04, stroke_width=3, color=DIM, max_tip_length_to_length_ratio=0.35).shift(RIGHT * 4.9) for k in range(2)])
        es = T("each serves the one above", 26, GOLD).to_edge(DOWN, buff=0.5)
        self.mid(s, 2, 0.75, FadeIn(ups), FadeIn(es), rt=0.5)
        self.close(s)

        # 8 · Guardrail metrics
        s = "guardrails"; self.title(8, "Guardrail metrics")
        h = T("one number up, another down?", 32, GOLD).shift(UP * 2.4)
        self.go(s, 0, FadeIn(h), rt=0.4)
        gd = T("a guardrail: a number you keep steady, never worse", 30, VIOLET).shift(UP * 1.3)
        self.mid(s, 0, 0.45, FadeIn(gd), rt=0.5)
        r = rows([("1", "payments without approval: 0", GREEN), ("2", "full card numbers in replies or logs: 0", GREEN), ("3", "in-scope refusals: under 5%", GOLD)], size=28, buff=0.4).shift(DOWN * 0.8)
        self.go(s, 1, FadeIn(r[0], shift=RIGHT * 0.2), rt=0.4)
        self.mid(s, 1, 0.35, FadeIn(r[1], shift=RIGHT * 0.2), rt=0.4)
        self.mid(s, 1, 0.7, FadeIn(r[2], shift=RIGHT * 0.2), rt=0.4)
        self.close(s)

        # 9 · Two limits
        s = "limits"; self.title(9, "Two limits")
        l1 = T("1 · no real users: the outcome is a written guess", 28, GOLD).shift(UP * 2.3)
        self.go(s, 0, FadeIn(l1), rt=0.5)
        l1b = T("test only the product and model levels", 24, DIM).next_to(l1, DOWN, buff=0.2)
        self.mid(s, 0, 0.6, FadeIn(l1b), rt=0.4)
        l2 = T("2 · the last stretch is slow", 28, RED).shift(UP * 0.8)
        self.go(s, 1, FadeIn(l2), rt=0.4)
        x0, y0, w, hh = -4.5, -2.8, 9.0, 2.2
        ax = Line([x0, y0, 0], [x0 + w, y0, 0], color=DIM, stroke_width=2)
        pts = [(0, 0), (1, 0.80), (2, 0.86), (3, 0.90), (4, 0.93), (5, 0.95)]
        cv = VMobject(color=GREEN, stroke_width=4).set_points_as_corners([[x0 + m * w / 5, y0 + p * hh, 0] for m, p in pts])
        mk = VGroup(*[T(f"month {m}", 20, DIM).move_to([x0 + m * w / 5, y0 - 0.3, 0]) for m in (1, 5)])
        lt = T("The LinkedIn team: share of the planned experience", 24, BLUE).next_to(l2, DOWN, buff=0.25)
        e1 = T("80%", 24, GREEN).move_to([x0 + w / 5 - 0.3, y0 + 0.8 * hh + 0.35, 0])
        e2 = T("near 95%", 24, GREEN).move_to([x0 + w, y0 + 0.95 * hh + 0.35, 0])
        self.mid(s, 1, 0.2, FadeIn(lt), Create(ax), FadeIn(mk), rt=0.5)
        self.mid(s, 1, 0.4, Create(cv), FadeIn(e1), rt=1.2)
        self.mid(s, 1, 0.75, FadeIn(e2), rt=0.4)
        self.close(s)

        # 10 · The moral
        s = "moral"; self.title(10, "The moral")
        b, ar = chain(["Need AI?", "One canvas", "A scope with numbers"], [GOLD, VIOLET, GREEN], w=3.4, buff=0.7, h=0.9, size=28)
        VGroup(b, ar).shift(UP * 1.0)
        self.go(s, 0, FadeIn(b[0]), rt=0.4)
        self.mid(s, 0, 0.35, GrowArrow(ar[0]), FadeIn(b[1]), rt=0.5)
        self.mid(s, 0, 0.65, GrowArrow(ar[1]), FadeIn(b[2]), rt=0.5)
        nx = T("Next: layers, a router, a price per turn", 28, DIM).to_edge(DOWN, buff=0.6)
        self.go(s, 1, FadeIn(nx), rt=0.5)
        self.close(s)
