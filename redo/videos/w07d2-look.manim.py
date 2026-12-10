"""3Blue1Brown-style twin of "Look before you measure" (w07d2-look), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
render: TIMELINE=.../w07d2-look.timeline.json manim -r 2560,1440 --fps 30 w07d2-look.manim.py LookFirst"""
import json, os
from manim import *

TL = json.load(open(os.environ["TIMELINE"]))
SC = {s["id"]: s for s in TL["scenes"]}
BG, INK, DIM = "#0f1013", "#ece6da", "#6b6f7a"
BLUE, GREEN, RED, GOLD, VIOLET = "#58c4dd", "#83c167", "#fc6255", "#f0c674", "#b294f0"
config.background_color = BG

# Scripts write plain text with a little markup; tex() turns it into LaTeX, so "$10" stays a price, not math.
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


def mark(ok, size=36):
    return Tex(r"$\checkmark$", font_size=size, color=GREEN) if ok else Tex(r"$\times$", font_size=size + 6, color=RED)


class LookFirst(Scene):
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

    def bars(self, vals, labels, w=0.55, unit=0.42, colors=None):
        """A Pareto chart: bars from biggest to smallest, each with its count on top and its name below, turned 30 degrees."""
        g = VGroup()
        for i, (v, lb) in enumerate(zip(vals, labels)):
            c = colors[i] if colors else GOLD
            b = Rectangle(width=w, height=max(v * unit, 0.05), stroke_color=c, stroke_width=3, fill_color=c, fill_opacity=0.25)
            b.move_to(RIGHT * i * (w + 0.55), aligned_edge=DOWN)
            n = T(str(v), 28, c).next_to(b, UP, buff=0.12)
            t = T(lb, 22, DIM).rotate(PI / 6).next_to(b, DOWN, buff=0.15).shift(LEFT * 0.35)
            g.add(VGroup(b, n, t))
        return g

    def construct(self):
        # 1 · The question
        s = "ask"; self.title(1, "The question")
        cells = VGroup(*[RoundedRectangle(corner_radius=0.05, width=0.32, height=0.22, stroke_color=GOLD, stroke_width=2, fill_color=GOLD, fill_opacity=0.15) for _ in range(30)]).arrange_in_grid(5, 6, buff=0.1)
        log = VGroup(cells, T("outputs.jsonl: 30 answers", 26, DIM).next_to(cells, DOWN, buff=0.25)).shift(LEFT * 4 + UP * 1.0)
        self.go(s, 0, LaggedStart(*[FadeIn(c) for c in cells], lag_ratio=0.03), FadeIn(log[1]), rt=1.4)
        mate = person(VIOLET).shift(RIGHT * 4.2 + UP * 0.1)
        ask = T("“So, what is our score?”", 32, VIOLET).next_to(mate, UP, buff=0.35)
        self.go(s, 1, FadeIn(mate), Write(ask))
        q = T("What do you write first?", 44).shift(DOWN * 1.3)
        opts = VGroup(T("a score?", 32, GOLD), T("a rubric?", 32, GOLD), T("something else?", 32, GOLD)).arrange(RIGHT, buff=1.1).next_to(q, DOWN, buff=0.5)
        self.go(s, 2, Write(q))
        self.play(LaggedStart(*[FadeIn(o, shift=UP * 0.15) for o in opts], lag_ratio=0.5), run_time=1.4)
        self.go(s, 3, FadeIn(T("the answer: in about two minutes", 28, DIM).to_edge(DOWN, buff=0.5)))
        self.close(s)

        # 2 · The obvious move
        s = "score"; self.title(2, "The obvious move")
        hd = T("Helpfulness, from 1 to 5", 42, GOLD).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(hd))
        sc = [4, 4, 3, 4, 5, 4, 3, 4, 4, 4, 3, 4, 5, 4, 4, 4, 3, 4, 4, 5, 4, 4, 3, 4, 4, 4, 4, 3, 5, 4]
        grid = VGroup(*[T(str(v), 30, INK) for v in sc]).arrange_in_grid(3, 10, buff=(0.55, 0.3)).shift(UP * 0.4)
        self.go(s, 1, LaggedStart(*[FadeIn(g) for g in grid], lag_ratio=0.04), rt=1.6)
        avg = T("average: 3.9    (a made-up number)", 34, GOLD).next_to(grid, DOWN, buff=0.6)
        self.go(s, 2, Write(avg))
        mon = T("“What do I fix on Monday?”", 34, BLUE).next_to(avg, DOWN, buff=0.5)
        self.go(s, 3, FadeIn(mon, shift=UP * 0.2))
        na = T("A number with no address.", 40, RED).to_edge(DOWN, buff=0.5)
        self.go(s, 4, Write(na), Indicate(avg, color=RED))
        self.close(s)

        # 3 · A real team
        s = "dates"; self.title(3, "A real team")
        hd = T("An AI assistant for apartment leases", 38).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(hd))
        notes = VGroup(*[RoundedRectangle(corner_radius=0.06, width=0.5, height=0.36, stroke_color=VIOLET, stroke_width=2, fill_color=VIOLET, fill_opacity=0.15) for _ in range(14)]).arrange(RIGHT, buff=0.12).next_to(hd, DOWN, buff=0.5)
        nl = T("a note on each conversation", 26, DIM).next_to(notes, DOWN, buff=0.2)
        self.go(s, 1, LaggedStart(*[FadeIn(n) for n in notes], lag_ratio=0.06), FadeIn(nl), rt=1.4)
        kinds = VGroup(T("lost the thread", 32, GOLD), T("failed handoff to a human", 32, GOLD), T("dates and rescheduling", 32, GOLD)).arrange(DOWN, aligned_edge=LEFT, buff=0.3).shift(LEFT * 2.6 + DOWN * 0.9)
        brace = Brace(kinds, RIGHT, color=DIM)
        share = T("over 60% of all failures", 30, VIOLET).next_to(brace, RIGHT, buff=0.2)
        self.go(s, 2, LaggedStart(*[FadeIn(k, shift=RIGHT * 0.2) for k in kinds], lag_ratio=0.4), GrowFromCenter(brace), FadeIn(share), rt=1.6)
        f66 = T("“next Tuesday”: failed 66% of the time", 32, RED).to_edge(DOWN, buff=1.3)
        self.go(s, 3, kinds[2].animate.set_color(RED), Write(f66))
        base = Rectangle(width=6, height=0.32, stroke_color=DIM, stroke_width=2).next_to(f66, DOWN, buff=0.3)
        fill = Rectangle(width=6 * 0.33, height=0.32, stroke_width=0, fill_color=GREEN, fill_opacity=0.6).align_to(base, LEFT).align_to(base, DOWN)
        lab = T("after fixes: 33% → 95%", 28, GREEN).next_to(base, RIGHT, buff=0.3)
        self.go(s, 4, FadeIn(base), FadeIn(fill), FadeIn(lab))
        self.play(fill.animate.stretch_to_fit_width(6 * 0.95).align_to(base, LEFT), run_time=1.0)
        self.go(s, 5, FadeOut(notes), FadeOut(nl), FadeIn(T("No helpfulness score ever pointed at dates.", 36).next_to(hd, DOWN, buff=0.55)))
        self.close(s)

        # 4 · After an outage
        s = "outage"; self.title(4, "After an outage")
        hd = T("The morning after a payment outage", 38).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(hd))
        dash = T("dashboard: helpfulness", 32, DIM).next_to(hd, DOWN, buff=0.6)
        cross = Line(dash.get_left(), dash.get_right(), color=RED, stroke_width=5)
        self.go(s, 1, FadeIn(dash))
        self.play(Create(cross), run_time=0.5)
        tk = VGroup(*[RoundedRectangle(corner_radius=0.06, width=1.1, height=0.42, stroke_color=GOLD, stroke_width=2, fill_color=GOLD, fill_opacity=0.12) for _ in range(6)]).arrange(DOWN, buff=0.1).shift(LEFT * 5 + DOWN * 1.1)
        tl = T("tickets, a raw note on each", 24, DIM).next_to(tk, UP, buff=0.2)
        self.go(s, 2, FadeOut(dash), FadeOut(cross), LaggedStart(*[FadeIn(t) for t in tk], lag_ratio=0.15), FadeIn(tl), rt=1.2)
        names = ["timeout at the issuer", "duplicate post", "other"]
        bk = VGroup(*[VGroup(RoundedRectangle(corner_radius=0.1, width=2.6, height=0.6, stroke_color=VIOLET, stroke_width=2.5), T(n, 24, VIOLET)) for n in names]).arrange(DOWN, buff=0.25).shift(LEFT * 1.4 + DOWN * 1.1)
        for b in bk:
            b[1].move_to(b[0])
        gl = T("grouped by cause", 24, DIM).next_to(bk, UP, buff=0.3).align_to(bk, LEFT)
        self.go(s, 3, FadeIn(bk), ReplacementTransform(tl, gl), *[tk[i].animate.scale(0.5).move_to(bk[[0, 0, 1, 0, 2, 1][i]][0].get_right() + RIGHT * (0.45 + 0.65 * [0, 1, 0, 2, 0, 1][i])) for i in range(6)], rt=1.2)
        ch = self.bars([3, 2, 1], ["issuer", "duplicate", "other"], colors=[VIOLET] * 3).shift(RIGHT * 3.9 + DOWN * 1.6)
        self.go(s, 4, LaggedStart(*[GrowFromEdge(c, DOWN) for c in ch], lag_ratio=0.3), rt=1.2)
        self.add(T("biggest first: what to fix first", 26, DIM).next_to(ch, UP, buff=0.35))
        br = T("Tickets come with error codes. Bot failures come with none.", 32, RED).to_edge(DOWN, buff=0.35)
        self.go(s, 5, Write(br), rt=1.2)
        self.close(s)

        # 5 · Make a guess
        s = "count"; self.title(5, "Make a guess")
        fl = T("40 traces → 13 fail notes → 5 groups", 36).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(fl))
        g = T("The prompt, or the search?", 40, GOLD).next_to(fl, DOWN, buff=0.6)
        self.go(s, 1, FadeIn(g, shift=UP * 0.2))
        vals = [5, 4, 2, 1, 1]
        labs = ["wrong chunk", "missed a chunk", "out of scope", "no citation", "card leaked"]
        ch = self.bars(vals, labs, w=0.75, unit=0.45).move_to(DOWN * 0.9 + LEFT * 1.2)
        self.go(s, 2, FadeOut(g), LaggedStart(*[GrowFromEdge(c, DOWN) for c in ch], lag_ratio=0.25), rt=1.4)
        run = T("running share: 38%, then 69%", 30, GREEN).next_to(ch, RIGHT, buff=0.6).shift(UP * 0.6)
        both = T("both are search problems", 30, GREEN).next_to(run, DOWN, aligned_edge=LEFT, buff=0.3)
        self.go(s, 3, ch[0][0].animate.set_color(GREEN), ch[1][0].animate.set_color(GREEN), FadeIn(run), FadeIn(both))
        ff = T("First fix: search. The prompt can wait.", 36, GREEN).to_edge(DOWN, buff=0.45)
        self.go(s, 4, Write(ff))
        self.close(s)

        # 6 · Name it
        s = "name"; self.title(6, "Name it")
        ea = T("Error analysis", 64, GREEN).shift(UP * 1.6)
        self.go(s, 0, Write(ea))
        oc = VGroup(T("Open coding", 44, GOLD), T("one note per trace, no fixed list yet", 28, DIM)).arrange(DOWN, buff=0.2).shift(LEFT * 3.4 + DOWN * 0.4)
        self.go(s, 1, FadeIn(oc, shift=UP * 0.2))
        ax = VGroup(T("Axial coding", 44, VIOLET), T("groups, then counts", 28, DIM)).arrange(DOWN, buff=0.2).shift(RIGHT * 3.4 + DOWN * 0.4)
        self.go(s, 2, FadeIn(ax, shift=UP * 0.2))
        self.go(s, 3, FadeIn(T("Read before you decide what to measure.", 36).to_edge(DOWN, buff=0.7)))
        self.close(s)

        # 7 · What it costs
        s = "guard"; self.title(7, "What it costs")
        hd = T("Now the costs", 42).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(hd))
        items = [(1, "Slow: 60% to 80% of development time", GOLD), (2, "A model first: tidy, generic buckets, like “unhelpful”", RED),
                 (3, "One leaked card number outweighs five clumsy sentences", RED), (4, "Code 30 traces yourself, and give a rare harm a check", GREEN)]
        lst = VGroup(*[T(t, 32, c) for _, t, c in items]).arrange(DOWN, aligned_edge=LEFT, buff=0.5).shift(DOWN * 0.4)
        for k, (ln, _, _) in enumerate(items):
            self.go(s, ln, FadeIn(lst[k], shift=UP * 0.15), rt=0.6)
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        q = T("What do you write first?", 42).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(q))
        m1 = T("One plain note per trace.", 40, GOLD).shift(UP * 0.8)
        self.go(s, 1, FadeIn(m1, shift=UP * 0.2))
        m2 = VGroup(T("read → note → group → count", 36, INK), T("fix the biggest group · guard the harmful one", 32, VIOLET)).arrange(DOWN, buff=0.3).next_to(m1, DOWN, buff=0.5)
        self.go(s, 2, FadeIn(m2, shift=UP * 0.2))
        m3 = T("Look before you measure.", 48, GREEN).next_to(m2, DOWN, buff=0.6)
        self.go(s, 3, Write(m3), rt=1.2)
        self.go(s, 4, FadeIn(T("Next: one good note per trace", 30, DIM).to_edge(DOWN, buff=0.5)))
        self.close(s)
        self.until(TL["duration"])
