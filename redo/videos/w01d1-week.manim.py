"""3Blue1Brown-style twin of "A typical week on an AI team" (w01d1-week), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
The week is a sketch: no study measures the hours. Numbers: 60 to 80% of development time on error analysis and evaluation
(Hamel Husain and Shreya Shankar); 4.5% of the January 2026 ads mentioned evaluation.
render: TIMELINE=.../w01d1-week.timeline.json manim -r 2560,1440 --fps 30 w01d1-week.manim.py TypicalWeek"""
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


class TypicalWeek(Scene):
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
        # 1 · A week with the team
        s = "ask"; self.title(1, "A week with the team")
        h = T("One week with the PayRiver assistant team", 32, INK).shift(UP * 2.4)
        self.go(s, 0, Write(h), rt=0.8)
        q = T("Prompts, all day long?", 40, VIOLET).shift(UP * 0.8)
        ad = T("The ads: apps on models", 26, DIM).next_to(q, UP, buff=0.2)
        self.go(s, 1, FadeIn(ad), Write(q), rt=0.8)
        days = VGroup(*[node(d, BLUE, w=1.9, h=0.7, size=24) for d in ["Mon", "Tue", "Wed", "Thu", "Fri"]]).arrange(RIGHT, buff=0.2).shift(DOWN * 0.8)
        hr = T("Their hours: ?", 26, GOLD).next_to(days, DOWN, buff=0.25)
        gd = T("a sketch: job ads + practitioners · no study measures the hours", 24, RED).to_edge(DOWN, buff=0.4)
        self.go(s, 2, LaggedStart(*[FadeIn(d) for d in days], lag_ratio=0.2), FadeIn(hr), rt=1.0)
        self.mid(s, 2, 0.5, FadeIn(gd), rt=0.5)
        self.close(s)

        # 2 · A team and a mechanic
        s = "team"; self.title(2, "A team and a mechanic")
        app = node("PayRiver support assistant", GREEN, w=5.0).shift(UP * 1.8)
        self.go(s, 0, FadeIn(app), rt=0.5)
        nr = T("customers ask about their bills · not always right", 26, RED).next_to(app, DOWN, buff=0.2)
        self.go(s, 1, FadeIn(nr), rt=0.5)
        ch, ar = chain(["listen", "find the fault", "fix, test drive", "hand back the keys"], [BLUE, GOLD, GREEN, VIOLET], w=2.8, buff=0.4, h=0.75, size=24)
        VGroup(ch, ar).shift(DOWN * 0.6)
        mc = T("A car mechanic", 28, DIM).next_to(ch, UP, buff=0.3)
        self.go(s, 2, FadeIn(mc), rt=0.4)
        for k in range(4):
            self.mid(s, 2, 0.15 + 0.2 * k, FadeIn(ch[k]), *([GrowArrow(ar[k - 1])] if k else []), rt=0.5)
        same = T("The AI team works the same way", 30, VIOLET).to_edge(DOWN, buff=0.5)
        self.go(s, 3, FadeIn(same), rt=0.6)
        self.close(s)

        # 3 · Monday and Tuesday
        s = "read"; self.title(3, "Monday and Tuesday")
        m = node("Monday · read 40 real conversations", BLUE, w=6.4, h=0.75, size=26).shift(UP * 2.0)
        nt = T("note each place it went wrong", 24, INK).next_to(m, DOWN, buff=0.15)
        self.go(s, 0, FadeIn(m), rt=0.5)
        self.mid(s, 0, 0.5, FadeIn(nt), rt=0.5)
        cm = T("conversations = the complaints", 24, VIOLET).next_to(nt, DOWN, buff=0.15)
        self.go(s, 1, FadeIn(cm), rt=0.5)
        tu = node("Tuesday · group the notes", GOLD, w=4.6, h=0.75, size=26).shift(DOWN * 0.3 + LEFT * 3.8)
        gr = [("found the wrong document", 3.0, RED), ("other fault", 1.3, DIM), ("other fault", 0.8, DIM)]
        bars = VGroup()
        for k, (l, w, c) in enumerate(gr):
            b = Rectangle(width=w, height=0.4, stroke_width=0, fill_color=c, fill_opacity=0.85).move_to([-0.3, -0.3 - 0.55 * k, 0], aligned_edge=LEFT)
            bars.add(VGroup(b, T(l, 22, c).next_to(b, RIGHT, buff=0.2)))
        self.go(s, 2, FadeIn(tu), rt=0.5)
        self.mid(s, 2, 0.35, LaggedStart(*[GrowFromEdge(b[0], LEFT) for b in bars], lag_ratio=0.3), *[FadeIn(b[1]) for b in bars], rt=1.0)
        fo = T("focus of the week: retrieval, the R in RAG", 28, GREEN).to_edge(DOWN, buff=0.7)
        fr = T("retrieval finds the right document", 22, GREEN).next_to(fo, DOWN, buff=0.12)
        self.go(s, 3, FadeIn(fo), rt=0.5)
        self.mid(s, 3, 0.5, FadeIn(fr), rt=0.5)
        self.close(s)

        # 4 · Wednesday and Thursday
        s = "fix"; self.title(4, "Wednesday and Thursday")
        w = node("Wednesday · change how the documents split", BLUE, w=7.2, h=0.75, size=26).shift(UP * 2.0)
        doc = VGroup(*[Rectangle(width=0.9, height=0.5, stroke_color=BLUE, stroke_width=2) for _ in range(6)]).arrange(RIGHT, buff=0.12).next_to(w, DOWN, buff=0.35)
        self.go(s, 0, FadeIn(w), rt=0.5)
        self.mid(s, 0, 0.4, LaggedStart(*[FadeIn(d) for d in doc], lag_ratio=0.2), rt=0.8)
        hit = doc[3].copy().set_fill(GREEN, opacity=0.7).set_stroke(GREEN)
        self.mid(s, 0, 0.75, FadeIn(hit), rt=0.4)
        ev = VGroup(node("+ 10 test cases", GOLD, w=3.0, h=0.7, size=24), node("Eval suite", GREEN, w=2.6, h=0.7, size=24)).arrange(RIGHT, buff=0.5).shift(LEFT * 2.8 + DOWN * 0.4)
        el = T("saved questions, a check on each answer", 22, GREEN).next_to(ev, DOWN, buff=0.15)
        self.go(s, 1, FadeIn(ev), rt=0.5)
        self.mid(s, 1, 0.5, FadeIn(el), rt=0.5)
        td = T("evals = the test drive, after every change", 26, VIOLET).next_to(el, DOWN, buff=0.3)
        self.go(s, 2, FadeIn(td), rt=0.5)
        th = VGroup(T("Thursday · a cheaper model", 26, GOLD), T("Two models, the same evals", 24, INK), T("compare quality and cost", 24, GREEN)).arrange(DOWN, buff=0.15).shift(RIGHT * 3.6 + DOWN * 0.7)
        self.go(s, 3, FadeIn(th), rt=0.6)
        self.close(s)

        # 5 · Friday, and all week
        s = "ship"; self.title(5, "Friday, and all week")
        f = node("Friday · ship behind a feature flag", GREEN, w=6.4, h=0.75, size=26).shift(UP * 2.0)
        self.go(s, 0, FadeIn(f), rt=0.5)
        wt = VGroup(node("traces", BLUE, w=2.2, h=0.7, size=24), node("Cost dashboard", GOLD, w=3.0, h=0.7, size=24)).arrange(RIGHT, buff=0.6).shift(UP * 0.6)
        tl = T("traces: step-by-step logs of each request", 22, BLUE).next_to(wt, DOWN, buff=0.15)
        self.go(s, 1, FadeIn(wt), FadeIn(tl), rt=0.6)
        kb = T("hand back the keys, keep listening", 26, VIOLET).next_to(tl, DOWN, buff=0.35)
        self.go(s, 2, FadeIn(kb), rt=0.5)
        aw = VGroup(T("All week: agree with product and legal", 28, GOLD), T("It can say this. It must never say that.", 26, INK)).arrange(DOWN, buff=0.15).to_edge(DOWN, buff=0.5)
        self.go(s, 3, FadeIn(aw), rt=0.6)
        self.close(s)

        # 6 · Make a guess
        s = "guess"; self.title(6, "Make a guess")
        q = T("How much of the week was prompt writing? Pause and guess.", 30, VIOLET).shift(UP * 2.5)
        self.go(s, 0, Write(q), rt=1.0)
        a = VGroup(T("prompt writing: very little", 30, RED), T("read, measure, fix: most of the week", 30, GREEN)).arrange(DOWN, buff=0.2).shift(UP * 1.2)
        self.go(s, 1, FadeIn(a[0]), rt=0.5)
        self.mid(s, 1, 0.45, FadeIn(a[1]), rt=0.5)
        hs = T("Hamel Husain and Shreya Shankar", 26, DIM).shift(DOWN * 0.1)
        bar = Rectangle(width=8.0, height=0.5, stroke_color=DIM, stroke_width=2).shift(DOWN * 0.9)
        fill = Rectangle(width=4.8, height=0.5, stroke_width=0, fill_color=GOLD, fill_opacity=0.5).move_to(bar.get_left(), aligned_edge=LEFT)
        fill2 = Rectangle(width=1.6, height=0.5, stroke_width=0, fill_color=GOLD, fill_opacity=0.9).next_to(fill, RIGHT, buff=0)
        pl = T("60 to 80% of development time on error analysis and evaluation", 24, GOLD).next_to(bar, DOWN, buff=0.2)
        self.go(s, 2, FadeIn(hs), Create(bar), rt=0.6)
        self.mid(s, 2, 0.35, FadeIn(fill), FadeIn(fill2), FadeIn(pl), rt=0.8)
        ea = T("error analysis: read real outputs, sort the failures into types", 26, VIOLET).to_edge(DOWN, buff=0.5)
        self.go(s, 3, FadeIn(ea), rt=0.6)
        self.close(s)

        # 7 · Ads lag the work
        s = "gap"; self.title(7, "Ads lag the work")
        h = T("The skill that barely showed up in the ads: evals", 30, INK).shift(UP * 2.4)
        self.go(s, 0, FadeIn(h), rt=0.6)
        L = VGroup(T("January 2026 ads", 24, DIM), MathTex(r"4.5\%", font_size=80, color=RED), T("mentioned evaluation", 24, RED)).arrange(DOWN, buff=0.15).shift(LEFT * 3.4 + UP * 0.2)
        R = VGroup(T("the week", 24, DIM), MathTex(r"60\text{ to }80\%", font_size=64, color=GREEN), T("of development time", 24, GREEN)).arrange(DOWN, buff=0.15).shift(RIGHT * 3.4 + UP * 0.2)
        self.go(s, 1, FadeIn(L), rt=0.6)
        self.mid(s, 1, 0.5, FadeIn(R), rt=0.6)
        lag = VGroup(T("the ads lag the real work", 28, GOLD), T("good news: few candidates prepare", 28, GREEN)).arrange(DOWN, buff=0.15).shift(DOWN * 1.5)
        self.go(s, 2, FadeIn(lag[0]), rt=0.5)
        self.mid(s, 2, 0.5, FadeIn(lag[1]), rt=0.5)
        gd = T("Guardrail: the week is a sketch. No study measures it.", 24, RED).to_edge(DOWN, buff=0.35)
        self.go(s, 3, FadeIn(gd), rt=0.5)
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        h = T("Prompts all day? No.", 40, RED).shift(UP * 2.3)
        self.go(s, 0, Write(h), rt=0.7)
        m = T("Read the outputs, measure, and fix", 36, GREEN).shift(UP * 1.0)
        self.go(s, 1, Write(m), rt=0.8)
        ch, ar = chain(["listen", "find the fault", "fix", "test", "watch"], [BLUE, GOLD, GREEN, GREEN, VIOLET], w=2.1, buff=0.35, h=0.7, size=24)
        VGroup(ch, ar).shift(DOWN * 0.5)
        self.go(s, 2, LaggedStart(*[FadeIn(c) for c in ch], lag_ratio=0.3), Create(ar), rt=1.4)
        nx = T("Next: which of your skills carry over", 28, DIM).to_edge(DOWN, buff=0.5)
        self.go(s, 3, FadeIn(nx), rt=0.5)
        self.close(s)
