"""3Blue1Brown-style twin of "From "JSON please" to constrained decoding" (w03d4-shape), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
render: TIMELINE=.../w03d4-shape.timeline.json manim -r 2560,1440 --fps 30 w03d4-shape.manim.py ShapeJson"""
import json, os
from manim import *

TL = json.load(open(os.environ["TIMELINE"]))
SC = {s["id"]: s for s in TL["scenes"]}
BG, INK, DIM = "#0f1013", "#ece6da", "#6b6f7a"
BLUE, GREEN, RED, GOLD, VIOLET = "#58c4dd", "#83c167", "#fc6255", "#f0c674", "#b294f0"
config.background_color = BG

# Scripts write plain text with a little markup; tex() turns it into LaTeX, so "$5" stays a price, not math.
TEX_ESC = {"\\": r"\textbackslash{}", "&": r"\&", "%": r"\%", "$": r"\$", "#": r"\#", "_": r"\_",
           "{": r"\{", "}": r"\}", "~": r"\textasciitilde{}", "^": r"\textasciicircum{}"}
TEX_SUB = [("<b>", r"\textbf{"), ("</b>", "}"), ("<i>", r"\emph{"), ("</i>", "}"), ("<tt>", r"\texttt{"), ("</tt>", "}"),
           ("“", "``"), ("”", "''"), ("’", "'"), ("→", r"$\rightarrow$"), ("←", r"$\leftarrow$"), ("⇒", r"$\Rightarrow$"), ("    ", r"\quad ")]


def tex(s):
    s = "".join(TEX_ESC.get(c, c) for c in s)
    for a, b in TEX_SUB:
        s = s.replace(a, b)
    return s


def T(s, size=36, color=INK):
    return Tex(tex(s), font_size=size, color=color)


def node(label, color, w=2.3, h=0.9, size=30):
    box = RoundedRectangle(corner_radius=0.18, width=w, height=h, stroke_color=color, stroke_width=3, fill_color=color, fill_opacity=0.12)
    return VGroup(box, T(label, size)).arrange(ORIGIN)


def arrow(a, b, color=INK, buff=0.12):
    return Arrow(a.get_right() if a.get_x() < b.get_x() else a.get_left(), b.get_left() if a.get_x() < b.get_x() else b.get_right(),
                 buff=buff, stroke_width=4, color=color, max_tip_length_to_length_ratio=0.12)


def person(color, r=0.3):
    return VGroup(Circle(r, color=color, fill_opacity=0.3), RoundedRectangle(corner_radius=0.2, width=r * 2.8, height=r * 2.6, color=color, fill_opacity=0.15)).arrange(DOWN, buff=0.08)


class ShapeJson(Scene):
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

    def close(self, sid):
        self.until(SC[sid]["end"] - 0.55)
        if self.mobjects:
            self.play(*[FadeOut(m) for m in self.mobjects], run_time=0.45)
        self.until(SC[sid]["end"])

    def title(self, n, text):
        self.add(T(f"<b>{n}</b>    {text}", 28, DIM).to_corner(UL, buff=0.45))

    def travel(self, a, color=GOLD, rt=0.9):  # a dot along an arrow
        d = Dot(color=color, radius=0.1).move_to(a.get_start())
        self.add(d)
        self.play(MoveAlongPath(d, Line(a.get_start(), a.get_end())), run_time=rt)
        self.remove(d)

    def bubble(self, text, color, size=30):
        t = T(text, size, color)
        box = RoundedRectangle(corner_radius=0.2, width=t.width + 0.5, height=t.height + 0.4, stroke_color=color, stroke_width=2.5, fill_color=color, fill_opacity=0.1)
        return VGroup(box, t)


    def construct(self):
        GOOD = '<tt>{"amount": 120.5, "due_date": "2026-11-20"}</tt>'

        # 1 · The question
        s = "ask"; self.title(1, "The question")
        sam, code, model = person(GOLD), node("Your code", GREEN, w=2.6), node("Claude", BLUE, w=2.2)
        VGroup(sam, code, model).arrange(RIGHT, buff=2.2).shift(DOWN * 0.4)
        a1, a2 = arrow(sam, code, GOLD), arrow(code, model)
        mail = self.bubble("“Please pay 120.50 on 20 November.”", GOLD, 28).next_to(VGroup(sam, code), UP, buff=0.7)
        self.go(s, 0, FadeIn(sam), FadeIn(code), FadeIn(model), GrowArrow(a1), GrowArrow(a2), FadeIn(mail))
        rep = self.bubble("Sure! Here it is: " + GOOD, BLUE, 24).next_to(model, DOWN, buff=0.8).shift(LEFT * 2.2)
        self.play(FadeIn(rep, shift=UP * 0.2), run_time=0.6)
        crash = T("<tt>json.loads</tt>: crash on email 47", 30, RED).next_to(rep, DOWN, buff=0.4)
        self.play(FadeIn(crash), rep[0].animate.set_stroke(RED), run_time=0.6)
        hd = T("Why does the parser crash?", 40).to_edge(UP, buff=1.2)
        self.go(s, 1, FadeOut(mail), Write(hd))
        self.close(s)

        # 2 · JSON please
        s = "hope"; self.title(2, "JSON please")
        pr = self.bubble("“Read this email, and reply in JSON.”", VIOLET, 32).to_edge(UP, buff=1.2)
        self.go(s, 0, FadeIn(pr, shift=DOWN * 0.2))
        rows = VGroup(T(GOOD, 28, GREEN), T("Sure! Here it is: " + GOOD, 28, RED), T("a code fence around the JSON", 28, RED),
                      T('<tt>{"amount": 120.5, "pay_on": "2026-11-20"}</tt>', 28, RED)).arrange(DOWN, aligned_edge=LEFT, buff=0.42).shift(DOWN * 0.1 + LEFT * 0.4)
        marks = VGroup(*[T("ok" if i == 0 else "fails", 26, GREEN if i == 0 else RED).next_to(r, RIGHT, buff=0.5) for i, r in enumerate(rows)])
        self.go(s, 1, FadeIn(rows[0], shift=RIGHT * 0.2), FadeIn(marks[0]))
        self.go(s, 2, FadeIn(rows[1], shift=RIGHT * 0.2), FadeIn(marks[1]))
        self.go(s, 3, FadeIn(rows[2], shift=RIGHT * 0.2), FadeIn(marks[2]))
        self.play(FadeIn(rows[3], shift=RIGHT * 0.2), FadeIn(marks[3]), run_time=0.6)
        tail = T("A polite request is still only a request.", 34, GOLD).to_edge(DOWN, buff=0.6)
        self.go(s, 4, Write(tail))
        self.close(s)

        # 3 · One in fifty
        s = "scale"; self.title(3, "One in fifty")
        eq = T("10,000 emails a day    ×    1 in 50 fails", 40).shift(UP * 1.2)
        self.go(s, 0, Write(eq))
        n = Integer(0, font_size=96, color=RED).shift(DOWN * 0.2)
        lab = T("crashes, every day", 34, RED).next_to(n, DOWN, buff=0.35)
        self.go(s, 1, FadeIn(n), FadeIn(lab), rt=0.4)
        self.play(ChangeDecimalToValue(n, 200), run_time=1.6, rate_func=linear)
        ex = T("example numbers, real math", 26, DIM).next_to(lab, DOWN, buff=0.3)
        self.play(FadeIn(ex), run_time=0.4)
        tail = T("A parser that fails one time in fifty fails many times a day.", 32, GOLD).to_edge(DOWN, buff=0.6)
        self.go(s, 2, Write(tail))
        self.close(s)

        # 4 · Send a schema
        s = "schema"; self.title(4, "Send a schema")
        hd = T("Stop asking. Send a JSON schema.", 42).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(hd))
        sch = VGroup(T('<tt>"amount":</tt>    a number', 32, VIOLET), T('<tt>"due_date":</tt>    a string', 32, VIOLET),
                     T("both required", 32, VIOLET)).arrange(DOWN, aligned_edge=LEFT, buff=0.3)
        box = SurroundingRectangle(sch, color=VIOLET, buff=0.35, corner_radius=0.15)
        g = VGroup(box, sch).shift(LEFT * 3.4 + DOWN * 0.3)
        self.go(s, 1, Create(box), LaggedStart(*[FadeIn(r, shift=RIGHT * 0.15) for r in sch], lag_ratio=0.3), rt=1.2)
        rep = self.bubble(GOOD, GREEN, 26).shift(RIGHT * 3.0 + DOWN * 0.3)
        ar = Arrow(g.get_right(), rep.get_left(), buff=0.2, color=INK, stroke_width=4)
        self.go(s, 2, GrowArrow(ar), FadeIn(rep, shift=LEFT * 0.2))
        name = T("<b>structured output</b>: the reply must match the schema", 32, GREEN).to_edge(DOWN, buff=0.8)
        self.play(Write(name), run_time=0.8)
        self.close(s)

        # 5 · A paper form
        s = "form"; self.title(5, "A paper form")
        hd = T("Think of a paper form.", 42).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(hd))
        page = Rectangle(width=2.6, height=3.2, color=GOLD, fill_opacity=0.08).shift(LEFT * 3.6 + DOWN * 0.4)
        pl = T("JSON please: a blank page", 28, GOLD).next_to(page, DOWN, buff=0.3)
        self.go(s, 1, Create(page), FadeIn(pl))
        form = Rectangle(width=4.4, height=3.2, color=GREEN, fill_opacity=0.08).shift(RIGHT * 2.8 + DOWN * 0.4)
        fl = T("a schema: a form with boxes", 28, GREEN).next_to(form, DOWN, buff=0.3)
        fields = VGroup(*[VGroup(T(a, 26), RoundedRectangle(corner_radius=0.08, width=1.7, height=0.5, color=c).set_fill(c, 0.1)).arrange(RIGHT, buff=0.3)
                          for a, c in [("amount", BLUE), ("due date", BLUE), ("intent", VIOLET)]]).arrange(DOWN, aligned_edge=RIGHT, buff=0.35).move_to(form)
        drop = T("pay bill  v", 22, VIOLET).move_to(fields[2][1])
        self.go(s, 2, Create(form), FadeIn(fl), LaggedStart(*[FadeIn(f) for f in fields], lag_ratio=0.3), FadeIn(drop), rt=1.2)
        poem = self.bubble("“Roses are red, the invoice is due...”", RED, 26).next_to(form, UP, buff=0.25)
        self.go(s, 3, FadeIn(poem, shift=DOWN * 0.2))
        no = Cross(poem, stroke_color=RED, stroke_width=5)
        self.play(Create(no), run_time=0.5)
        self.close(s)

        # 6 · Constrained decoding
        s = "mask"; self.title(6, "Constrained decoding")
        hd = T("One token at a time", 42).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(hd))
        so = T('reply so far:    <tt>{"amount":</tt>', 34).next_to(hd, DOWN, buff=0.5)
        cand = [("42", 0.52), ("about", 0.31), ('"', 0.11), ("}", 0.06)]
        rows, bars = VGroup(), []
        for i, (tok, p) in enumerate(cand):
            lab = T("<tt>" + tok + "</tt>", 32).move_to(LEFT * 3.4 + DOWN * (-0.9 + i * 0.7))
            bg = Rectangle(width=6.0, height=0.42, stroke_color=DIM, stroke_width=1.5).next_to(lab, RIGHT, buff=0.6).align_to(LEFT * 2.4, LEFT)
            bar = Rectangle(width=6.0 * p, height=0.42, stroke_width=0, fill_color=VIOLET, fill_opacity=0.75).align_to(bg, LEFT).align_to(bg, DOWN)
            val = DecimalNumber(p, num_decimal_places=2, font_size=28, color=INK).next_to(bg, RIGHT, buff=0.3)
            rows.add(VGroup(lab, bg, bar, val)); bars.append(bar)
        self.go(s, 1, FadeIn(so), LaggedStart(*[FadeIn(r) for r in rows], lag_ratio=0.25), rt=1.4)
        self.go(s, 2, Indicate(rows[0][0], color=GOLD), Indicate(rows[1][0], color=GOLD), rt=1.0)
        rule = T("the schema: a number comes next", 30, BLUE).next_to(rows, DOWN, buff=0.45)
        self.go(s, 3, FadeIn(rule))
        self.play(*[r[0].animate.set_color(RED) for r in rows[1:]], *[r[2].animate.stretch_to_fit_width(0.01).align_to(r[1], LEFT) for r in rows[1:]],
                  *[ChangeDecimalToValue(r[3], 0) for r in rows[1:]], run_time=1.0)
        blocked = T("every other token: chance set to 0", 28, RED).next_to(rule, DOWN, buff=0.2)
        self.play(FadeIn(blocked), run_time=0.4)
        so2 = T('reply so far:    <tt>{"amount": 42</tt>', 34).move_to(so)
        self.go(s, 4, rows[0][0].animate.set_color(GREEN), bars[0].animate.set_fill(GREEN), Transform(so, so2))
        name = T("<b>constrained decoding</b>: only tokens that fit the schema", 32, GREEN).to_edge(DOWN, buff=0.5)
        self.play(Write(name), run_time=0.8)
        self.close(s)

        # 7 · What it costs
        s = "limits"; self.title(7, "What it costs")
        hd = T("What it costs", 42).to_edge(UP, buff=1.2)
        items = VGroup(T("First call: Claude builds a grammar, so that call is slower.", 30, GOLD), T("Then the grammar stays cached for 24 h.", 30, GOLD),
                       T("Claude schema rules: <tt>additionalProperties: false</tt> on every object.", 30, VIOLET),
                       T("<tt>minimum</tt> or <tt>maximum</tt>: a 400. The SDK checks those limits later.", 30, VIOLET),
                       T("OpenAI: JSON mode only parses. Structured outputs enforce your schema.", 30, GREEN)).arrange(DOWN, aligned_edge=LEFT, buff=0.42).shift(DOWN * 0.1)
        self.go(s, 0, Write(hd), FadeIn(items[0], shift=RIGHT * 0.2))
        self.until((self.line(s, 0) + self.line(s, 1)) / 2 + 0.8)
        self.play(FadeIn(items[1], shift=RIGHT * 0.2), run_time=0.6)
        self.go(s, 1, FadeIn(items[2], shift=RIGHT * 0.2))
        self.until((self.line(s, 1) + self.line(s, 2)) / 2)
        self.play(FadeIn(items[3], shift=RIGHT * 0.2), run_time=0.6)
        self.go(s, 2, FadeIn(items[4], shift=RIGHT * 0.2))
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        q = T("Back to email 47. Polite is not a format.", 38).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(q))
        m1 = T("Never hope for JSON. Send a schema.", 40, GREEN).shift(UP * 0.4)
        self.go(s, 1, FadeIn(m1, shift=UP * 0.2))
        m2 = T("The mask controls the form. The scores still control the content.", 34, GOLD).next_to(m1, DOWN, buff=0.6)
        self.go(s, 2, FadeIn(m2, shift=UP * 0.2))
        self.close(s)
        self.until(TL["duration"])
