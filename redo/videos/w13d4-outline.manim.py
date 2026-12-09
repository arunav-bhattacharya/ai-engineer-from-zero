"""3Blue1Brown-style twin of "A README a stranger can judge in a minute" (w13d4-outline), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
render: TIMELINE=.../w13d4-outline.timeline.json manim -r 2560,1440 --fps 30 w13d4-outline.manim.py ReadmeOutline"""
import json, os
from manim import *

TL = json.load(open(os.environ["TIMELINE"]))
SC = {s["id"]: s for s in TL["scenes"]}
BG, INK, DIM = "#0f1013", "#ece6da", "#6b6f7a"
BLUE, GREEN, RED, GOLD, VIOLET = "#58c4dd", "#83c167", "#fc6255", "#f0c674", "#b294f0"
config.background_color = BG

# Scripts write plain text with a little markup; tex() turns it into LaTeX, so "#9" stays text.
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



class ReadmeOutline(Scene):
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

    def travel(self, arrows, color=GOLD, rt=0.9):  # dots along arrows, all at once
        dots = [Dot(color=color, radius=0.1).move_to(a.get_start()) for a in arrows]
        self.add(*dots)
        self.play(*[MoveAlongPath(d, Line(a.get_start(), a.get_end())) for d, a in zip(dots, arrows)], run_time=rt)
        self.remove(*dots)

    def construct(self):
        ch = lambda a, b, c=DIM: Arrow(a.get_right(), b.get_left(), buff=0.12, stroke_width=4, color=c, max_tip_length_to_length_ratio=0.25)
        down = lambda a, b, c=DIM: Arrow(a.get_bottom(), b.get_top(), buff=0.12, stroke_width=4, color=c, max_tip_length_to_length_ratio=0.25)
        # 1 · The question
        s = "ask"; self.title(1, "The question")
        page = node("README.md", BLUE, w=2.8).shift(UP * 1.4)
        clock = T("one minute", 30, GOLD).next_to(page, RIGHT, buff=0.8)
        self.go(s, 0, FadeIn(page), rt=0.5)
        self.wait(1.4); self.play(FadeIn(clock), run_time=0.4)
        no = T("no clone, no run", 30, RED).next_to(page, DOWN, buff=0.5)
        self.wait(2.2); self.play(FadeIn(no), run_time=0.4)
        proj = T("The README is the project.", 34, VIOLET).next_to(no, DOWN, buff=0.6)
        self.go(s, 1, rt=0)
        self.wait(2.4); self.play(Write(proj), run_time=0.8)
        q = T("What does a stranger need on one page?", 34, GOLD).to_edge(DOWN, buff=0.7)
        self.go(s, 2, Write(q), rt=0.9)
        self.close(s)

        # 2 · Release notes
        s = "notes"; self.title(2, "Release notes")
        hd = T("You know release notes", 34, GOLD).to_edge(UP, buff=1.0)
        self.go(s, 0, Write(hd), rt=0.7)
        maps = [("release note", "the summary"), ("runbook", "Run it"), ("known issues", "Known limitations")]
        table = VGroup(*[VGroup(T(a, 30, INK), T("→", 30, DIM), T(b, 30, VIOLET)).arrange(RIGHT, buff=0.3) for a, b in maps])
        table.arrange(DOWN, aligned_edge=LEFT, buff=0.35).next_to(hd, DOWN, buff=0.8)
        self.go(s, 1, rt=0)
        self.wait(1.2); self.play(FadeIn(table[0], shift=RIGHT * 0.15), run_time=0.4)
        self.wait(2.0); self.play(FadeIn(table[1], shift=RIGHT * 0.15), run_time=0.4)
        self.wait(1.6); self.play(FadeIn(table[2], shift=RIGHT * 0.15), run_time=0.4)
        brk = VGroup(T("release notes: users who read on", 30, GREEN), T("a README: a stranger who leaves after a minute", 30, RED)).arrange(DOWN, buff=0.25).to_edge(DOWN, buff=0.8)
        self.go(s, 2, rt=0)
        self.wait(1.2); self.play(FadeIn(brk[0]), run_time=0.4)
        self.wait(3.6); self.play(FadeIn(brk[1]), run_time=0.4)
        self.close(s)

        # 3 · Question order
        s = "order"; self.title(3, "Question order")
        hd = T("Order the sections by the questions", 34, GOLD).to_edge(UP, buff=1.0)
        qs = [("1. What does it do?", "summary"), ("2. Does it work?", "demo GIF"), ("3. How good are the results?", "Results"),
              ("4. How does it work?", "How it works"), ("5. Can I run it?", "Run it"), ("6. Where does it fail?", "Known limitations")]
        names = VGroup(*[T(a, 30, INK) for a, b in qs]).arrange(DOWN, aligned_edge=LEFT, buff=0.26)
        secs = VGroup(*[T(b, 28, GREEN) for a, b in qs])
        x0 = max(n.get_right()[0] for n in names) + 0.8
        for sc, n in zip(secs, names):
            sc.match_y(n); sc.shift(RIGHT * (x0 - sc.get_left()[0]))
        rows = VGroup(*[VGroup(n, sc) for n, sc in zip(names, secs)]).next_to(hd, DOWN, buff=0.5)
        self.go(s, 0, Write(hd), rt=0.6)
        self.wait(2.0); self.play(FadeIn(rows[0], shift=RIGHT * 0.15), run_time=0.4)
        self.wait(0.8); self.play(FadeIn(rows[1], shift=RIGHT * 0.15), run_time=0.4)
        self.wait(0.6); self.play(FadeIn(rows[2], shift=RIGHT * 0.15), run_time=0.4)
        self.go(s, 1, FadeIn(rows[3], shift=RIGHT * 0.15), rt=0.4)
        self.wait(0.8); self.play(FadeIn(rows[4], shift=RIGHT * 0.15), run_time=0.4)
        self.wait(0.6); self.play(FadeIn(rows[5], shift=RIGHT * 0.15), run_time=0.4)
        first = SurroundingRectangle(rows[0:3], color=GOLD, buff=0.15, corner_radius=0.1)
        fl = T("the first screen", 28, GOLD).next_to(first, LEFT, buff=0.25)
        self.go(s, 2, rt=0)
        self.wait(1.6); self.play(Create(first), FadeIn(fl), run_time=0.6)
        self.close(s)

        # 4 · Make a guess
        s = "predict"; self.title(4, "Make a guess")
        acc = T("Accuracy: 92%", 48, GOLD).shift(UP * 1.6)
        self.go(s, 0, Write(acc), rt=0.6)
        q = T("Is that good? Make a guess.", 34, INK).to_edge(DOWN, buff=0.8)
        self.wait(2.0); self.play(Write(q), run_time=0.8)
        qq = VGroup(T("Of how many cases?", 32, RED), T("Measured how?", 32, RED), T("Compared with what?", 32, RED)).arrange(DOWN, buff=0.3).next_to(acc, DOWN, buff=0.7)
        self.go(s, 1, FadeOut(q), FadeIn(qq[0]), rt=0.4)
        self.wait(0.9); self.play(FadeIn(qq[1]), run_time=0.4)
        self.wait(0.8); self.play(FadeIn(qq[2]), run_time=0.4)
        verdict = T("12 cases, 1 run: almost nothing", 32, GOLD).to_edge(DOWN, buff=0.8)
        self.go(s, 2, FadeIn(verdict), rt=0.5)
        self.close(s)

        # 5 · Type it by hand?
        s = "break"; self.title(5, "Type it by hand?")
        hd = T("Type the count by hand?", 34, GOLD).to_edge(UP, buff=1.0)
        readme = node("README: 92% on 12 cases", BLUE, w=5.2, size=28).shift(LEFT * 3.2 + UP * 0.6)
        evalf = node("eval file: 12 cases", GREEN, w=4.0, size=28).shift(RIGHT * 3.4 + UP * 0.6)
        self.go(s, 0, Write(hd), rt=0.6)
        self.wait(0.6); self.play(FadeIn(readme), FadeIn(evalf), run_time=0.5)
        ev2 = node("eval file: 20 cases, 85%", GREEN, w=4.6, size=28).move_to(evalf)
        self.go(s, 1, rt=0)
        self.wait(2.4); self.play(ReplacementTransform(evalf, ev2), run_time=0.8)
        stale = T("the README still shows the old number", 30, RED).next_to(readme, DOWN, buff=0.4)
        self.wait(1.6); self.play(FadeIn(stale), readme[0].animate.set_stroke(RED), run_time=0.5)
        lie = T("A typed number drifts. Sooner or later, the page lies.", 32, RED).to_edge(DOWN, buff=0.8)
        self.go(s, 2, Write(lie), rt=0.8)
        self.close(s)

        # 6 · A script owns the numbers
        s = "script"; self.title(6, "A script owns the numbers")
        evalf = node("newest eval file", GREEN, w=3.4).shift(LEFT * 4.2 + UP * 1.4)
        tool = node("readme_check.py", GOLD, w=3.2).shift(UP * 1.4)
        page = node("README.md", BLUE, w=2.8).shift(RIGHT * 4.2 + UP * 1.4)
        a1, a2 = ch(evalf, tool), ch(tool, page)
        self.go(s, 0, FadeIn(evalf), FadeIn(tool), FadeIn(page), rt=0.5)
        self.wait(1.4); self.play(GrowArrow(a1), run_time=0.4); self.travel([a1], GOLD, 0.6)
        mk = T("<tt><!-- results:start --></tt> ... <tt><!-- results:end --></tt>", 28, DIM).next_to(page, DOWN, buff=0.4).set_x(0)
        self.wait(1.4); self.play(GrowArrow(a2), FadeIn(mk), run_time=0.5); self.travel([a2], GOLD, 0.6)
        blk = VGroup(T("run file · commit · 15 tasks · 3 trials", 30, GREEN), T("and a baseline: the first run", 30, GREEN)).arrange(DOWN, buff=0.25).next_to(mk, DOWN, buff=0.5)
        self.go(s, 1, FadeIn(blk[0]), rt=0.4)
        self.wait(2.4); self.play(FadeIn(blk[1]), run_time=0.4)
        fail = T("fails on a TODO, a broken link, or a key", 30, RED).to_edge(DOWN, buff=0.7)
        self.go(s, 2, FadeIn(fail), rt=0.5)
        self.close(s)

        # 7 · The limits
        s = "guard"; self.title(7, "The limits")
        hd = T("Two limits", 34, GOLD).to_edge(UP, buff=1.0)
        l1 = VGroup(Tex(r"small suite: on 15 tasks, one task moves pass$^3$ by almost 7 points", font_size=30, color=INK), T("so say that on the page", 30, GREEN)).arrange(DOWN, buff=0.25).next_to(hd, DOWN, buff=0.6)
        self.go(s, 0, Write(hd), rt=0.6)
        self.wait(1.6); self.play(FadeIn(l1[0]), run_time=0.4)
        self.wait(4.2); self.play(FadeIn(l1[1]), run_time=0.4)
        l2 = VGroup(T("a generated block proves only what the eval measures", 30, VIOLET), T("name each limit by an input that breaks the helper", 30, GREEN)).arrange(DOWN, buff=0.25).next_to(l1, DOWN, buff=0.7)
        self.go(s, 1, FadeIn(l2[0]), rt=0.4)
        self.wait(3.6); self.play(FadeIn(l2[1]), run_time=0.4)
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        q1 = T("What does a stranger need on one page?", 34).to_edge(UP, buff=1.2)
        a1 = T("The answers in question order, with the best ones on the first screen.", 30, GREEN).next_to(q1, DOWN, buff=0.5)
        self.go(s, 0, Write(q1), rt=0.8)
        self.wait(2.0); self.play(FadeIn(a1), run_time=0.5)
        a2 = VGroup(T("Every number comes from the eval file, with its count and a baseline.", 30, VIOLET), T("Every limit names an input.", 30, GOLD)).arrange(DOWN, buff=0.25).next_to(a1, DOWN, buff=0.6)
        self.go(s, 1, FadeIn(a2[0]), rt=0.4)
        self.wait(3.4); self.play(FadeIn(a2[1]), run_time=0.4)
        nx = T("Next: honest limits, and a clean clone", 28, DIM).to_edge(DOWN, buff=0.45)
        self.go(s, 2, FadeIn(nx), rt=0.5)
        self.close(s)
        self.until(TL["duration"])
