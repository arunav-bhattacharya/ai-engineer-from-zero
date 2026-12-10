"""3Blue1Brown-style twin of "From a sticky note to a briefing" (w04d1-parts), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
render: TIMELINE=.../w04d1-parts.timeline.json manim -r 2560,1440 --fps 30 w04d1-parts.manim.py PromptParts"""
import json, os
from manim import *

TL = json.load(open(os.environ["TIMELINE"]))
SC = {s["id"]: s for s in TL["scenes"]}
BG, INK, DIM = "#0f1013", "#ece6da", "#6b6f7a"
BLUE, GREEN, RED, GOLD, VIOLET = "#58c4dd", "#83c167", "#fc6255", "#f0c674", "#b294f0"
config.background_color = BG

# Scripts write plain text with a little markup; tex() turns it into LaTeX, so "$142.50" stays a price, not math.
TEX_ESC = {"\\": r"\textbackslash{}", "&": r"\&", "%": r"\%", "$": r"\$", "#": r"\#", "_": r"\_",
           "{": r"\{", "}": r"\}", "~": r"\textasciitilde{}", "^": r"\textasciicircum{}"}
TEX_SUB = [("<b>", r"\textbf{"), ("</b>", "}"), ("<i>", r"\emph{"), ("</i>", "}"), ("<tt>", r"\texttt{"), ("</tt>", "}"),
           ("“", "``"), ("”", "''"), ("’", "'"), ("→", r"$\rightarrow$"), ("←", r"$\leftarrow$"), ("⇒", r"$\Rightarrow$"), ("    ", r"\quad "), ("\x01", r"\textless{}"), ("\x02", r"\textgreater{}")]


def tex(s):
    s = s.replace("&lt;", "\x01").replace("&gt;", "\x02")  # angle brackets as text, after the escapes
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


def sticky(text, size=28):
    t = T(text, size, BG)
    return VGroup(Square(max(t.width, 1.6) + 0.5, fill_color=GOLD, fill_opacity=1, stroke_width=0).stretch_to_fit_height(t.height + 0.6), t).arrange(ORIGIN)


class PromptParts(Scene):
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
        you, hire = person(GOLD), person(BLUE)
        VGroup(you, hire).arrange(RIGHT, buff=5.0).shift(DOWN * 0.6)
        names = VGroup(T("you", 28).next_to(you, DOWN), T("new teammate", 28).next_to(hire, DOWN))
        self.go(s, 0, FadeIn(you), FadeIn(hire), FadeIn(names))
        note = sticky("Write a reply to this customer.").next_to(you, UP, buff=0.5)
        self.go(s, 1, FadeIn(note, shift=UP * 0.2))
        self.play(note.animate.next_to(hire, UP, buff=0.5), run_time=1.2)
        q = T("?", 110, GOLD).next_to(note, UP, buff=0.3)
        # drawn ahead of the short last line, so the scene is complete 1.6 s before it ends
        self.until(self.line(s, 2) - 0.8)
        self.play(Write(q), Write(T("What comes back?", 44).to_edge(UP, buff=1.1)), run_time=0.6)
        self.close(s)

        # 2 · A one-line prompt
        s = "why"; self.title(2, "A one-line prompt")
        note = sticky("Write a reply to this customer.").shift(UP * 2.1)
        self.go(s, 0, FadeIn(note))
        cust, bot = node("Customer", BLUE), node("Support bot", GOLD)
        VGroup(cust, bot).arrange(RIGHT, buff=3.2).shift(UP * 0.5)
        a = arrow(cust, bot)
        tk = T("“Autopay did not run. Now I have a late fee.”", 30).next_to(VGroup(cust, bot), DOWN, buff=0.4)
        self.go(s, 1, FadeIn(cust), FadeIn(bot), GrowArrow(a), Write(tk))
        r1 = T("Run 1: “We are so very sorry for...”", 32, INK).next_to(tk, DOWN, buff=0.5)
        self.go(s, 2, Write(r1))
        r2 = T("Run 2: “You will get a refund today.”", 32, RED).next_to(r1, DOWN, buff=0.3)
        no = T("support cannot approve refunds", 26, RED).next_to(r2, DOWN, buff=0.15)
        self.go(s, 3, Write(r2), FadeIn(no))
        flaky = T("different guesses on different runs", 34, RED).to_edge(DOWN, buff=0.5)
        self.go(s, 4, Write(flaky), bot[0].animate.set_stroke(RED))
        wish = T("The wish: the same good reply, on every run", 34, VIOLET).move_to(flaky)
        self.go(s, 5, ReplacementTransform(flaky, wish), bot[0].animate.set_stroke(GOLD))
        self.close(s)

        # 3 · The obvious fix
        s = "persona"; self.title(3, "The obvious fix")
        line = T("“You are a world-class support expert.”", 36, GOLD).shift(UP * 2.0)
        bot = node("Support bot", GOLD, w=2.8).shift(UP * 0.5)
        self.go(s, 0, FadeIn(bot), Write(line))
        self.go(s, 1, Indicate(bot, color=GOLD))
        gaps = VGroup(T("gap: who reads the reply?", 32, RED), T("gap: refunds need billing", 32, RED)).arrange(DOWN, buff=0.3).next_to(bot, DOWN, buff=0.6)
        self.go(s, 2, FadeIn(gaps[0], shift=UP * 0.15))
        self.play(FadeIn(gaps[1], shift=UP * 0.15), run_time=0.6)
        study = T("Wharton: 6 models, no reliable gain in accuracy", 32, INK).to_edge(DOWN, buff=1.1)
        self.go(s, 3, Write(study))
        well = T("A fancy sticky note is still a sticky note.", 34, DIM).to_edge(DOWN, buff=0.4)
        self.go(s, 4, FadeIn(well))
        self.close(s)

        # 4 · A manager and a new hire
        s = "brief"; self.title(4, "A manager and a new hire")
        mgr, hire = person(GOLD), person(BLUE)
        VGroup(mgr, hire).arrange(RIGHT, buff=6.0).shift(UP * 1.4)
        nm = VGroup(T("manager", 26).next_to(mgr, DOWN), T("new hire", 26).next_to(hire, DOWN))
        self.go(s, 0, FadeIn(mgr), FadeIn(hire), FadeIn(nm))
        brief = node("briefing", VIOLET, w=2.2, h=0.8, size=28).move_to((mgr.get_center() + hire.get_center()) / 2)
        a1, a2 = arrow(mgr, brief), arrow(brief, hire)
        self.go(s, 1, FadeIn(brief), GrowArrow(a1), GrowArrow(a2))
        maps = [("who you are here", "the role"), ("the one job", "the task"), ("what done looks like", "the output format"), ("the rules, and why", "the rules")]
        table = VGroup(*[VGroup(T(a, 32, GOLD), T("→", 32, DIM), T(b, 32)) for a, b in maps])
        w = max(r[0].width for r in table)
        for r in table:  # arrows in one column
            r[1].next_to(r[0], RIGHT, buff=0.35 + w - r[0].width); r[2].next_to(r[1], RIGHT, buff=0.35)
        table.arrange(DOWN, aligned_edge=LEFT, buff=0.26).to_edge(DOWN, buff=0.5)
        self.go(s, 2, Indicate(brief, color=VIOLET))
        model = T("new hire = the model", 30, BLUE).next_to(nm[1], DOWN, buff=0.2)
        self.go(s, 3, FadeIn(model))
        self.go(s, 4, FadeIn(table[0], shift=RIGHT * 0.2), rt=0.6)
        self.go(s, 5, FadeIn(table[1], shift=RIGHT * 0.2), FadeIn(table[2], shift=RIGHT * 0.2), rt=0.6)
        self.go(s, 6, FadeIn(table[3], shift=RIGHT * 0.2), rt=0.6)
        self.close(s)

        # 5 · Make a guess
        s = "build"; self.title(5, "Make a guess")
        rows = [("<b>Role:</b> you write draft replies for support", GREEN), ("<b>Task:</b> confirm it, then say the next step", GREEN),
                ("<b>Rule:</b> refunds need billing, so send them to billing", VIOLET), ("<b>Format:</b> two short paragraphs", GOLD),
                ("<b>Input:</b> <tt>&lt;ticket&gt;</tt> ... <tt>&lt;/ticket&gt;</tt>, last", BLUE)]
        lst = VGroup(*[T(t, 30, c) for t, c in rows]).arrange(DOWN, aligned_edge=LEFT, buff=0.28).to_edge(LEFT, buff=0.8).shift(UP * 0.6)
        box = SurroundingRectangle(lst, color=DIM, buff=0.3, corner_radius=0.15)
        hd = T("the briefing", 28, DIM).next_to(box, UP, buff=0.15).align_to(box, LEFT)
        self.go(s, 0, Create(box), FadeIn(hd))
        for k in range(4):
            self.go(s, 1 + k, FadeIn(lst[k], shift=RIGHT * 0.15), rt=0.6)
        self.play(FadeIn(lst[4], shift=RIGHT * 0.15), run_time=0.6)
        model = node("Model", BLUE, w=2.0).to_edge(RIGHT, buff=1.0).shift(UP * 0.6)
        a = arrow(box, model)
        q = T("?", 100, GOLD).next_to(model, DOWN, buff=0.4)
        self.go(s, 5, FadeIn(model), GrowArrow(a), Write(q))
        r = VGroup(T("Run 1: “Your request goes to billing.”", 30, GREEN), T("Run 2: the same shape, no refund promise", 30, GREEN)).arrange(DOWN, aligned_edge=LEFT, buff=0.2).to_edge(DOWN, buff=0.6)
        self.go(s, 6, FadeOut(q), Write(r[0]))
        self.play(Write(r[1]), run_time=0.8)
        self.close(s)

        # 6 · Name it
        s = "name"; self.title(6, "Name it")
        hd = T("The anatomy of a prompt", 60).shift(UP * 2.2)
        self.go(s, 0, Write(hd), rt=1.0)
        parts = ["role", "task", "rules", "output format", "examples", "context", "input"]
        cols = [GREEN, GREEN, VIOLET, GOLD, BLUE, BLUE, RED]
        chain = VGroup(*[node(p, c, w=max(1.3, 0.3 + 0.26 * len(p)), h=0.75, size=28) for p, c in zip(parts, cols)]).arrange(RIGHT, buff=0.18).scale_to_fit_width(12.6).shift(UP * 0.3)
        self.go(s, 1, LaggedStart(*[FadeIn(c, shift=UP * 0.2) for c in chain], lag_ratio=0.3), rt=2.6)
        last = T("the input goes last", 28, RED).next_to(chain[-1], DOWN, buff=0.3).align_to(chain[-1], RIGHT)
        self.play(FadeIn(last), run_time=0.5)
        oa = T("OpenAI: identity, instructions, examples, context", 34, DIM).to_edge(DOWN, buff=0.9)
        self.go(s, 2, Write(oa))
        self.close(s)

        # 7 · Where it breaks
        s = "limits"; self.title(7, "Where it breaks")
        hd = T(r"Where does the picture break?", 44).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(hd))
        items = [(1, r"A new hire asks when stuck. A model guesses, and keeps going.", RED),
                 (2, r"The colleague test: show the prompt to someone new to the task.", GREEN),
                 (3, r"A confused colleague means a confused model.", VIOLET),
                 (4, r"Leave a part out on purpose, never by accident.", GOLD)]
        lst = VGroup(*[T(t, 34, c) for _, t, c in items]).arrange(DOWN, aligned_edge=LEFT, buff=0.55).shift(DOWN * 0.3)
        for k, (ln, _, _) in enumerate(items):
            self.go(s, ln, FadeIn(lst[k], shift=UP * 0.15), rt=0.6)
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        q = T(r"Back to the sticky note. What comes back?", 44).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(q))
        m1 = T(r"A guess, and a new guess on every run.", 38, RED).shift(UP * 0.6)
        self.go(s, 1, FadeIn(m1, shift=UP * 0.2))
        m2 = T(r"Every gap in a prompt is a guess that the model makes for you.", 36, VIOLET).next_to(m1, DOWN, buff=0.6)
        self.go(s, 2, Write(m2), rt=1.2)
        m3 = T(r"Close the gaps that matter, and the replies stop changing.", 36, GREEN).next_to(m2, DOWN, buff=0.5)
        self.go(s, 3, FadeIn(m3, shift=UP * 0.2))
        nx = T(r"Next: where each part goes", 30, DIM).to_edge(DOWN, buff=0.5)
        self.go(s, 4, FadeIn(nx))
        self.close(s)
        self.until(TL["duration"])
