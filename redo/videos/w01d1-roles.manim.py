"""3Blue1Brown-style twin of "Four jobs that sound alike" (w01d1-roles), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
PayRiver is a made-up bill-payment company.
render: TIMELINE=.../w01d1-roles.timeline.json manim -r 2560,1440 --fps 30 w01d1-roles.manim.py FourJobs"""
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


class FourJobs(Scene):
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
        # 1 · The question
        s = "ask"; self.title(1, "The question")
        ti = ["Data scientist", "ML engineer", "AI engineer", "AI researcher"]
        cs = [BLUE, GOLD, GREEN, VIOLET]
        tv = VGroup(*[node(t, c, w=3.0, h=0.8, size=28) for t, c in zip(ti, cs)]).arrange(RIGHT, buff=0.25).shift(UP * 1.2)
        for k in range(4):
            self.mid(s, 0, 0.05 + 0.22 * k, FadeIn(tv[k], shift=DOWN * 0.2), rt=0.5)
        al = T("Four titles. All four work with models.", 32, INK).shift(DOWN * 0.3)
        self.go(s, 1, FadeIn(al), rt=0.6)
        self.mid(s, 1, 0.5, *[tv[k].animate.shift(UP * 0.25 * ((-1) ** k)) for k in range(4)], rt=0.6)
        q = T("What does an AI engineer do?", 40, VIOLET).to_edge(DOWN, buff=0.7)
        self.go(s, 2, Write(q), rt=0.8)
        self.close(s)

        # 2 · Monday at PayRiver
        s = "ads"; self.title(2, "Monday at PayRiver")
        co = T("PayRiver, a made-up bill-payment company", 28, DIM).shift(UP * 2.5)
        me = node("You: a backend developer", BLUE, w=4.4).shift(LEFT * 3.6 + UP * 1.3)
        self.go(s, 0, FadeIn(co), FadeIn(me), rt=0.7)
        mg = node("Your manager", GOLD, w=3.0).shift(RIGHT * 3.6 + UP * 1.3)
        wn = T("wants: a support assistant", 24, GOLD).next_to(mg, DOWN, buff=0.15)
        ads = VGroup(*[node(t, BLUE, w=4.0, h=0.7, size=22) for t in ["AI Engineer, Payments Support", "Machine Learning Engineer", "Data Scientist, AI"]]).arrange(DOWN, buff=0.2).shift(DOWN * 0.6)
        q = T("Which one is the job that we need?", 28, VIOLET).next_to(ads, DOWN, buff=0.3)
        self.go(s, 1, FadeIn(mg), FadeIn(wn), rt=0.6)
        self.mid(s, 1, 0.35, LaggedStart(*[FadeIn(a) for a in ads], lag_ratio=0.3), rt=1.0)
        self.mid(s, 1, 0.75, FadeIn(q), rt=0.5)
        mx = T("the titles mix them up", 26, RED).next_to(ads, RIGHT, buff=0.4)
        self.go(s, 2, FadeIn(mx), rt=0.5)
        w = T("The wish: a quick test that sorts any role", 30, GREEN).to_edge(DOWN, buff=0.35)
        self.go(s, 3, FadeIn(w), rt=0.6)
        self.close(s)

        # 3 · Read the title?
        s = "title"; self.title(3, "Read the title?")
        h = T("Just read the title?", 36, INK).shift(UP * 2.5)
        self.go(s, 0, Write(h), rt=0.7)
        ad = VGroup(T("One ad", 24, DIM), node("Title: AI engineer", GREEN, w=4.4, h=0.7, size=26),
                    node("Train and retrain fraud models on labeled transactions.", GOLD, w=8.8, h=0.7, size=24)).arrange(DOWN, buff=0.2).shift(UP * 0.8)
        self.go(s, 1, FadeIn(ad[0]), FadeIn(ad[1]), rt=0.6)
        self.mid(s, 1, 0.2, FadeIn(ad[2]), rt=0.6)
        g = T("Which job is that? Pause and guess.", 30, VIOLET).shift(DOWN * 0.7)
        self.mid(s, 1, 0.7, FadeIn(g), rt=0.5)
        ch, ar = chain(["Training data", "ships a model"], [GOLD, GOLD], w=3.2, buff=1.0, h=0.7, size=26)
        VGroup(ch, ar).shift(DOWN * 1.0)
        ml = T("ML engineering, whatever the title", 28, GOLD).next_to(ch, DOWN, buff=0.25)
        self.go(s, 2, FadeOut(g), FadeIn(ch), GrowArrow(ar[0]), rt=0.7)
        self.mid(s, 2, 0.5, FadeIn(ml), rt=0.5)
        tl = T("The title is a label. The duties tell the truth.", 30, GREEN).to_edge(DOWN, buff=0.35)
        self.go(s, 3, FadeIn(tl), rt=0.6)
        self.close(s)

        # 4 · A car and its engine
        s = "engine"; self.title(4, "A car and its engine")
        h = T("A car company buys its engines", 32, INK).shift(UP * 2.6)
        self.go(s, 0, FadeIn(h), rt=0.6)
        sup = node("Engine supplier", GOLD, w=3.2).shift(LEFT * 4.2 + UP * 1.0)
        eng = node("Engine", VIOLET, w=2.2).shift(LEFT * 0.6 + UP * 1.0)
        car = node("Car team", GREEN, w=2.6).shift(RIGHT * 3.0 + UP * 1.0)
        an = node("Analyst", BLUE, w=2.4).shift(RIGHT * 3.0 + DOWN * 0.7)
        a1, a2 = arrow(sup.get_right(), eng.get_left()), arrow(eng.get_right(), car.get_left())
        self.mid(s, 0, 0.4, FadeIn(sup), FadeIn(eng), FadeIn(car), GrowArrow(a1), GrowArrow(a2), rt=0.9)
        self.go(s, 1, FadeIn(an), rt=0.5)
        mp = [("engine = the model", VIOLET), ("supplier = ML engineer", GOLD), ("analyst = data scientist", BLUE), ("car team = AI engineer · crash tests = evals", GREEN)]
        mv = VGroup(*[T(t, 26, c) for t, c in mp]).arrange(DOWN, buff=0.15, aligned_edge=LEFT).shift(LEFT * 2.8 + DOWN * 1.3)
        for k in range(4):
            self.go(s, k + 2, FadeIn(mv[k], shift=RIGHT * 0.2), rt=0.5)
        br = T("This engine can answer the same question differently", 26, RED).to_edge(DOWN, buff=0.3)
        self.go(s, 6, FadeIn(br), rt=0.6)
        self.close(s)

        # 5 · Two questions
        s = "sort"; self.title(5, "Two questions")
        h = T("What does it start with? What does it ship?", 34, VIOLET).shift(UP * 2.5)
        self.go(s, 0, Write(h), rt=0.9)
        rs = [("data scientist", "Business data", "answers", BLUE), ("ML engineer", "Training data", "a trained model", GOLD), ("AI engineer", "a trained model", "a product feature", GREEN)]
        rws = VGroup()
        for who, a, b, c in rs:
            na, nb = node(a, c, w=3.2, h=0.7, size=24), node(b, c, w=3.2, h=0.7, size=24)
            rws.add(VGroup(T(who, 28, c).set_width(2.6) if False else T(who, 28, c), na, Arrow(LEFT, RIGHT, stroke_width=3, color=DIM, max_tip_length_to_length_ratio=0.2), nb))
        for r in rws:
            r[0].move_to([-4.6, 0, 0]); r[1].move_to([-1.4, 0, 0]); r[2].put_start_and_end_on(LEFT * 0.15 + RIGHT * 0.25, RIGHT * 1.35); r[3].move_to([3.2, 0, 0])
        for k, r in enumerate(rws):
            r.shift(UP * (1.1 - 1.0 * k))
        for k in range(3):
            self.go(s, k + 1, FadeIn(rws[k], shift=RIGHT * 0.2), rt=0.6)
        so = T("The support assistant needs an AI engineer", 30, GREEN).to_edge(DOWN, buff=0.5)
        self.go(s, 4, FadeIn(so), SurroundingRectangle(rws[2], color=GREEN, buff=0.12).animate.set_stroke(opacity=1) if False else Create(SurroundingRectangle(rws[2], color=GREEN, buff=0.12)), rt=0.7)
        self.close(s)

        # 6 · Name it
        s = "name"; self.title(6, "Name it")
        h = T("These ideas have names", 34, INK).shift(UP * 2.6)
        self.go(s, 0, FadeIn(h), rt=0.5)
        fm = node("Foundation model", VIOLET, w=3.8).shift(UP * 0.4 + LEFT * 2.2)
        fl = T("a lab trains it · months, millions of dollars", 24, VIOLET).next_to(fm, RIGHT, buff=0.3)
        self.go(s, 1, FadeIn(fm), rt=0.5)
        self.mid(s, 1, 0.5, FadeIn(fl), rt=0.5)
        line = DashedLine(LEFT * 6.2, RIGHT * 6.2, color=GOLD).shift(DOWN * 0.5)
        ll = T("the API line", 26, GOLD).move_to(line.get_left() + RIGHT * 1.1 + DOWN * 0.3)
        self.go(s, 2, Create(line), FadeIn(ll), rt=0.8)
        ab = T("above: AI engineers", 28, GREEN).shift(UP * 1.6 + RIGHT * 3.4)
        be = T("below: ML engineers, researchers", 28, GOLD).shift(DOWN * 1.4)
        self.go(s, 3, FadeIn(ab), FadeIn(be), rt=0.6)
        self.close(s)

        # 7 · Where it stops
        s = "limits"; self.title(7, "Where it stops")
        h = T("Where does this picture stop working?", 34, INK).shift(UP * 2.5)
        self.go(s, 0, Write(h), rt=0.7)
        r = rows([("1", "The line is soft: AI engineers fine-tune, researchers build apps", INK),
                  ("2", "one ad: app work + platform work", INK), ("3", "Ads lag the work: evals fill the week", GOLD)], size=26, buff=0.5).shift(DOWN * 0.2)
        for k in range(3):
            self.go(s, k + 1, FadeIn(r[k], shift=RIGHT * 0.2), rt=0.6)
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        h = T("So what does an AI engineer do?", 36, INK).shift(UP * 2.5)
        self.go(s, 0, Write(h), rt=0.8)
        sh = VGroup(T("data scientists ship answers", 30, BLUE), T("ML engineers ship models", 30, GOLD), T("AI engineers ship products on models", 32, GREEN)).arrange(DOWN, buff=0.2).shift(UP * 0.8)
        for k, f in enumerate((0.0, 0.3, 0.6)):
            self.mid(s, 1, f, FadeIn(sh[k]), rt=0.5)
        t = T("Sort a role by what it starts with, and what it ships.", 30, VIOLET).shift(DOWN * 0.9)
        self.go(s, 2, Write(t), rt=0.9)
        f = T("How many real jobs have each shape?", 28, GOLD).shift(DOWN * 2.0)
        nx = T("Next: count a big pile of job ads", 26, DIM).to_edge(DOWN, buff=0.4)
        self.go(s, 3, FadeIn(f), rt=0.5)
        self.mid(s, 3, 0.6, FadeIn(nx), rt=0.5)
        self.close(s)
