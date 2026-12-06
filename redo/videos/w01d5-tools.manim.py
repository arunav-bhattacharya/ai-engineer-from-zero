"""3Blue1Brown-style twin of "Tool calling: the model asks, your code acts" (w01d5-tools), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
render: TIMELINE=.../w01d5-tools.timeline.json manim -r 2560,1440 --fps 30 w01d5-tools.manim.py ToolCalling"""
import json, os
from manim import *

TL = json.load(open(os.environ["TIMELINE"]))
SC = {s["id"]: s for s in TL["scenes"]}
BG, INK, DIM = "#0f1013", "#ece6da", "#6b6f7a"
BLUE, GREEN, RED, GOLD, VIOLET = "#58c4dd", "#83c167", "#fc6255", "#f0c674", "#b294f0"
config.background_color = BG

# Scripts write plain text with a little markup; tex() turns it into LaTeX, so "$5,000" stays a price, not math.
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


def varrow(a, b, color=INK, buff=0.12):  # top to bottom, or bottom to top
    down = a.get_y() > b.get_y()
    return Arrow(a.get_bottom() if down else a.get_top(), b.get_top() if down else b.get_bottom(), buff=buff, stroke_width=4, color=color,
                 max_tip_length_to_length_ratio=0.15)


def person(color, r=0.3):
    return VGroup(Circle(r, color=color, fill_opacity=0.3), RoundedRectangle(corner_radius=0.2, width=r * 2.8, height=r * 2.6, color=color, fill_opacity=0.15)).arrange(DOWN, buff=0.08)


class ToolCalling(Scene):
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

    def construct(self):
        # 1 · The question
        s = "ask"; self.title(1, "The question")
        cust, bot, db = node("Customer", BLUE), node("Support bot", GOLD), node("Payments DB", VIOLET, w=2.6)
        VGroup(cust, bot, db).arrange(RIGHT, buff=1.6).shift(DOWN * 0.4)
        db_on = db.copy(); db.set_opacity(0.25)
        self.go(s, 0, FadeIn(cust, shift=UP * 0.2), FadeIn(bot, shift=UP * 0.2), FadeIn(db))
        q = T("“Did my payment go through?”", 34).next_to(cust, UP, buff=0.5).shift(RIGHT * 0.6)
        a1 = arrow(cust, bot)
        self.go(s, 1, Write(q), GrowArrow(a1))
        self.travel(a1)
        ans = T("“Your payment is probably fine.”", 36, RED).next_to(bot, DOWN, buff=0.5)
        self.go(s, 2, Write(ans))
        fact = T("P-1003: failed, card expired", 32, GREEN).next_to(db, UP, buff=0.5)
        self.go(s, 3, Transform(db, db_on), Write(fact))
        qm = T(r"Why did the bot not look it up?", 44).to_edge(UP, buff=1.2)
        gap = DashedLine(bot.get_right(), db.get_left(), color=RED, dash_length=0.12)
        self.go(s, 4, Write(qm), Create(gap), Indicate(ans, color=RED))
        self.close(s)

        # 2 · Why it guesses
        s = "why"; self.title(2, "Why it guesses")
        model = node("Model", BLUE, w=2.2).shift(UP * 1.2)
        toks = Tex("Your", "payment", "is", "probably", "fine.", arg_separator=" ", font_size=34, color=INK).next_to(model, DOWN, buff=0.8)  # one baseline, one part per word
        self.go(s, 0, FadeIn(model))
        self.go(s, 1, *[FadeIn(t, shift=RIGHT * 0.2) for t in toks], rt=1.2)
        api, db = node("Your API", BLUE, w=2.4), node("Payments DB", VIOLET, w=2.6)
        VGroup(api, db).arrange(RIGHT, buff=5.0).to_edge(DOWN, buff=0.9)
        x1, x2 = Cross(api, stroke_color=RED, stroke_width=5), Cross(db, stroke_color=RED, stroke_width=5)
        self.go(s, 2, FadeIn(api), FadeIn(db), Create(x1), Create(x2))
        live = T(r"changes every minute", 28, GOLD).next_to(db, UP, buff=0.25)
        self.go(s, 3, Write(live), Indicate(db, color=VIOLET))
        guess = T("most likely words ⇒ “probably fine”", 32, RED).next_to(toks, DOWN, buff=0.45)
        self.go(s, 4, Write(guess), model[0].animate.set_stroke(GOLD))
        wish = T("The wish: <i>ask</i> your code for the fact, then answer", 34, VIOLET).to_edge(UP, buff=1.1)
        self.go(s, 5, FadeOut(x2), Write(wish))
        self.close(s)

        # 3 · The obvious fix
        s = "paste"; self.title(3, "The obvious fix")
        db, prompt, model = node("Payments DB", VIOLET, w=2.6), node("Prompt", GOLD), node("Model", BLUE)
        VGroup(db, prompt, model).arrange(RIGHT, buff=1.3).shift(UP * 0.6)
        a1, a2 = arrow(db, prompt), arrow(prompt, model)
        self.go(s, 0, FadeIn(db), FadeIn(prompt), FadeIn(model), GrowArrow(a1), GrowArrow(a2))
        self.travel(a1, VIOLET, 0.7)
        rows = T(r"2,000,000 payments", 34, GOLD).next_to(db, DOWN, buff=0.5)
        self.go(s, 2, Write(rows), prompt[0].animate.scale(1.6).set_stroke(RED))
        over = T(r"the prompt overflows", 32, RED).next_to(prompt, DOWN, buff=0.7)
        self.play(FadeIn(over), run_time=0.5)
        stale = T(r"old the moment you paste it", 30, GOLD).next_to(rows, DOWN, buff=0.3)
        self.go(s, 3, Write(stale))
        leak = T(r"every customer’s payments in one prompt", 32, RED).move_to(DOWN * 2.0)
        self.go(s, 4, Write(leak))
        well = T(r"Well. That is not the fix we wanted.", 36, DIM).to_edge(DOWN, buff=0.6)
        self.go(s, 5, FadeIn(well))
        self.close(s)

        # 4 · A new hire with a phone
        s = "phone"; self.title(4, "A new hire with a phone")
        cust, hire, col, rec = person(BLUE), person(GOLD), person(GREEN), node("Records", VIOLET, w=2.0, h=0.8, size=26)
        row = VGroup(cust, hire, col, rec).arrange(RIGHT, buff=1.7).shift(UP * 1.0)
        names = VGroup(T("customer", 26).next_to(cust, DOWN), T("new hire", 26).next_to(hire, DOWN), T("colleague", 26).next_to(col, DOWN))
        self.go(s, 0, FadeIn(hire), FadeIn(names[1]))
        ext = VGroup(Rectangle(width=0.8, height=1.0, color=INK, fill_opacity=0.1), T(r"ext.", 22)).arrange(ORIGIN).next_to(hire, UP, buff=0.35)
        self.go(s, 1, FadeIn(ext))
        a1, a2 = arrow(cust, hire), DashedLine(hire.get_right(), col.get_left(), color=GOLD, dash_length=0.15)
        self.go(s, 2, FadeIn(cust), FadeIn(names[0]), GrowArrow(a1), FadeIn(col), FadeIn(names[2]), Create(a2))
        a3 = arrow(col, rec)
        self.go(s, 3, GrowArrow(a3), FadeIn(rec), Indicate(col, color=GREEN))
        maps = [(r"new hire", r"the model"), (r"list of extensions", r"your tool descriptions"), (r"a call to an extension", r"a tool call"), (r"the colleague", r"your code")]
        table = VGroup(*[VGroup(T(a, 32, GOLD), T("→", 32, DIM), T(b, 32)) for a, b in maps])
        w = max(r[0].width for r in table)
        for r in table:  # arrows in one column
            r[1].next_to(r[0], RIGHT, buff=0.35 + w - r[0].width); r[2].next_to(r[1], RIGHT, buff=0.35)
        table.arrange(DOWN, aligned_edge=LEFT, buff=0.26).to_edge(DOWN, buff=0.45)
        self.go(s, 4, Indicate(hire, color=GOLD))
        for k in range(4):
            self.go(s, 5 + k, FadeIn(table[k], shift=RIGHT * 0.2), rt=0.6)
        self.close(s)

        # 5 · Make a guess
        s = "guess"; self.title(5, "Make a guess")
        prompt = VGroup(T("<b>Tools:</b> <tt>get_payment_status(payment_id)</tt>", 28, VIOLET), T("<b>Question:</b> Did P-1003 go through?", 28)).arrange(DOWN, aligned_edge=LEFT, buff=0.2)
        pbox = SurroundingRectangle(prompt, color=DIM, buff=0.3, corner_radius=0.15)
        model = node("same model", BLUE, w=2.6)
        VGroup(VGroup(pbox, prompt), model).arrange(RIGHT, buff=1.2).shift(UP * 1.1)
        a = arrow(pbox, model)
        self.go(s, 0, FadeIn(pbox), FadeIn(prompt), FadeIn(model), GrowArrow(a), rt=1.0)
        q = T(r"?", 120, GOLD).next_to(model, DOWN, buff=0.5)
        self.go(s, 1, Write(q))
        call = T("<tt>get_payment_status(\"P-1003\")</tt>", 30, VIOLET).next_to(model, DOWN, buff=0.6)
        self.go(s, 2, ReplacementTransform(q, call))
        code, db = node("Your code", GREEN, w=2.4), node("Payments DB", VIOLET, w=2.6)
        VGroup(code, db).arrange(RIGHT, buff=1.6).to_edge(DOWN, buff=1.4)
        c1, c2 = varrow(call, code), arrow(code, db)
        res = T("failed: card expired", 30, GREEN).next_to(code, DOWN, buff=0.3)
        self.go(s, 3, GrowArrow(c1), FadeIn(code), GrowArrow(c2), FadeIn(db))
        self.play(Write(res), run_time=0.6)
        ans = T("“P-1003 failed: the card expired.”", 34, GREEN).next_to(pbox, DOWN, buff=0.6).align_to(pbox, LEFT)
        self.go(s, 4, Write(ans))
        self.close(s)

        # 6 · Name it
        s = "name"; self.title(6, "Name it")
        hd = T(r"Tool calling", 72).shift(UP * 2.0)
        self.go(s, 0, Write(hd), rt=1.0)
        parts = [(r"<b>tool</b>: a name, a description, its inputs", GREEN), (r"<b>tool call</b>: the request the model writes", VIOLET),
                 (r"<b>tool message</b>: the result your code sends back", GOLD)]
        lst = VGroup(*[T(t, 36, c) for t, c in parts]).arrange(DOWN, aligned_edge=LEFT, buff=0.5).next_to(hd, DOWN, buff=0.8)
        for k in range(3):
            self.go(s, 1 + k, FadeIn(lst[k], shift=UP * 0.15), rt=0.6)
        note = T(r"The model calls nothing. It only asks.", 40, INK).to_edge(DOWN, buff=0.8)
        self.go(s, 4, Write(note), rt=1.0)
        self.close(s)

        # 7 · Where it breaks
        s = "limits"; self.title(7, "Where it breaks")
        hd = T(r"Where does the picture break?", 44).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(hd))
        items = [(1, r"A new hire remembers tomorrow. The model forgets.", INK), (2, "The model can invent an ID: <tt>P-9999</tt>.", RED),
                 (3, r"Your code checks every input, and every permission.", GREEN), (4, r"Money moves only past a check in code, never a prompt rule.", VIOLET)]
        lst = VGroup(*[T(t, 34, c) for _, t, c in items]).arrange(DOWN, aligned_edge=LEFT, buff=0.55).shift(DOWN * 0.3)
        for k, (ln, _, _) in enumerate(items):
            self.go(s, ln, FadeIn(lst[k], shift=UP * 0.15), rt=0.6)
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        q = T(r"Why did the bot not look it up?", 44).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(q))
        m1 = T(r"A model only writes text.", 38, RED).shift(UP * 0.6)
        self.go(s, 1, FadeIn(m1, shift=UP * 0.2))
        m2 = T(r"With tool calling, it asks. Your code does the lookup.", 38, GREEN).next_to(m1, DOWN, buff=0.5)
        self.go(s, 2, FadeIn(m2, shift=UP * 0.2))
        m3 = T(r"The model writes a request. Your code decides what runs.", 38, VIOLET).next_to(m2, DOWN, buff=0.8)
        self.go(s, 3, Write(m3), rt=1.2)
        nx = T(r"Next: the loop", 30, DIM).to_edge(DOWN, buff=0.5)
        self.go(s, 4, FadeIn(nx))
        self.close(s)
        self.until(TL["duration"])
