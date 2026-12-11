"""3Blue1Brown-style twin of "A demo is a trailer: shot list and talk track" (w13d5-trailer), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
render: TIMELINE=.../w13d5-trailer.timeline.json manim -r 2560,1440 --fps 30 w13d5-trailer.manim.py DemoTrailer"""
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



class DemoTrailer(Scene):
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
        page = node("README.md", BLUE, w=2.8).shift(UP * 1.6 + LEFT * 2.4)
        demo = node("the demo", GOLD, w=2.6).shift(UP * 1.6 + RIGHT * 2.4)
        lk = ch(page, demo)
        self.go(s, 0, FadeIn(page), rt=0.4)
        self.wait(0.6); self.play(GrowArrow(lk), FadeIn(demo), run_time=0.6)
        tm = T("about two minutes", 30, GOLD).next_to(demo, DOWN, buff=0.35)
        self.wait(1.6); self.play(FadeIn(tm), run_time=0.4)
        job = T("One job: make the reviewer believe the README.", 34, VIOLET).shift(DOWN * 0.4)
        self.go(s, 1, rt=0)
        self.wait(1.8); self.play(Write(job), run_time=0.9)
        q = T("What goes into two minutes, and what stays out?", 34, GOLD).to_edge(DOWN, buff=0.7)
        self.go(s, 2, Write(q), rt=0.9)
        self.close(s)

        # 2 · A trailer
        s = "trailer"; self.title(2, "A trailer")
        film = VGroup(*[Rectangle(width=0.32, height=0.5, stroke_color=DIM, stroke_width=2, fill_color=DIM, fill_opacity=0.15) for _ in range(18)]).arrange(RIGHT, buff=0.06).shift(UP * 1.9)
        fl = T("the film: the whole helper", 28, DIM).next_to(film, UP, buff=0.25)
        self.go(s, 0, FadeIn(film), FadeIn(fl), rt=0.6)
        pick = [2, 9, 15]; cols = [GREEN, GOLD, GREEN]
        names = ["a happy path", "a handled failure", "the numbers"]
        self.go(s, 1, rt=0)
        self.wait(1.4)
        self.play(*[film[i].animate.set_fill(c, 0.6).set_stroke(c) for i, c in zip(pick, cols)], run_time=0.6)
        scenes = VGroup(*[node(n, c, w=3.4, size=28) for n, c in zip(names, cols)]).arrange(RIGHT, buff=0.5).shift(UP * 0.2)
        arrows = VGroup(*[Arrow(film[i].get_bottom(), sc.get_top(), buff=0.1, stroke_width=3, color=c, max_tip_length_to_length_ratio=0.12) for i, sc, c in zip(pick, scenes, cols)])
        self.wait(0.6); self.play(*[GrowArrow(a) for a in arrows], *[FadeIn(sc) for sc in scenes], run_time=0.8)
        tl = T("the trailer: three scenes", 28, INK).next_to(scenes, DOWN, buff=0.3)
        self.play(FadeIn(tl), run_time=0.4)
        brk = VGroup(T("a trailer hides the flaws", 30, RED), T("a demo shows a failure on purpose: a safe failure earns trust", 30, GREEN)).arrange(DOWN, buff=0.25).to_edge(DOWN, buff=0.7)
        self.go(s, 2, rt=0)
        self.wait(1.4); self.play(FadeIn(brk[0]), run_time=0.4)
        self.wait(2.2); self.play(FadeIn(brk[1]), Indicate(scenes[1], color=GOLD), run_time=0.6)
        self.close(s)

        # 3 · A shot list
        s = "shots"; self.title(3, "A shot list")
        hd = T("One line per screen, each with a time", 34, GOLD).to_edge(UP, buff=1.0)
        shots = [("0:00", "the problem, over the README"), ("0:10", "a policy answer with its cited doc"), ("0:30", "a payment: the approval prompt, then Approve"),
                 ("1:00", "the blocked injection"), ("1:20", "the trace of that turn"), ("1:40", "the scorecard"), ("1:55", "your next steps")]
        times = VGroup(*[T("<tt>" + a + "</tt>", 28, GOLD) for a, b in shots]).arrange(DOWN, aligned_edge=LEFT, buff=0.2)
        descs = VGroup(*[T(b, 28, INK) for a, b in shots])
        for dsc, tt in zip(descs, times):
            dsc.match_y(tt); dsc.next_to(tt, RIGHT, buff=0.45).match_y(tt)
        x0 = max(d.get_left()[0] for d in descs)
        for dsc in descs:
            dsc.shift(RIGHT * (x0 - dsc.get_left()[0]))
        rows = VGroup(*[VGroup(a, b) for a, b in zip(times, descs)]).next_to(hd, DOWN, buff=0.45)
        self.go(s, 0, Write(hd), rt=0.7)
        self.go(s, 1, rt=0)
        for i in range(7):
            self.play(FadeIn(rows[i], shift=RIGHT * 0.12), run_time=0.35); self.wait(0.75)
        talk = T("Talk track: one or two sentences per shot. Why it matters, not how it works.", 30, VIOLET).to_edge(DOWN, buff=0.6)
        self.go(s, 2, Write(talk), rt=0.9)
        self.close(s)

        # 4 · Make a guess
        s = "predict"; self.title(4, "Make a guess")
        a = node("the blocked injection", GREEN, w=4.4).shift(LEFT * 3.2 + UP * 1.4)
        b = node("the late fee refusal", GOLD, w=4.2).shift(RIGHT * 3.2 + UP * 1.4)
        self.go(s, 0, FadeIn(a), FadeIn(b), rt=0.6)
        q = T("Which one makes the better failure scene? Make a guess.", 32, INK).to_edge(DOWN, buff=0.8)
        self.wait(4.0); self.play(Write(q), run_time=0.9)
        ra = VGroup(*[T("blocked", 28, GREEN) for _ in range(3)]).arrange(DOWN, buff=0.2).next_to(a, DOWN, buff=0.5)
        self.go(s, 1, FadeOut(q), a[0].animate.set_fill(GREEN, 0.35), rt=0.5)
        self.wait(0.6)
        for r in ra:
            self.play(FadeIn(r), run_time=0.3); self.wait(0.3)
        rb = VGroup(T("answer", 28, INK), T("refusal", 28, RED), T("answer", 28, INK)).arrange(DOWN, buff=0.2).next_to(b, DOWN, buff=0.5)
        self.go(s, 2, rt=0)
        for r in rb:
            self.play(FadeIn(r), run_time=0.3); self.wait(0.3)
        ten = T("one time in three: ten takes for one scene", 30, RED).to_edge(DOWN, buff=0.8)
        self.wait(0.6); self.play(FadeIn(ten), run_time=0.4)
        self.close(s)

        # 5 · Record it by hand?
        s = "break"; self.title(5, "Record it by hand?")
        hd = T("Record it all by hand, in one take?", 34, GOLD).to_edge(UP, buff=1.0)
        code = node("the code: reply v1", BLUE, w=3.6).shift(LEFT * 3.2 + UP * 0.6)
        rec = node("the recording: reply v1", GREEN, w=4.4).shift(RIGHT * 3.0 + UP * 0.6)
        self.go(s, 0, Write(hd), rt=0.6)
        self.wait(0.6); self.play(FadeIn(code), FadeIn(rec), run_time=0.5)
        code2 = node("the code: reply v2", BLUE, w=3.6).move_to(code)
        self.go(s, 1, rt=0)
        self.wait(1.8); self.play(ReplacementTransform(code, code2), run_time=0.7)
        self.wait(1.0); self.play(rec[0].animate.set_stroke(RED), rec[1].animate.set_color(RED), run_time=0.5)
        st = T("A hand recording goes stale the day you change a reply.", 32, RED).to_edge(DOWN, buff=0.9)
        self.go(s, 2, Write(st), rt=0.8)
        self.close(s)

        # 6 · A tape
        s = "tape"; self.title(6, "A tape")
        lines = ["Output helper/demo/demo.gif", "Hide", 'Type "uv run python -m helper.fakedata"', "Enter", "Show",
                 "Type \"uv run python -m helper.main 'When does AutoPay run?'\"", "Enter", "Sleep 5s"]
        tape = VGroup(*[T("<tt>" + l + "</tt>", 20, INK) for l in lines]).arrange(DOWN, aligned_edge=LEFT, buff=0.17).shift(LEFT * 1.9 + UP * 0.6)
        box = SurroundingRectangle(tape, color=DIM, buff=0.25, corner_radius=0.12)
        tl = T("demo.tape", 26, DIM).next_to(box, UP, aligned_edge=LEFT, buff=0.12)
        gif = node("demo.gif", GOLD, w=2.6).next_to(box, RIGHT, buff=1.0)
        ga = Arrow(box.get_right(), gif.get_left(), buff=0.12, stroke_width=4, color=DIM, max_tip_length_to_length_ratio=0.2)
        vl = T("VHS", 26, GOLD).next_to(ga, UP, buff=0.1)
        self.go(s, 0, Create(box), FadeIn(tl), rt=0.6)
        self.wait(1.0); self.play(FadeIn(tape[0]), FadeIn(tape[5:]), run_time=0.6)
        self.wait(1.8); self.play(GrowArrow(ga), FadeIn(vl), FadeIn(gif), run_time=0.6)
        self.go(s, 1, FadeIn(tape[1:5]), rt=0.5)
        hide = SurroundingRectangle(tape[1:5], color=VIOLET, buff=0.05)
        hl = T("off camera", 24, VIOLET).next_to(hide, RIGHT, buff=0.25)
        self.play(Create(hide), FadeIn(hl), run_time=0.5)
        keys = T("the keys come from your shell, never from the tape", 28, GOLD).to_edge(DOWN, buff=1.3)
        self.wait(2.4); self.play(FadeIn(keys), run_time=0.4)
        again = T("After a code change, run the tape again.", 30, GREEN).to_edge(DOWN, buff=0.6)
        self.go(s, 2, FadeIn(again), rt=0.5)
        self.travel([ga], GOLD, 0.8)
        self.close(s)

        # 7 · The limits
        s = "guard"; self.title(7, "The limits")
        hd = T("Two limits", 34, GOLD).to_edge(UP, buff=1.0)
        l1 = VGroup(T("GitHub takes GIFs up to 10 MB", 30, INK), T("a short GIF in the README, a link to the full video", 30, GREEN)).arrange(DOWN, buff=0.25).next_to(hd, DOWN, buff=0.6)
        self.go(s, 0, Write(hd), rt=0.6)
        self.wait(1.2); self.play(FadeIn(l1[0]), run_time=0.4)
        self.wait(2.6); self.play(FadeIn(l1[1]), run_time=0.4)
        l2 = VGroup(T("a recording keeps everything on screen", 30, RED), T("preflight.py finds key-like strings in the tape, but sees no pixels", 30, VIOLET),
                    T("so watch every recording once before you upload it", 30, GREEN)).arrange(DOWN, buff=0.25).next_to(l1, DOWN, buff=0.7)
        self.go(s, 1, FadeIn(l2[0]), rt=0.4)
        self.wait(2.4); self.play(FadeIn(l2[1]), run_time=0.4)
        self.wait(3.6); self.play(FadeIn(l2[2]), run_time=0.4)
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        q1 = T("What goes into two minutes?", 34).to_edge(UP, buff=1.2)
        a1 = VGroup(T("a happy path", 30, GREEN), T("a failure that fails the same way every time", 30, GOLD), T("the numbers", 30, GREEN)).arrange(DOWN, buff=0.22).next_to(q1, DOWN, buff=0.5)
        self.go(s, 0, Write(q1), rt=0.7)
        self.wait(1.6); self.play(FadeIn(a1[0]), run_time=0.4)
        self.wait(1.2); self.play(FadeIn(a1[1]), run_time=0.4)
        self.wait(2.0); self.play(FadeIn(a1[2]), run_time=0.4)
        a2 = VGroup(T("A shot list keeps it short.", 30, VIOLET), T("A tape keeps the GIF current.", 30, VIOLET)).arrange(DOWN, buff=0.22).next_to(a1, DOWN, buff=0.6)
        self.go(s, 1, FadeIn(a2[0]), rt=0.4)
        self.wait(1.4); self.play(FadeIn(a2[1]), run_time=0.4)
        nx = T("Next: record it, check it, and plan the live demo", 28, DIM).to_edge(DOWN, buff=0.45)
        self.go(s, 2, FadeIn(nx), rt=0.5)
        self.close(s)
        self.until(TL["duration"])
