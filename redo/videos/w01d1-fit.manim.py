"""3Blue1Brown-style twin of "Why your backend skills carry over" (w01d1-fit), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
The skill mapping comes from this course, which reads the ads; it is not a survey.
render: TIMELINE=.../w01d1-fit.timeline.json manim -r 2560,1440 --fps 30 w01d1-fit.manim.py BackendCarries"""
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


class BackendCarries(Scene):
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
        # 1 · You, at PayRiver
        s = "ask"; self.title(1, "You, at PayRiver")
        me = node("Your backend", BLUE, w=3.0).shift(LEFT * 3.8 + UP * 1.0)
        kn = VGroup(*[T(t, 26, INK) for t in ["APIs", "retries", "Postgres and logs"]]).arrange(DOWN, buff=0.15).next_to(me, DOWN, buff=0.3)
        self.go(s, 0, FadeIn(me), rt=0.5)
        self.mid(s, 0, 0.5, LaggedStart(*[FadeIn(k) for k in kn], lag_ratio=0.4), rt=1.2)
        app = node("The PayRiver app", GREEN, w=3.4).shift(RIGHT * 2.8 + UP * 1.0)
        md = node("A model joins", VIOLET, w=3.0).next_to(app, DOWN, buff=0.8)
        ml = arrow(md.get_top(), app.get_bottom(), color=VIOLET)
        self.go(s, 1, FadeIn(app), FadeIn(md), GrowArrow(ml), rt=0.8)
        q = T("Do you start from zero?", 40, VIOLET).to_edge(DOWN, buff=0.9)
        self.mid(s, 1, 0.6, Write(q), rt=0.8)
        hold = T("hold that question", 26, DIM).next_to(q, DOWN, buff=0.2)
        self.go(s, 2, FadeIn(hold), rt=0.5)
        self.close(s)

        # 2 · One unusual dependency
        s = "dep"; self.title(2, "One unusual dependency")
        code = node("Your code", BLUE, w=2.8).shift(LEFT * 3.4 + UP * 1.0)
        api = node("The model API", VIOLET, w=3.2).shift(RIGHT * 3.0 + UP * 1.0)
        ln = arrow(code.get_right(), api.get_left())
        h = T("One unusual dependency: the model API", 30, VIOLET).next_to(VGroup(code, api), UP, buff=0.5)
        self.go(s, 0, FadeIn(code), FadeIn(api), GrowArrow(ln), FadeIn(h), rt=0.9)
        tr = VGroup(T("slow", 30, GOLD), T("costs money on every call", 30, GOLD), T("and worse: sometimes wrong", 30, RED)).arrange(DOWN, buff=0.2).next_to(api, DOWN, buff=0.45)
        for k, f in enumerate((0.0, 0.3, 0.6)):
            self.mid(s, 1, f, FadeIn(tr[k], shift=UP * 0.15), rt=0.5)
        ads = T("the ads ask for: retries and cost control", 28, GREEN).to_edge(DOWN, buff=0.6)
        self.go(s, 2, FadeIn(ads), rt=0.6)
        self.close(s)

        # 3 · A brilliant contractor
        s = "contractor"; self.title(3, "A brilliant contractor")
        c = node("A brilliant contractor", GOLD, w=4.2).shift(UP * 2.0)
        ct = T("slow · charges for every job · now and then wrong", 26, GOLD).next_to(c, DOWN, buff=0.2)
        self.go(s, 0, FadeIn(c), FadeIn(ct), rt=0.7)
        hb = [("give clear instructions", BLUE), ("ask again when no reply comes", BLUE), ("never pay for one job twice", BLUE), ("keep a written record", BLUE)]
        hv = VGroup(*[node(t, c_, w=5.4, h=0.6, size=24) for t, c_ in hb]).arrange(DOWN, buff=0.18).shift(DOWN * 0.6)
        for k, f in enumerate((0.15, 0.35, 0.6, 0.85)):
            self.mid(s, 1, f, FadeIn(hv[k], shift=RIGHT * 0.2), rt=0.5)
        mp = T("contractor = the model API · your habits = your backend skills", 28, VIOLET).to_edge(DOWN, buff=0.4)
        self.go(s, 2, Write(mp), rt=0.9)
        self.close(s)

        # 4 · Map the skills
        s = "map"; self.title(4, "Map the skills")
        h = T("Backend work you know  →  agent work", 32, INK).shift(UP * 2.5)
        src = T("From this course, which reads the ads. Not a survey.", 22, DIM).next_to(h, DOWN, buff=0.15)
        self.go(s, 0, Write(h), rt=0.8)
        self.mid(s, 0, 0.6, FadeIn(src), rt=0.5)
        m = [("API design", "tool design: clear names and inputs"), ("retries · rate limits", "as for any unreliable dependency"), ("idempotency", "a repeated call has no extra effect")]
        rws = VGroup()
        for a, b in m:
            rws.add(VGroup(node(a, BLUE, w=3.6, h=0.7, size=24), T("→", 34, DIM), T(b, 26, GREEN)).arrange(RIGHT, buff=0.35))
        rws.arrange(DOWN, buff=0.35, aligned_edge=LEFT).shift(DOWN * 0.1 + LEFT * 0.3)
        for k in range(3):
            self.go(s, k + 1, FadeIn(rws[k], shift=RIGHT * 0.2), rt=0.6)
        tw = T("the agent calls “schedule payment” twice: one payment", 26, GOLD).to_edge(DOWN, buff=0.5)
        self.mid(s, 3, 0.5, FadeIn(tw), rt=0.5)
        self.close(s)

        # 5 · Three more
        s = "more"; self.title(5, "Three more")
        m = [("durable workflow", "survives crashes and restarts · long agent runs · approval steps"), ("SQL and Postgres", "vector search · the storage of test sets"), ("tracing", "traces → raw material for evals")]
        rws = VGroup()
        for a, b in m:
            rws.add(VGroup(node(a, BLUE, w=3.6, h=0.7, size=24), T(b, 24, GREEN)).arrange(RIGHT, buff=0.4))
        rws.arrange(DOWN, buff=0.55, aligned_edge=LEFT).shift(UP * 0.3 + LEFT * 0.4)
        self.go(s, 0, FadeIn(rws[0], shift=RIGHT * 0.2), rt=0.6)
        tp = T("Temporal is one such tool", 22, DIM).next_to(rws[0], DOWN, buff=0.12).align_to(rws[0][1], LEFT)
        self.mid(s, 0, 0.4, FadeIn(tp), rt=0.5)
        self.go(s, 1, FadeIn(rws[1], shift=RIGHT * 0.2), rt=0.6)
        self.go(s, 2, FadeIn(rws[2], shift=RIGHT * 0.2), rt=0.6)
        self.close(s)

        # 6 · What is new
        s = "new"; self.title(6, "What is new")
        h = T("Same input, different output", 38, RED).shift(UP * 2.5)
        self.go(s, 0, Write(h), rt=0.8)
        q = T("“When is my bill due?” (twice)", 30, GOLD).shift(UP * 1.5)
        self.go(s, 1, FadeIn(q), rt=0.5)
        r1 = VGroup(T("run 1", 24, DIM), node("Your bill is due on the 5th.", BLUE, w=5.6, h=0.65, size=26)).arrange(RIGHT, buff=0.3)
        r2 = VGroup(T("run 2", 24, DIM), node("Your payment is due March 5.", BLUE, w=5.6, h=0.65, size=26)).arrange(RIGHT, buff=0.3)
        rr = VGroup(r1, r2).arrange(DOWN, buff=0.25).shift(UP * 0.3)
        self.go(s, 2, FadeIn(r1), rt=0.5)
        self.mid(s, 2, 0.5, FadeIn(r2), rt=0.5)
        ae = VGroup(T("An exact assert", 28, RED), T("assertEquals: fails on one right answer", 24, RED)).arrange(DOWN, buff=0.1).shift(LEFT * 3.4 + DOWN * 1.6)
        self.go(s, 3, FadeIn(ae), rt=0.6)
        ev = VGroup(T("An eval", 28, GREEN), T("gives the 5th as the due date → pass", 24, GREEN)).arrange(DOWN, buff=0.1).shift(RIGHT * 3.2 + DOWN * 1.6)
        self.go(s, 4, FadeIn(ev), rt=0.6)
        su = T("the eval suite of the PayRiver team", 22, DIM).next_to(ev, DOWN, buff=0.15)
        self.mid(s, 4, 0.6, FadeIn(su), rt=0.5)
        self.close(s)

        # 7 · The moral
        s = "moral"; self.title(7, "The moral")
        h = T("Do you start from zero? No.", 40, GREEN).shift(UP * 2.3)
        self.go(s, 0, Write(h), rt=0.8)
        a = T("much of it: backend work that you already know", 30, BLUE).shift(UP * 1.0)
        b = T("new: an answer that varies, so evals", 30, GOLD).next_to(a, DOWN, buff=0.3)
        self.go(s, 1, FadeIn(a), rt=0.5)
        self.mid(s, 1, 0.55, FadeIn(b), rt=0.5)
        c = T("Back to Monday: you know where you fit", 32, VIOLET).shift(DOWN * 1.0)
        self.go(s, 2, FadeIn(c), rt=0.6)
        nx = T("Next: How an LLM writes text", 28, DIM).to_edge(DOWN, buff=0.5)
        self.go(s, 3, FadeIn(nx), rt=0.5)
        self.close(s)
