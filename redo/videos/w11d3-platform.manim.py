"""3Blue1Brown-style twin of "Many tasks, where to fine-tune, and vendor claims" (w11d3-platform), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
From the lesson: task arithmetic 0.50 + 0.03 - 0.02 = 0.51; OpenAI closes self-serve fine-tuning (May 2026, no new jobs from
December 2026); a full 7B fine-tune needs over 100 GB; Oumi's claim: 88.8% vs 82.5% (GPT-5.4) and 81.3% (Opus 4.6),
about $0.01, $1.08 and $2.13 per 1,000 queries, 77 intents.
render: TIMELINE=.../w11d3-platform.timeline.json manim -r 2560,1440 --fps 30 w11d3-platform.manim.py ManyTasks"""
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
           ("≈", r"$\approx$"), ("…", r"\dots{}"), ("    ", r"\quad "), ("≤", r"$\leq$"), ("≥", r"$\geq$")]


def tex(s):
    s = "".join(TEX_ESC.get(c, c) for c in s)
    for a, b in TEX_SUB:
        s = s.replace(a, b)
    return s


def T(s, size=36, color=INK):
    m = Tex(tex(s), font_size=size, color=color)
    if m.width > 13.0:  # never wider than the frame
        m.scale_to_fit_width(13.0)
    return m


def node(label, color, w=2.3, h=0.9, size=28):
    box = RoundedRectangle(corner_radius=0.18, width=w, height=h, stroke_color=color, stroke_width=3, fill_color=color, fill_opacity=0.12)
    t = T(label, size)
    if t.width > w - 0.25:
        t.scale_to_fit_width(w - 0.25)
    return VGroup(box, t).arrange(ORIGIN)


def arrow(a, b, color=DIM, buff=0.1):
    return Arrow(a, b, buff=buff, stroke_width=3, color=color, max_tip_length_to_length_ratio=0.15)


def chain(labels, colors, w=2.6, buff=0.8, h=0.9, size=28):
    boxes = VGroup(*[node(t, c, w=w, h=h, size=size) for t, c in zip(labels, colors)]).arrange(RIGHT, buff=buff)
    arrows = VGroup(*[Arrow(boxes[i].get_right(), boxes[i + 1].get_left(), buff=0.06, stroke_width=3, color=DIM,
                            max_tip_length_to_length_ratio=0.3) for i in range(len(boxes) - 1)])
    return boxes, arrows


def rows(items, size=30, buff=0.3):  # items: (text, color)
    return VGroup(*[T(t, size, c) for t, c in items]).arrange(DOWN, buff=buff, aligned_edge=LEFT)


def code(lines, size=24, color=INK):
    return VGroup(*[T("<tt>" + l + "</tt>", size, color) for l in lines]).arrange(DOWN, buff=0.14, aligned_edge=LEFT)


def bars(vals, colors, labels, unit=1.0, w=1.1, buff=0.9, size=26):  # bars standing on one base line
    bs = VGroup(*[Rectangle(width=w, height=max(0.02, v * unit), stroke_width=0, fill_color=c, fill_opacity=0.85) for v, c in zip(vals, colors)])
    bs.arrange(RIGHT, buff=buff, aligned_edge=DOWN)
    ls = VGroup(*[T(l, size, c).next_to(b, DOWN, buff=0.2) for l, c, b in zip(labels, colors, bs)])
    return bs, ls


def person(color, r=0.28):
    h = Circle(radius=r, color=color, fill_opacity=0.3, stroke_width=3)
    b = Arc(radius=r * 1.6, start_angle=PI * 0.1, angle=PI * 0.8, color=color, stroke_width=3).next_to(h, DOWN, buff=0.08)
    return VGroup(h, b)

TASKS = [("intent labels", GREEN), ("receipt fields", GOLD), ("house tone", VIOLET)]




class ManyTasks(Scene):
    def until(self, t):
        dt = t - self.renderer.time
        if dt > 1e-3:
            self.wait(dt)

    def line(self, sid, k):
        return SC[sid]["lines"][k]["start"]

    def go(self, sid, k, *anims, rt=0.8):
        t = min(self.line(sid, k), SC[sid]["end"] - 1.75 - rt)  # every line fully drawn by the scene end minus 1.6 s
        self.until(t)
        if anims:
            self.play(*anims, run_time=rt)

    def mid(self, sid, k, frac, *anims, rt=0.5):  # an animation part way through line k
        ln = SC[sid]["lines"][k]
        self.until(min(ln["start"] + frac * (ln["end"] - ln["start"]), SC[sid]["end"] - 1.75 - rt))
        self.play(*anims, run_time=rt)

    def close(self, sid):
        self.until(SC[sid]["end"] - 1.9)  # a new movie part here: no forced keyframe in the last still seconds
        self.until(SC[sid]["end"] - 0.55)
        if self.mobjects:
            self.play(*[FadeOut(m) for m in self.mobjects], run_time=0.45)
        self.until(SC[sid]["end"])

    def title(self, n, text):
        self.add(T(f"<b>{n}</b>    {text}", 28, DIM).to_corner(UL, buff=0.45))

    def construct(self):
        # 1 · Three narrow tasks
        s = "pickup"; self.title(1, "Three narrow tasks")
        h = T("Three narrow tasks", 34, INK).shift(UP * 2.3)
        ts = VGroup(*[node(t, c, w=3.4) for t, c in TASKS]).arrange(RIGHT, buff=0.6).shift(UP * 0.6)
        q = T("one model, or three?", 36, GOLD).shift(DOWN * 1.2)
        self.go(s, 0, FadeIn(h), LaggedStart(*[FadeIn(t) for t in ts], lag_ratio=0.5), rt=1.8)
        self.mid(s, 0, 0.75, Write(q), rt=0.7)
        self.close(s)

        # 2 · Three ways
        s = "ways"; self.title(2, "Three ways")
        cols = []
        x0 = [-4.6, 0, 4.6]
        for i, (hd, col) in enumerate([("1. Multi-task: one model", BLUE), ("2. One adapter per task", GREEN), ("3. Train apart, then merge", VIOLET)]):
            cols.append(T(hd, 28, col).move_to(RIGHT * x0[i] + UP * 2.2))
        m = node("one model, all three tasks", BLUE, w=3.8, h=0.8, size=24).move_to(LEFT * 4.6 + UP * 1.0)
        n1 = rows([("the tasks can pull against each other", RED), ("one change: a new run for all three", RED)], 22, 0.15).next_to(m, DOWN, buff=0.35)
        self.go(s, 0, FadeIn(cols[0]), FadeIn(m), rt=0.6)
        self.mid(s, 0, 0.55, FadeIn(n1), rt=0.5)
        base = Rectangle(width=3.6, height=0.6, color=DIM, fill_opacity=0.3).move_to(UP * 0.6)
        bl = T("a shared base: frozen", 22, DIM).move_to(base)
        ads = VGroup(*[Rectangle(width=1.0, height=0.4, color=c, fill_opacity=0.6) for _, c in TASKS]).arrange(RIGHT, buff=0.2).next_to(base, UP, buff=0.12)
        n2 = rows([("an adapter: a small file of extra numbers", GREEN), ("each one trains, ships and rolls back alone", GREEN)], 22, 0.15).next_to(base, DOWN, buff=0.35)
        self.go(s, 1, FadeIn(cols[1]), FadeIn(base), FadeIn(bl), rt=0.6)
        self.mid(s, 1, 0.3, LaggedStart(*[GrowFromEdge(a, DOWN) for a in ads], lag_ratio=0.3), FadeIn(n2[0]), rt=0.9)
        self.mid(s, 1, 0.65, FadeIn(n2[1]), rt=0.4)
        runs = VGroup(*[node(t, c, w=1.2, h=0.5, size=18) for t, c in [("run 1", GREEN), ("run 2", GOLD), ("run 3", VIOLET)]]).arrange(RIGHT, buff=0.2).move_to(RIGHT * 4.6 + UP * 1.3)
        mg = node("one merged model", VIOLET, w=3.2, h=0.7, size=24).move_to(RIGHT * 4.6 + DOWN * 0.2)
        ma = VGroup(*[arrow(r.get_bottom(), mg.get_top(), DIM, buff=0.05) for r in runs])
        self.go(s, 2, FadeIn(cols[2]), FadeIn(runs), GrowArrow(ma[0]), GrowArrow(ma[1]), GrowArrow(ma[2]), FadeIn(mg), rt=0.9)
        self.close(s)

        # 3 · One training, three queues
        s = "analogy"; self.title(3, "One training, three queues")
        base = Rectangle(width=8.0, height=0.8, color=BLUE, fill_opacity=0.2).shift(UP * 0.2)
        bl = T("the same basic training", 26, BLUE).move_to(base)
        qs = VGroup(*[node(t, c, w=2.4, h=0.7, size=24) for t, c in [("refunds", GREEN), ("disputes", GOLD), ("cards", VIOLET)]]).arrange(RIGHT, buff=0.4).next_to(base, UP, buff=0.3)
        h = T("Every agent: the same training. Each queue: its own short practice.", 28, INK).shift(UP * 2.5)
        self.go(s, 0, Write(h), FadeIn(base), FadeIn(bl), rt=1.0)
        self.mid(s, 0, 0.6, LaggedStart(*[FadeIn(q, shift=DOWN * 0.2) for q in qs], lag_ratio=0.3), rt=1.0)
        mp = rows([("the shared training = the frozen base", BLUE), ("each short practice = an adapter", GREEN)], 30, 0.25).shift(DOWN * 1.6)
        self.go(s, 1, LaggedStart(*[FadeIn(m) for m in mp], lag_ratio=0.6), rt=1.2)
        self.close(s)

        # 4 · Make a guess
        s = "merge"; self.title(4, "Make a guess")
        h = T("Task arithmetic: add the change that each task made", 30, INK).shift(UP * 2.4)
        self.go(s, 0, Write(h), rt=0.9)
        nl = NumberLine(x_range=[0.46, 0.56, 0.01], length=10, color=DIM, include_numbers=True, font_size=22,
                        decimal_number_config={"num_decimal_places": 2}).shift(DOWN * 0.2)
        b = Dot(nl.n2p(0.50), color=INK, radius=0.12); bl = T("base: 0.50", 24, INK).next_to(b, DOWN, buff=0.55)
        self.mid(s, 0, 0.75, Create(nl), FadeIn(b), FadeIn(bl), rt=0.8)
        a1 = Arrow(nl.n2p(0.50) + UP * 0.7, nl.n2p(0.53) + UP * 0.7, buff=0, color=GREEN, stroke_width=4)
        l1 = T("1st task: +0.03", 24, GREEN).next_to(a1, UP, buff=0.1)
        a2 = Arrow(nl.n2p(0.53) + UP * 1.4, nl.n2p(0.51) + UP * 1.4, buff=0, color=RED, stroke_width=4)
        l2 = T("2nd task: -0.02", 24, RED).next_to(a2, UP, buff=0.1)
        self.go(s, 1, GrowArrow(a1), FadeIn(l1), rt=0.6)
        self.mid(s, 1, 0.3, GrowArrow(a2), FadeIn(l2), rt=0.6)
        g = T("Pause and guess: what does the merge store?", 30, VIOLET).to_edge(DOWN, buff=1.0)
        self.mid(s, 1, 0.7, Write(g), rt=0.7)
        e = MathTex(r"0.50 + 0.03 - 0.02 = 0.51", font_size=44, color=GREEN).to_edge(DOWN, buff=1.0)
        d = Dot(nl.n2p(0.51), color=GREEN, radius=0.14)
        t = T("TIES and DARE: drop small or clashing changes first", 26, GOLD).to_edge(DOWN, buff=0.4)
        self.go(s, 2, FadeOut(g), Write(e), FadeIn(d), rt=0.8)
        self.mid(s, 2, 0.5, FadeIn(t), rt=0.5)
        self.close(s)

        # 5 · Score every task
        s = "guard"; self.title(5, "Score every task")
        h = T("A merge can do worse at each task. Score every task on its own eval.", 28, GOLD).shift(UP * 2.4)
        self.go(s, 0, Write(h), rt=1.0)
        base = Rectangle(width=9.0, height=0.6, color=DIM, fill_opacity=0.3).shift(DOWN * 0.6)
        bl = T("the base", 24, DIM).move_to(base)
        ads = VGroup(*[VGroup(node(f"{t}: v3", c, w=2.8, h=0.7, size=22), T("eval · rollback", 20, c)).arrange(DOWN, buff=0.12) for t, c in TASKS]).arrange(RIGHT, buff=0.3).next_to(base, UP, buff=0.3)
        p = T("on a payments team: separate adapters", 28, INK).next_to(base, DOWN, buff=0.4)
        q = T("each with a version, its own eval and its own rollback", 26, GREEN).next_to(p, DOWN, buff=0.2)
        self.go(s, 1, FadeIn(base), FadeIn(bl), LaggedStart(*[FadeIn(a) for a in ads], lag_ratio=0.3), FadeIn(p), rt=1.2)
        self.mid(s, 1, 0.55, FadeIn(q), rt=0.5)
        self.close(s)

        # 6 · The platform you rent
        s = "break"; self.title(6, "The platform you rent")
        h = T("Where do you train?", 34, INK).shift(UP * 2.3)
        pl = node("the platform that you rent", BLUE, w=4.6).shift(UP * 0.9)
        sf = node("self-serve fine-tuning", BLUE, w=4.6, h=0.7, size=24).next_to(pl, DOWN, buff=0.2)
        self.go(s, 0, Write(h), FadeIn(pl), FadeIn(sf), rt=0.8)
        t1 = T("May 2026: OpenAI begins to close it", 28, GOLD).shift(DOWN * 1.0)
        self.mid(s, 0, 0.6, FadeIn(t1), sf.animate.set_opacity(0.5), rt=0.6)
        t2 = T("December 2026: no new jobs for any customer", 28, RED).next_to(t1, DOWN, buff=0.3)
        self.go(s, 1, FadeIn(t2), Create(Cross(sf, stroke_color=RED, stroke_width=4, scale_factor=0.8)), rt=0.6)
        self.close(s)

        # 7 · Open models and adapters
        s = "open"; self.title(7, "Open models and adapters")
        h = T("Hands-on fine-tuning: mostly open models", 32, GOLD).shift(UP * 2.4)
        bs, ls = bars([100, 6], [RED, GREEN], ["a full fine-tune of 7B: over 100 GB", "LoRA: train only a small adapter"], unit=0.03, w=1.4, buff=3.0, size=24)
        VGroup(bs, ls).shift(LEFT * 2.0 + DOWN * 0.6)
        self.go(s, 0, Write(h), GrowFromEdge(bs[0], DOWN), FadeIn(ls[0]), rt=1.0)
        self.go(s, 1, GrowFromEdge(bs[1], DOWN), FadeIn(ls[1]), rt=0.6)
        ql = T("QLoRA: the frozen model in 4 bits", 26, GREEN).shift(RIGHT * 3.8 + UP * 0.9)
        self.mid(s, 1, 0.5, FadeIn(ql), rt=0.5)
        r = rows([("MLX on your Mac", BLUE), ("the Hugging Face libraries on a rented GPU", BLUE)], 26, 0.2).next_to(ql, DOWN, buff=0.5)
        r.to_edge(RIGHT, buff=0.5)
        self.go(s, 2, FadeIn(r), rt=0.6)
        self.close(s)

        # 8 · A vendor claim
        s = "claim"; self.title(8, "A vendor claim")
        h = T("Oumi, a fine-tuning vendor: a small Qwen model", 30, INK).shift(UP * 2.4)
        p = T("public banking questions, 77 intents", 26, DIM).next_to(h, DOWN, buff=0.2)
        self.go(s, 0, Write(h), rt=0.9)
        self.mid(s, 0, 0.7, FadeIn(p), rt=0.5)
        ax_base = DOWN * 1.6
        vals = [(88.8, "small Qwen", GREEN), (82.5, "GPT-5.4", BLUE), (81.3, "Opus 4.6", BLUE)]
        bs = VGroup(*[Rectangle(width=1.1, height=(v - 70) * 0.13, stroke_width=0, fill_color=c, fill_opacity=0.85) for v, _, c in vals]).arrange(RIGHT, buff=0.8, aligned_edge=DOWN)
        bs.move_to(LEFT * 3.0 + ax_base, aligned_edge=DOWN)
        tops = VGroup(*[T(f"{v}%", 24, c).next_to(b, UP, buff=0.1) for (v, _, c), b in zip(vals, bs)])
        nms = VGroup(*[T(n, 22, c).next_to(b, DOWN, buff=0.15) for (_, n, c), b in zip(vals, bs)])
        ax = T("accuracy (axis from 70%)", 20, DIM).next_to(nms, DOWN, buff=0.15)
        self.go(s, 1, LaggedStart(*[GrowFromEdge(b, DOWN) for b in bs], lag_ratio=0.3), FadeIn(tops), FadeIn(nms), FadeIn(ax), rt=1.2)
        c = T("about $0.01, $1.08 and $2.13 per 1,000 queries", 26, GOLD).shift(RIGHT * 3.0 + UP * 0.2)
        g = T("Pause and guess: what do you check first?", 28, VIOLET).next_to(c, DOWN, buff=0.6)
        self.mid(s, 1, 0.45, FadeIn(c), rt=0.5)
        self.mid(s, 1, 0.75, Write(g), rt=0.7)
        self.close(s)

        # 9 · The fine print
        s = "print"; self.title(9, "The fine print")
        h = T("The fine print", 34, INK).shift(UP * 2.4)
        g = node("a second model graded the answers", GOLD, w=5.6, h=0.8, size=26).shift(UP * 1.1)
        t = node("one prompt: fine-tune on the test set", RED, w=5.6, h=0.8, size=26).next_to(g, DOWN, buff=0.3)
        self.go(s, 0, FadeIn(h), FadeIn(g), rt=0.6)
        self.mid(s, 0, 0.4, FadeIn(t), rt=0.5)
        r = rows([("the cost gap: believable", GREEN), ("the accuracy gap: your own held-out check", GOLD)], 30, 0.25).shift(DOWN * 1.5)
        self.go(s, 1, LaggedStart(*[FadeIn(x) for x in r], lag_ratio=0.5), rt=1.0)
        self.close(s)

        # 10 · The moral
        s = "moral"; self.title(10, "The moral")
        r = rows([("separate adapters, each with its own eval", GREEN), ("train on what stays yours", GREEN), ("check how each claim was scored", GOLD)], 32, 0.35).shift(UP * 0.8)
        self.go(s, 0, LaggedStart(*[FadeIn(x, shift=RIGHT * 0.2) for x in r], lag_ratio=0.6), rt=2.0)
        n = T("Next: LoRA (intuition)", 30, VIOLET).to_edge(DOWN, buff=0.7)
        self.go(s, 1, FadeIn(n), rt=0.5)
        self.close(s)
