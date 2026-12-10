"""3Blue1Brown-style twin of "Prompts are code: one builder per prompt" (w04d5-builder), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
render: TIMELINE=.../w04d5-builder.timeline.json manim -r 2560,1440 --fps 30 w04d5-builder.manim.py PromptBuilder"""
import json, os
from manim import *

TL = json.load(open(os.environ["TIMELINE"]))
SC = {s["id"]: s for s in TL["scenes"]}
BG, INK, DIM = "#0f1013", "#ece6da", "#6b6f7a"
BLUE, GREEN, RED, GOLD, VIOLET = "#58c4dd", "#83c167", "#fc6255", "#f0c674", "#b294f0"
config.background_color = BG

# Scripts write plain text with a little markup; tex() turns it into LaTeX, so "$142.50" stays a price, not math.
TEX_ESC = {"\\": r"\textbackslash{}", "&": r"\&", "%": r"\%", "$": r"\$", "#": r"\#", "_": r"\_",
           "{": r"\{", "}": r"\}", "~": r"\textasciitilde{}", "^": r"\textasciicircum{}", "|": r"\textbar{}"}
TEX_SUB = [("<b>", r"\textbf{"), ("</b>", "}"), ("<i>", r"\emph{"), ("</i>", "}"), ("<tt>", r"\texttt{"), ("</tt>", "}"),
           ("“", "``"), ("”", "''"), ("’", "'"), ("→", r"$\rightarrow$"), ("−", r"$-$"), ("←", r"$\leftarrow$"), ("⇒", r"$\Rightarrow$"), ("    ", r"\quad "), ("\x01", r"\textless{}"), ("\x02", r"\textgreater{}")]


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



def card(lines, color, size=28, w=None):  # a reply or a prompt as a card of text lines
    txt = VGroup(*[T(s, size, color) for s in lines]).arrange(DOWN, aligned_edge=LEFT, buff=0.18)
    box = RoundedRectangle(corner_radius=0.15, width=(w or txt.width + 0.7), height=txt.height + 0.6,
                           stroke_color=color, stroke_width=3, fill_color=color, fill_opacity=0.08)
    return VGroup(box, txt.move_to(box))


class PromptBuilder(Scene):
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
        pr = card(["Summarize the ticket in four lines.", "Answer <b>briefly</b>."], INK, 30).shift(LEFT * 3 + DOWN * 0.4)
        pr[1][1].set_color(GOLD)
        cd = node("code: 0 lines changed", GREEN, w=4.4, size=28).shift(RIGHT * 3.4 + DOWN * 0.4)
        self.go(s, 0, FadeIn(pr), FadeIn(cd), rt=0.9)
        q = T("So is that a code change?", 48).to_edge(UP, buff=1.2)
        # drawn ahead of the short last line, so the scene is complete 1.6 s before it ends
        self.until(self.line(s, 1) - 0.2)
        self.play(Write(q), run_time=0.5)
        self.close(s)

        # 2 · One word, live
        s = "why"; self.title(2, "One word, live")
        four = card(["Issue: ...", "Amount: ...", "Account: ...", "Next step: ..."], VIOLET, 28).shift(LEFT * 3.8 + UP * 0.6)
        self.go(s, 0, LaggedStart(*[FadeIn(m) for m in [four[0]] + list(four[1])], lag_ratio=0.2), rt=1.2)
        parser = node("parser", BLUE, w=2.2).shift(RIGHT * 0.5 + UP * 0.6)
        pager = node("pager", BLUE, w=2.2).shift(RIGHT * 4.6 + UP * 0.6)
        a1, a2 = arrow(four, parser), arrow(parser, pager)
        self.go(s, 1, FadeIn(parser), FadeIn(pager), GrowArrow(a1), GrowArrow(a2), rt=0.9)
        self.travel(a1, VIOLET, 0.7)
        self.travel(a2, VIOLET, 0.6)
        ed = T("live edit: + ``briefly''", 32, GOLD).next_to(four, DOWN, buff=0.45)
        self.go(s, 2, Write(ed))
        one = card(["Electric: $142.50, never arrived."], RED, 22).align_to(four, RIGHT).set_y(four.get_y())
        err = T("parser: expected 4 lines", 30, RED).next_to(parser, DOWN, buff=0.45)
        who = T("which prompt ran? nobody knows", 30, RED).next_to(err, DOWN, buff=0.25)
        self.go(s, 3, ReplacementTransform(four, one), parser[0].animate.set_stroke(RED), rt=0.8)
        self.play(FadeIn(err), FadeIn(who), run_time=0.6)
        wish = T("The wish: change a prompt as safely as you change code", 34, VIOLET).to_edge(DOWN, buff=0.5)
        self.go(s, 4, Write(wish), rt=1.1)
        self.close(s)

        # 3 · The obvious fix
        s = "store"; self.title(3, "The obvious fix")
        app = node("your code", BLUE, w=2.6).shift(LEFT * 3.4 + UP * 0.4)
        st = node("vendor prompt store", GREEN, w=4.2).shift(RIGHT * 3.0 + UP * 0.4)
        a = arrow(app, st)
        lab = T("call it by ID", 28, DIM).next_to(a, UP, buff=0.2)
        self.go(s, 0, FadeIn(app), FadeIn(st), GrowArrow(a), FadeIn(lab), rt=0.9)
        self.travel(a, GOLD, 0.8)
        date = T("Stored prompt objects shut down: end of November 2026", 34, RED).next_to(VGroup(app, st), DOWN, buff=0.9)
        cross = Cross(st, stroke_color=RED, stroke_width=6)
        self.go(s, 2, Write(date), rt=1.0)
        self.play(Create(cross), a.animate.set_color(RED), run_time=0.6)
        well = T("A store owned by one vendor can close.", 34, DIM).to_edge(DOWN, buff=0.6)
        self.go(s, 3, FadeIn(well))
        self.close(s)

        # 4 · A statement with bind variables
        s = "sql"; self.title(4, "A statement with bind variables")
        sql = T("<tt>SELECT * FROM tickets WHERE account = :id</tt>", 36).shift(UP * 1.9)
        self.go(s, 0, Write(sql), rt=1.0)
        fx = T("fixed and reviewed", 28, VIOLET).next_to(sql, DOWN, buff=0.35).shift(LEFT * 2.6)
        rv = T("values arrive at runtime, through <tt>:id</tt>", 28, GOLD).next_to(sql, DOWN, buff=0.35).shift(RIGHT * 2.4)
        self.go(s, 1, FadeIn(fx), FadeIn(rv), rt=0.7)
        maps = [("the statement", "the fixed text of the prompt"), ("the bind variables", "the typed arguments, such as the ticket"),
                ("a migration", "a new version, never an edit")]
        table = VGroup(*[VGroup(T(x, 30, GOLD), T("→", 30, DIM), T(y, 30)) for x, y in maps])
        w = max(r[0].width for r in table)
        for r in table:
            r[1].next_to(r[0], RIGHT, buff=0.35 + w - r[0].width); r[2].next_to(r[1], RIGHT, buff=0.35)
        table.arrange(DOWN, aligned_edge=LEFT, buff=0.35).shift(DOWN * 1.2)
        for k in range(3):
            self.go(s, 2 + k, FadeIn(table[k], shift=RIGHT * 0.2), rt=0.6)
        self.close(s)

        # 5 · Make a guess
        s = "build"; self.title(5, "Make a guess")
        sig = T("<tt>def build_ticket_summary(ticket: str)</tt>", 34, BLUE).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(sig), rt=1.0)
        out = card(["1    the fixed rules", "2    <tt>&lt;ticket&gt; ... &lt;/ticket&gt;</tt>"], INK, 30).shift(UP * 0.5)
        out[1][0].set_color(VIOLET); out[1][1].set_color(GREEN)
        self.go(s, 1, FadeIn(out[0]), FadeIn(out[1][0]), rt=0.6)
        self.play(FadeIn(out[1][1], shift=UP * 0.15), run_time=0.6)
        emp = T('<tt>ticket = ""</tt>', 32, GOLD).shift(DOWN * 1.2 + LEFT * 3.2)
        q = T("?", 80, GOLD).next_to(emp, RIGHT, buff=1.2)
        self.go(s, 2, FadeIn(emp), Write(q), rt=0.7)
        ve = T("ValueError, before any model call", 32, RED).next_to(emp, RIGHT, buff=0.8)
        self.go(s, 3, FadeOut(q), Write(ve), rt=0.8)
        ver = T("<tt>VERSION = 3</tt>    hash <tt>6db41d02</tt>", 32, GREEN).to_edge(DOWN, buff=0.7)
        self.go(s, 4, FadeIn(ver, shift=UP * 0.2))
        self.close(s)

        # 6 · Name it
        s = "name"; self.title(6, "Name it")
        hd = T("A prompt builder", 60).shift(UP * 2.0)
        sub = T("one named function per prompt, in a prompts module", 32, DIM).next_to(hd, DOWN, buff=0.3)
        self.go(s, 0, Write(hd), FadeIn(sub), rt=1.0)
        items = VGroup(T("typed arguments", 32, VIOLET), T("light tests", 32, VIOLET), T("versions in git", 32, VIOLET)).arrange(RIGHT, buff=1.0).shift(DOWN * 0.2)
        self.go(s, 1, LaggedStart(*[FadeIn(m, shift=UP * 0.15) for m in items], lag_ratio=0.35), rt=1.2)
        warn = T("no prompts scattered inline across the codebase", 32, GOLD).to_edge(DOWN, buff=0.8)
        self.go(s, 2, FadeIn(warn))
        self.close(s)

        # 7 · Where it breaks
        s = "limits"; self.title(7, "Where it breaks")
        hd = T("Where does the picture break?", 44).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(hd))
        same = T("SQL: same values, same result. Every time.", 32, BLUE).shift(UP * 0.9)
        self.go(s, 1, FadeIn(same, shift=UP * 0.15))
        r1 = T("run 1: four lines", 30, GREEN).shift(LEFT * 3 + DOWN * 0.1)
        r2 = T("run 2: one line", 30, RED).shift(RIGHT * 3 + DOWN * 0.1)
        pr = T("so test it with a pass rate, never one run", 30, GOLD).next_to(VGroup(r1, r2), DOWN, buff=0.35)
        self.go(s, 2, FadeIn(r1), rt=0.5)
        self.play(FadeIn(r2), run_time=0.5)
        self.play(FadeIn(pr), run_time=0.5)
        traps = VGroup(T("<tt>str.format</tt>: JSON braces become slots", 30, RED),
                       T("<tt>Template</tt>: a $ starts a slot", 30, RED)).arrange(DOWN, buff=0.25).to_edge(DOWN, buff=0.6)
        self.go(s, 3, FadeIn(traps[0], shift=UP * 0.15), rt=0.6)
        self.play(FadeIn(traps[1], shift=UP * 0.15), run_time=0.6)
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        q = T("Is one changed word a code change?", 44).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(q))
        m1 = T("Yes. It can break behavior as surely as a code change.", 34, GOLD).shift(UP * 0.6)
        self.go(s, 1, FadeIn(m1, shift=UP * 0.2))
        m2 = T("A builder, a version, a hash. Review it like code.", 40, GREEN).next_to(m1, DOWN, buff=0.6)
        self.go(s, 2, Write(m2), rt=1.2)
        nx = T("Next: template files, and safe slots", 30, DIM).to_edge(DOWN, buff=0.5)
        self.go(s, 3, FadeIn(nx))
        self.close(s)
        self.until(TL["duration"])
