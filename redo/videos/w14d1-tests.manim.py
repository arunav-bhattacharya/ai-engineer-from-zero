"""3Blue1Brown-style twin of "What each round tests, and how the team decides" (w14d1-tests), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
Facts: each pipeline stage writes its own result; the coding round tests the work itself (Elicit); five rounds and
what each tests; numbers before boxes in design; votes written alone, then the debrief; backend years in design.
render: TIMELINE=.../w14d1-tests.timeline.json manim -r 2560,1440 --fps 30 w14d1-tests.manim.py RoundTests"""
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


class RoundTests(Scene):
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
        # 1 · The question
        s = "ask"; self.title(1, "The question")
        em = node("Company B: each round has its AI rule in writing", BLUE, w=6.6).shift(UP * 2.0)
        self.go(s, 0, FadeIn(em), rt=0.5)
        q1 = T("What does each round actually test?", 30, GOLD).shift(UP * 0.4)
        self.go(s, 1, FadeIn(q1), rt=0.5)
        q2 = T("Can a great round save a bad one?", 30, VIOLET).shift(DOWN * 0.8)
        self.go(s, 2, FadeIn(q2), rt=0.5)
        self.close(s)

        # 2 · What you know
        s = "familiar"; self.title(2, "What you know")
        st = VGroup(*[node(t, c, w=2.4) for t, c in [("build", GREEN), ("test", RED), ("deploy", DIM)]]).arrange(RIGHT, buff=1.0).shift(UP * 1.2)
        self.go(s, 0, FadeIn(st[0]), rt=0.4)
        self.mid(s, 0, 0.5, GrowArrow(link(st[0], st[1])), FadeIn(st[1]), GrowArrow(link(st[1], st[2])), FadeIn(st[2]), rt=0.6)
        rs = VGroup(T("green", 26, GREEN), T("red", 26, RED), T("waits", 26, DIM))
        for r, x in zip(rs, st): r.next_to(x, DOWN, buff=0.3)
        self.go(s, 1, FadeIn(T("each stage checks one thing and writes its own result", 26, INK).shift(DOWN * 0.6)), rt=0.5)
        nc = T("a green build does not cover a red test", 28, GOLD).shift(DOWN * 1.8)
        self.go(s, 2, FadeIn(rs), FadeIn(nc), rt=0.5)
        self.close(s)

        # 3 · Study the theory?
        s = "break"; self.title(3, "Study the theory?")
        th = node("weeks of model training theory", VIOLET, w=5.0).shift(LEFT * 3.2 + UP * 1.8)
        self.go(s, 0, FadeIn(th), rt=0.5)
        cr = VGroup(node("coding round", GOLD, w=3.0), T("a slow, flaky service: async calls, retries, clean errors", 24, INK)).arrange(DOWN, buff=0.25).shift(RIGHT * 3.0 + UP * 1.5)
        self.go(s, 1, FadeIn(cr), rt=0.5)
        x = Cross(th, stroke_color=RED, stroke_width=4)
        nh = T("the round tests the work itself", 28, RED).shift(DOWN * 0.4)
        self.go(s, 2, Create(x), FadeIn(nh), rt=0.6)
        el = VGroup(T("Elicit: AI engineers are not machine learning experts;", 26, GREEN), T("their interview is a realistic simulation of the work", 26, GREEN)).arrange(DOWN, buff=0.15).shift(DOWN * 1.8)
        self.go(s, 3, FadeIn(el), rt=0.5)
        self.close(s)

        # 4 · A check per stage
        s = "analogy"; self.title(4, "A check per stage")
        ck = VGroup(*[node(t, c, w=3.0) for t, c in [("card number", BLUE), ("fraud risk", GOLD), ("balance", RED)]]).arrange(RIGHT, buff=0.6).shift(UP * 1.8)
        hd = T("the payment pipeline, with its checks", 26, DIM).next_to(ck, UP, buff=0.3)
        self.go(s, 0, FadeIn(hd), rt=0.4)
        self.go(s, 1, LaggedStart(*[FadeIn(x) for x in ck], lag_ratio=0.3), rt=0.9)
        nc = T("a perfect fraud score does not cover an empty balance", 26, GOLD).shift(UP * 0.5)
        self.go(s, 2, FadeIn(nc), rt=0.5)
        mp = T("check = round;  what it reads = what the round tests;  approval = the debrief", 24, GOLD).shift(DOWN * 0.7)
        self.go(s, 3, FadeIn(mp), rt=0.5)
        br = VGroup(T("breaks: a check is a rule in code; an interviewer is a person", 26, RED), T("so in design and the deep dive, explain your choices out loud", 26, INK)).arrange(DOWN, buff=0.2).shift(DOWN * 2.0)
        self.go(s, 4, FadeIn(br[0]), rt=0.4)
        self.mid(s, 4, 0.5, FadeIn(br[1]), rt=0.4)
        self.close(s)

        # 5 · Make a guess
        s = "predict"; self.title(5, "Make a guess")
        rd = VGroup(*[VGroup(T(a, 26, c), T(b, 24, INK)).arrange(RIGHT, buff=0.4) for a, b, c in [
            ("screen", "why this company and this role; at Anthropic it can fail you", BLUE),
            ("coding", "code that runs, has tests, and that you checked yourself", GOLD),
            ("design", "boxes or numbers first?", VIOLET),
            ("deep dive", "your decisions, what broke, how you measured it", GREEN),
            ("values", "judgment", RED)]]).arrange(DOWN, buff=0.3, aligned_edge=LEFT).shift(DOWN * 0.1)
        hd = T("five rounds, one line each", 26, DIM).next_to(rd, UP, buff=0.4)
        self.go(s, 0, FadeIn(hd), rt=0.4)
        self.go(s, 1, FadeIn(rd[0]), rt=0.4)
        self.go(s, 2, FadeIn(rd[1]), rt=0.4)
        self.go(s, 3, FadeIn(rd[2]), rt=0.4)
        an = T("the numbers; then failure handling, and evals", 24, VIOLET).move_to(rd[2][1], aligned_edge=LEFT)
        self.go(s, 4, Transform(rd[2][1], an), rt=0.6)
        self.go(s, 5, FadeIn(rd[3]), rt=0.4)
        self.mid(s, 5, 0.6, FadeIn(rd[4]), rt=0.4)
        self.close(s)

        # 6 · One round, one vote
        s = "name"; self.title(6, "One round, one vote")
        src = T("Eugene Yan and Jason Liu: a common pattern", 26, DIM).shift(UP * 2.5)
        self.go(s, 0, FadeIn(src), rt=0.4)
        iv = VGroup(*[node(f"vote {i + 1}", BLUE, w=1.8, h=0.8, size=24) for i in range(5)]).arrange(RIGHT, buff=0.35).shift(UP * 0.8)
        al = T("each interviewer writes feedback and a vote alone", 24, INK).next_to(iv, UP, buff=0.25)
        self.go(s, 1, LaggedStart(*[FadeIn(x) for x in iv], lag_ratio=0.2), FadeIn(al), rt=0.9)
        db = node("debrief: the hiring manager decides", GOLD, w=5.6).shift(DOWN * 1.0)
        self.go(s, 2, FadeIn(db), *[GrowArrow(Arrow(x.get_bottom(), db.get_top(), buff=0.1, color=DIM, stroke_width=2, tip_length=0.15)) for x in iv], rt=0.8)
        nm = T("one round, one vote", 32, GREEN).shift(DOWN * 2.3)
        self.go(s, 3, FadeIn(nm), rt=0.5)
        self.close(s)

        # 7 · Where you count
        s = "guard"; self.title(7, "Where you count")
        wh = VGroup(node("design", VIOLET, w=2.6), node("deep dive", GREEN, w=2.6)).arrange(RIGHT, buff=0.6).shift(UP * 2.0)
        self.go(s, 0, FadeIn(wh), rt=0.5)
        ip = VGroup(T("idempotency: a repeated request has no extra effect", 26, GOLD), T("then retries, and durable workflows", 26, INK)).arrange(DOWN, buff=0.2).shift(UP * 0.6)
        self.go(s, 1, FadeIn(ip[0]), rt=0.4)
        self.mid(s, 1, 0.55, FadeIn(ip[1]), rt=0.4)
        dw = VGroup(*[Square(0.5, color=GREEN if i < 3 else DIM, fill_opacity=0.5 if i < 3 else 0) for i in range(5)]).arrange(RIGHT, buff=0.2).shift(DOWN * 0.6)
        dl = T("a crash: the run continues from the last saved step", 24, INK).next_to(dw, DOWN, buff=0.2)
        self.go(s, 2, FadeIn(dw), rt=0.5)
        self.mid(s, 2, 0.5, FadeIn(dl), rt=0.4)
        lm = T("no cover for the screen or values: ask what strong looks like", 26, RED).shift(DOWN * 2.3)
        self.go(s, 3, FadeIn(lm), rt=0.5)
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        q = T("Can a great round save a weak one?", 30, VIOLET).shift(UP * 2.0)
        self.go(s, 0, FadeIn(q), rt=0.5)
        a = T("No. Each interviewer votes alone; each round stands on its own.", 28, RED).shift(UP * 0.9)
        self.go(s, 1, FadeIn(a), rt=0.5)
        r = T("prepare each round for what it tests; bring backend years to design", 26, GOLD).shift(DOWN * 0.2)
        self.go(s, 2, FadeIn(r), rt=0.5)
        nx = T("Next, in System design: RAG chatbot at scale: the numbers first", 26, VIOLET).to_edge(DOWN, buff=0.5)
        self.fin(s, 3, FadeIn(nx), rt=0.5)
        self.close(s)
