"""3Blue1Brown-style twin of "The model remembers nothing: windows and summaries" (w08d6-window), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
render: TIMELINE=.../w08d6-window.timeline.json manim -r 2560,1440 --fps 30 w08d6-window.manim.py MemoryWindow"""
import json, os
from manim import *

TL = json.load(open(os.environ["TIMELINE"]))
SC = {s["id"]: s for s in TL["scenes"]}
BG, INK, DIM = "#0f1013", "#ece6da", "#6b6f7a"
BLUE, GREEN, RED, GOLD, VIOLET = "#58c4dd", "#83c167", "#fc6255", "#f0c674", "#b294f0"
config.background_color = BG

# Scripts write plain text with a little markup; tex() turns it into LaTeX, so "$84.20" stays a price, not math.
TEX_ESC = {"\\": r"\textbackslash{}", "&": r"\&", "%": r"\%", "$": r"\$", "#": r"\#", "_": r"\_",
           "{": r"\{", "}": r"\}", "~": r"\textasciitilde{}", "^": r"\textasciicircum{}"}
TEX_SUB = [("<b>", r"\textbf{"), ("</b>", "}"), ("<i>", r"\emph{"), ("</i>", "}"), ("<tt>", r"\texttt{"), ("</tt>", "}"),
           ("“", "``"), ("”", "''"), ("’", "'"), ("→", r"$\rightarrow$"), ("←", r"$\leftarrow$"), ("×", r"$\times$"),
           ("≈", r"$\approx$"), ("    ", r"\quad ")]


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


def down(a, b, color=INK, buff=0.12):
    return Arrow(a.get_bottom(), b.get_top(), buff=buff, stroke_width=4, color=color, max_tip_length_to_length_ratio=0.12)


class MemoryWindow(Scene):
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

    def fit(self, sid, need, lead=1.7):  # k for a scene's last steps (need s at k = 1), so they end by the scene end - lead (rule: 1.6 s)
        return max(0.3, min(1.0, (SC[sid]["end"] - lead - self.renderer.time) / need))

    def title(self, n, text):
        self.add(T(f"<b>{n}</b>    {text}", 28, DIM).to_corner(UL, buff=0.45))

    def travel(self, arrows, color=GOLD, rt=0.9):  # dots along arrows, all at once
        dots = [Dot(color=color, radius=0.1).move_to(a.get_start()) for a in arrows]
        self.add(*dots)
        self.play(*[MoveAlongPath(d, Line(a.get_start(), a.get_end())) for d, a in zip(dots, arrows)], run_time=rt)
        self.remove(*dots)

    def construct(self):
        # 1 · The question
        s = "ask"; self.title(1, "The question")
        q1 = T("“I always pay on the 1st.”", 36, GOLD).shift(UP * 1.8)
        self.go(s, 0, Write(q1), rt=0.8)
        wk = T("a week later", 28, DIM).next_to(q1, DOWN, buff=0.35)
        q2 = T("“When do I pay?”", 34, GOLD).next_to(wk, DOWN, buff=0.3)
        a2 = T("“You pay on the 1st.”", 34, GREEN).next_to(q2, DOWN, buff=0.3)
        self.wait(3.0); self.play(FadeIn(wk), FadeIn(q2, shift=DOWN * 0.1), run_time=0.6)
        self.wait(1.4); self.play(FadeIn(a2, shift=DOWN * 0.1), run_time=0.5)
        learn = T("Did the model learn it?", 40, INK).to_edge(DOWN, buff=1.4)
        self.go(s, 1, Write(learn), rt=0.8)
        no = T("No. Each call starts blank.", 38, RED).move_to(learn)
        where = T("So where does the memory live?", 40, GOLD).to_edge(DOWN, buff=0.6)
        self.go(s, 2, Transform(learn, no), rt=0.6)
        k = self.fit(s, 4.0)
        self.wait(3.0 * k); self.play(Write(where), run_time=1.0 * k)
        self.close(s)

        # 2 · The doctor and the chart
        s = "chart"; self.title(2, "The doctor and the chart")
        names = ["patient", "front desk", "your chart", "doctor"]
        row = VGroup(*[node(t, c, w=2.6, size=30) for t, c in zip(names, [DIM, GREEN, GOLD, BLUE])]).arrange(RIGHT, buff=0.75).shift(UP * 1.2)
        arrows = VGroup(*[arrow(row[i], row[i + 1], DIM) for i in range(3)])
        hd = T("A doctor who never met you before", 34, GOLD).to_edge(UP, buff=1.1)
        self.go(s, 0, Write(hd), FadeIn(row[3]), rt=0.8)
        self.wait(1.2); self.play(LaggedStart(*[FadeIn(r) for r in row[:3]], lag_ratio=0.3), *[GrowArrow(a) for a in arrows], run_time=1.2)
        self.travel([arrows[0]], GOLD, 0.6); self.travel([arrows[1]], GOLD, 0.6); self.travel([arrows[2]], GOLD, 0.6)
        maps = VGroup(*[T(t, 28, c).next_to(row[i], DOWN, buff=0.3) for i, t, c in [(1, "= your code", GREEN), (2, "= the prompt", GOLD), (3, "= the model", BLUE)]])
        nothing = T("The doctor remembers nothing.", 32, RED).next_to(hd, DOWN, buff=0.3)
        self.go(s, 1, FadeIn(nothing), FadeIn(maps[2]), rt=0.6)
        self.wait(2.6); self.play(FadeIn(maps[0]), run_time=0.5)
        rows = [("the rules", "the system prompt"), ("a short history", "the summary"), ("the last few visits", "the window"), ("your allergies", "saved facts")]
        table = VGroup(*[VGroup(T(a, 30, GOLD), T("→", 30, DIM), T(b, 30, VIOLET)) for a, b in rows])
        w = max(r[0].width for r in table)
        for r in table:
            r[1].next_to(r[0], RIGHT, buff=0.35 + w - r[0].width); r[2].next_to(r[1], RIGHT, buff=0.35)
        table.arrange(DOWN, aligned_edge=LEFT, buff=0.18).to_edge(DOWN, buff=0.5)
        self.go(s, 2, FadeIn(maps[1]), rt=0.4)
        k = self.fit(s, 1.25 * len(table) - 0.8)
        for i, r in enumerate(table):  # no wait after the last row: a second still segment there shows as a late change
            self.play(FadeIn(r, shift=RIGHT * 0.15), run_time=0.45 * k)
            if i < len(table) - 1: self.wait(0.8 * k)
        self.close(s)

        # 3 · Make a guess
        s = "forget"; self.title(3, "Make a guess")
        def call(label, parts, reply, color):
            l = T(label, 30, DIM)
            boxes = VGroup(*[node(t, c, w=wd, h=0.7, size=24) for t, c, wd in parts]).arrange(RIGHT, buff=0.15)
            r = T(reply, 30, color)
            return VGroup(l, boxes, r).arrange(RIGHT, buff=0.45)
        c1 = call("call 1", [("“My payment day is the 1st.”", GOLD, 5.2)], "→ “Noted.”", GREEN)
        c2 = call("call 2", [("“What is my payment day?”", GOLD, 4.8)], "→ ?", GOLD)
        c3 = call("call 3", [("call 1", VIOLET, 1.4), ("reply", GREEN, 1.4), ("“What is my payment day?”", GOLD, 4.8)], "→ “The 1st.”", GREEN)
        rows = VGroup(c1, c2, c3).arrange(DOWN, aligned_edge=LEFT, buff=0.55).shift(UP * 0.4)
        self.go(s, 0, FadeIn(c1[0]), FadeIn(c1[1]), rt=0.6)
        self.wait(2.4); self.play(FadeIn(c1[2]), run_time=0.4)
        guess = T("Does the model know the day?", 36, GOLD).to_edge(DOWN, buff=0.8)
        self.go(s, 1, FadeIn(c2[0]), FadeIn(c2[1]), rt=0.6)
        self.wait(1.8); self.play(FadeIn(c2[2]), Write(guess), run_time=0.8)
        no = T("→ “I do not know.”", 30, RED).move_to(c2[2], aligned_edge=LEFT)
        self.go(s, 2, Transform(c2[2], no), FadeOut(guess), rt=0.5)
        self.wait(1.4); self.play(FadeIn(c3[0]), FadeIn(c3[1]), run_time=0.6)
        self.wait(2.0); self.play(FadeIn(c3[2]), run_time=0.4)
        same = T("Same model, same question. Only the messages differ.", 34, INK).to_edge(DOWN, buff=0.8)
        self.go(s, 3, Write(same), rt=1.0)
        self.close(s)

        # 4 · The chat grows
        s = "grow"; self.title(4, "The chat grows")
        hd = T("Every call sends the whole chat again.", 34, GOLD).to_edge(UP, buff=1.1)
        base = LEFT * 5.6 + UP * 0.6
        limit = DashedLine(base + RIGHT * 9.0 + UP * 0.7, base + RIGHT * 9.0 + DOWN * 0.7, color=RED, stroke_width=4)
        lim = T("about 4,000 tokens", 26, RED).next_to(limit, UP, buff=0.15)
        def bar(wd, color=VIOLET):
            return Rectangle(width=wd, height=0.7, stroke_color=color, stroke_width=2, fill_color=color, fill_opacity=0.35).move_to(base + RIGHT * wd / 2)
        b = bar(0.6)
        self.go(s, 0, Write(hd), FadeIn(b), FadeIn(limit), FadeIn(lim), rt=0.8)
        for wd in (1.6, 2.8, 4.2, 5.6):
            self.wait(0.5); self.play(Transform(b, bar(wd)), run_time=0.5)
        cost = VGroup(T("longer", 32, GOLD), T("more expensive", 32, GOLD)).arrange(RIGHT, buff=1.0).shift(DOWN * 0.9)
        self.go(s, 1, Transform(b, bar(7.4)), FadeIn(cost[0]), rt=0.6)
        self.wait(0.6); self.play(Transform(b, bar(10.4, RED)), FadeIn(cost[1]), run_time=0.8)
        cut = Rectangle(width=4.0, height=0.7, stroke_width=0, fill_color=BG, fill_opacity=0.75).move_to(base + RIGHT * 5.2)
        cuttxt = T("cut, without a warning", 28, RED).next_to(cut, DOWN, buff=0.25)
        self.wait(2.0); self.play(FadeIn(cut), FadeIn(cuttxt), run_time=0.6)
        wish = T("Keep the memory, lose the bulk?", 40, INK).to_edge(DOWN, buff=0.7)
        self.go(s, 2, Write(wish), rt=1.0)
        self.close(s)

        # 5 · A window and a summary
        s = "fold"; self.title(5, "A window and a summary")
        win = T("A window: the last few messages, word for word.", 32, GREEN).to_edge(UP, buff=1.1)
        summ = T("A rolling summary: older turns, in a short text at the top.", 32, VIOLET).next_to(win, DOWN, buff=0.25)
        self.go(s, 0, Write(win), rt=0.8)
        self.wait(2.6); self.play(Write(summ), run_time=0.8)
        msgs = VGroup(*[Square(0.62, stroke_color=VIOLET, stroke_width=2, fill_color=VIOLET, fill_opacity=0.3) for _ in range(12)]).arrange(RIGHT, buff=0.14).shift(DOWN * 0.3)
        num = T("12 messages: over the limit of 10", 30, RED).next_to(msgs, DOWN, buff=0.35)
        self.go(s, 1, LaggedStart(*[FadeIn(m) for m in msgs], lag_ratio=0.08), rt=1.2)
        self.play(FadeIn(num), run_time=0.4)
        sbox = node("summary", GOLD, w=2.4, h=0.62, size=26).move_to(VGroup(*msgs[:6]))
        keep = T("the newest 6, word for word", 28, GREEN).next_to(VGroup(*msgs[6:]), UP, buff=0.3)
        under = T("the oldest 6 → a summary, under 80 words", 30, VIOLET).move_to(num)
        self.wait(2.4); self.play(ReplacementTransform(VGroup(*msgs[:6]), sbox), Transform(num, under), FadeIn(keep), run_time=1.0)
        t7 = VGroup(*[node(t, c, w=wd, h=0.66, size=24) for t, c, wd in [("rules", BLUE, 1.6), ("saved facts", VIOLET, 2.4), ("summary", GOLD, 2.2), ("newest 6", VIOLET, 2.4), ("question", GOLD, 2.0)]]).arrange(RIGHT, buff=0.12)
        t7.to_edge(DOWN, buff=0.6)
        lab = T("turn 7, what the model sees:", 28, DIM).next_to(t7, UP, buff=0.2)
        self.go(s, 2, FadeOut(win), FadeOut(summ), rt=0.4)
        self.wait(2.8); self.play(FadeIn(lab), LaggedStart(*[FadeIn(x, shift=UP * 0.1) for x in t7], lag_ratio=0.3), run_time=1.6)
        self.close(s)

        # 6 · Two details
        s = "details"; self.title(6, "Two details")
        rules = node("rules", BLUE, w=2.0, h=0.8, size=28).shift(LEFT * 4.2 + UP * 1.0)
        win = Rectangle(width=6.6, height=1.3, stroke_color=GREEN, stroke_width=3).shift(RIGHT * 1.6 + UP * 1.0)
        wl = T("the window", 26, GREEN).next_to(win, UP, buff=0.15)
        d1 = T("Keep the system message out of the window. It never drops.", 32).shift(DOWN * 0.3)
        self.go(s, 0, FadeIn(win), FadeIn(wl), rt=0.5)
        self.wait(1.6); self.play(FadeIn(rules, shift=LEFT * 0.2), Write(d1), run_time=1.0)
        pair = VGroup(node("tool call", GREEN, w=2.2, h=0.62, size=24), node("result", GREEN, w=2.0, h=0.62, size=24)).arrange(RIGHT, buff=0.12).move_to(win)
        d2 = T("Drop a tool call, and drop its results too.", 32, GOLD).shift(DOWN * 1.3)
        d3 = T("A result with no request: rejected.", 30, RED).next_to(d2, DOWN, buff=0.3)
        self.go(s, 1, FadeIn(pair), rt=0.5)
        self.wait(1.2); self.play(pair.animate.set_opacity(0.2), Write(d2), run_time=0.8)
        self.wait(1.4); self.play(FadeIn(d3), run_time=0.5)
        self.close(s)

        # 7 · The moral
        s = "moral"; self.title(7, "The moral")
        q = T("Where does the memory live?", 42).to_edge(UP, buff=1.2)
        a = T("In your code, not in the model.", 38, GREEN).next_to(q, DOWN, buff=0.45)
        self.go(s, 0, Write(q), rt=0.8)
        self.wait(2.0); self.play(FadeIn(a, shift=UP * 0.1), run_time=0.5)
        m1 = T("The model reads the chart. Your code writes it.", 34, GOLD).shift(DOWN * 0.3)
        self.go(s, 1, Write(m1), rt=1.0)
        m2 = T("A window for the recent turns. A summary for the rest.", 32, INK).next_to(m1, DOWN, buff=0.45)
        nx = T("Next: threads in a database", 30, DIM).to_edge(DOWN, buff=0.5)
        self.go(s, 2, FadeIn(m2, shift=UP * 0.1), rt=0.6)
        self.wait(3.2); self.play(FadeIn(nx), run_time=0.5)
        self.close(s)
        self.until(TL["duration"])
