"""3Blue1Brown-style twin of "Few-shot examples, and two ways to send them" (w04d2-shot), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
render: TIMELINE=.../w04d2-shot.timeline.json manim -r 2560,1440 --fps 30 w04d2-shot.manim.py FewShot"""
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


class FewShot(Scene):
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
        rules = VGroup(*[T("Reply as: Biller name | type", 24, GOLD) for _ in range(5)]).arrange(DOWN, buff=0.12)
        rlab = T("a rule, ten times", 28, DIM).next_to(rules, DOWN, buff=0.3)
        left = VGroup(rules, rlab).shift(LEFT * 3.4 + DOWN * 0.3)
        case = VGroup(T("<tt>ACH PMT BRTVL PWR 0423</tt>", 26), T("→", 30, DIM), T("Brightvale Power | electric", 28, GREEN)).arrange(DOWN, buff=0.2)
        clab = T("one solved case", 28, DIM).next_to(case, DOWN, buff=0.3)
        right = VGroup(case, clab).shift(RIGHT * 3.4 + DOWN * 0.3)
        self.go(s, 0, LaggedStart(*[FadeIn(r) for r in rules], lag_ratio=0.25), FadeIn(rlab), rt=1.4)
        self.play(FadeIn(right, shift=LEFT * 0.2), run_time=0.8)
        q = T("Which one does the model follow better?", 44).to_edge(UP, buff=1.1)
        self.go(s, 1, Write(q))
        self.close(s)

        # 2 · Rules only
        s = "why"; self.title(2, "Rules only")
        line = T("<tt>ACH PMT OAKRDG GAS UTIL 0918</tt>", 34).shift(UP * 2.0)
        self.go(s, 0, Write(line))
        want = T("want: <b>Biller name | type</b>", 34, VIOLET).next_to(line, DOWN, buff=0.5)
        self.go(s, 1, FadeIn(want, shift=UP * 0.15))
        r1 = T("Run 1: Oakridge Gas | gas", 34, GREEN).next_to(want, DOWN, buff=0.7)
        self.go(s, 2, Write(r1))
        r2 = T("Run 2: gas (Oakridge Utility)", 34, RED).next_to(r1, DOWN, buff=0.3)
        self.go(s, 3, Write(r2))
        wish = T("The wish: the same shape, on every run", 36, VIOLET).to_edge(DOWN, buff=0.6)
        self.go(s, 4, Write(wish))
        self.close(s)

        # 3 · The obvious fix
        s = "loud"; self.title(3, "The obvious fix")
        loud = T("<b>RULE: REPLY EXACTLY AS Biller name | type</b>", 36, GOLD).shift(UP * 2.0)
        self.go(s, 0, Write(loud))
        bot = node("Model", BLUE, w=2.2).shift(UP * 0.5)
        self.go(s, 1, FadeIn(bot), Indicate(loud, color=GOLD))
        r = VGroup(T("Run 1: Oakridge Gas | gas", 32, GREEN), T("Run 2: OAKRIDGE GAS (gas)", 32, RED)).arrange(DOWN, buff=0.25).next_to(bot, DOWN, buff=0.6)
        drift = T("still drifts, a little less", 30, RED).next_to(r, DOWN, buff=0.35)
        self.go(s, 2, Write(r[0]))
        self.play(Write(r[1]), FadeIn(drift), run_time=0.9)
        well = T("A louder rule is still a rule in words.", 34, DIM).to_edge(DOWN, buff=0.4)
        self.go(s, 3, FadeIn(well))
        self.close(s)

        # 4 · A new support agent
        s = "agent"; self.title(4, "A new support agent")
        new = person(BLUE).shift(DOWN * 1.3)
        nlab = T("new agent", 26).next_to(new, DOWN)
        self.go(s, 0, FadeIn(new), FadeIn(nlab))
        pol = VGroup(*[Rectangle(width=0.9, height=1.2, color=GOLD, fill_opacity=0.12) for _ in range(4)])
        for k, p in enumerate(pol):
            p.shift(RIGHT * 0.1 * k + UP * 0.1 * k)
        pol.move_to(LEFT * 4.2 + DOWN * 1.3)
        plab = T("ten-page policy", 26).next_to(pol, DOWN)
        sen = person(GREEN).move_to(RIGHT * 4.2 + DOWN * 1.3)
        slab = T("senior agent, 5 tickets", 26).next_to(sen, DOWN)
        a1, a2 = arrow(pol, new, DIM), arrow(sen, new, GREEN)
        self.go(s, 1, FadeIn(pol), FadeIn(plab), GrowArrow(a1))
        self.play(FadeIn(sen), FadeIn(slab), GrowArrow(a2), run_time=0.8)
        win = T("the five tickets win", 30, GREEN).next_to(slab, DOWN, buff=0.25)
        self.go(s, 2, FadeIn(win), Indicate(sen, color=GREEN))
        maps = [("the new agent", "the model"), ("the policy", "your rules"), ("5 watched tickets", "the examples"), ("each ticket", "an input + its ideal output")]
        table = VGroup(*[VGroup(T(a, 30, GOLD), T("→", 30, DIM), T(b, 30)) for a, b in maps])
        w = max(r[0].width for r in table)
        for r in table:  # arrows in one column
            r[1].next_to(r[0], RIGHT, buff=0.35 + w - r[0].width); r[2].next_to(r[1], RIGHT, buff=0.35)
        table.arrange(DOWN, aligned_edge=LEFT, buff=0.22).to_edge(UP, buff=1.2)
        self.go(s, 3, FadeOut(win), rt=0.4)
        self.go(s, 4, FadeIn(table[0], shift=RIGHT * 0.2), FadeIn(table[1], shift=RIGHT * 0.2), rt=0.7)
        self.go(s, 5, FadeIn(table[2], shift=RIGHT * 0.2), FadeIn(table[3], shift=RIGHT * 0.2), rt=0.7)
        self.close(s)

        # 5 · Make a guess
        s = "build"; self.title(5, "Make a guess")
        hd = T("Add four solved lines. Two ways to send them:", 36).to_edge(UP, buff=1.1)
        self.go(s, 0, Write(hd))
        inl = VGroup(T("<b>Inline</b>", 30, GREEN), T("system: rules + types", 26), T("<tt>&lt;examples&gt;</tt> 4 cases <tt>&lt;/examples&gt;</tt>", 26, GREEN), T("user: the real line", 26, GOLD)).arrange(DOWN, aligned_edge=LEFT, buff=0.18)
        prs = VGroup(T("<b>Message pairs</b>", 30, VIOLET), T("user: <tt>POS DEBIT AQMR*WTR</tt>", 26), T("assistant: Aquamere Water | water", 26, VIOLET), T("... 3 more pairs", 26, DIM), T("user: the real line", 26, GOLD)).arrange(DOWN, aligned_edge=LEFT, buff=0.18)
        VGroup(inl, prs).arrange(RIGHT, buff=1.6, aligned_edge=UP).shift(UP * 0.4)
        self.go(s, 1, FadeIn(inl, shift=RIGHT * 0.2), rt=0.8)
        self.go(s, 2, FadeIn(prs, shift=RIGHT * 0.2), rt=0.8)
        q = T("?", 100, GOLD).to_edge(DOWN, buff=0.4)
        self.go(s, 3, Write(q))
        r = VGroup(T("Run 1: Oakridge Gas | gas", 32, GREEN), T("Run 2: Oakridge Gas | gas", 32, GREEN)).arrange(RIGHT, buff=0.9).to_edge(DOWN, buff=0.7)
        self.go(s, 4, FadeOut(q), Write(r[0]))
        self.play(Write(r[1]), run_time=0.8)
        self.close(s)

        # 6 · Name it
        s = "name"; self.title(6, "Name it")
        hd = T("Few-shot prompting", 60).shift(UP * 2.2)
        sub = T("a few solved examples, before the real input", 32, DIM).next_to(hd, DOWN, buff=0.3)
        self.go(s, 0, Write(hd), FadeIn(sub), rt=1.0)
        kinds = VGroup(node("zero-shot: 0", DIM, w=3.0, size=28), node("one-shot: 1", BLUE, w=3.0, size=28), node("few-shot: a handful", GREEN, w=3.6, size=28)).arrange(RIGHT, buff=0.35).shift(DOWN * 0.2)
        self.go(s, 1, LaggedStart(*[FadeIn(k, shift=UP * 0.2) for k in kinds], lag_ratio=0.4), rt=1.8)
        q = T("Anthropic: one of the most reliable ways to steer", 34, GOLD).to_edge(DOWN, buff=0.9)
        self.go(s, 2, Write(q))
        self.close(s)

        # 7 · Where it breaks
        s = "limits"; self.title(7, "Where it breaks")
        hd = T("Where does the picture break?", 44).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(hd))
        items = [(1, "A new agent remembers the next day. The model forgets after the call.", RED),
                 (2, "So you send the examples on every call, and pay for the tokens.", GOLD),
                 (3, "With message pairs, end with the real user input.", GREEN),
                 (4, "A fake assistant turn at the end is prefill: a 400 error.", RED),
                 (5, "The model copies your slips. Keep one format.", VIOLET)]
        lst = VGroup(*[T(t, 32, c) for _, t, c in items]).arrange(DOWN, aligned_edge=LEFT, buff=0.42).shift(DOWN * 0.4)
        for k, (ln, _, _) in enumerate(items):
            self.go(s, ln, FadeIn(lst[k], shift=UP * 0.15), rt=0.6)
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        q = T("A rule ten times, or one solved case?", 44).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(q))
        m1 = T("Show the pattern, and the model copies it.", 38, GREEN).shift(UP * 0.6)
        self.go(s, 1, FadeIn(m1, shift=UP * 0.2))
        m2 = T("One style. The real input last. Every example the same shape.", 34, VIOLET).next_to(m1, DOWN, buff=0.6)
        self.go(s, 2, Write(m2), rt=1.2)
        nx = T("Next: what examples really teach", 30, DIM).to_edge(DOWN, buff=0.5)
        self.go(s, 3, FadeIn(nx))
        self.close(s)
        self.until(TL["duration"])
