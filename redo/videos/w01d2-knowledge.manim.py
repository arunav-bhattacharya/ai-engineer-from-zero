"""3Blue1Brown-style twin of "Where the model's knowledge lives" (w01d2-knowledge), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
render: TIMELINE=.../w01d2-knowledge.timeline.json manim -r 2560,1440 --fps 30 w01d2-knowledge.manim.py Knowledge"""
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


def hbar(label, p, color, unit=9.0, size=28, val=None):
    """One labelled horizontal bar: label | bar of length p * unit | value."""
    lab = T(label, size, INK)
    bar = Rectangle(width=max(0.04, p * unit), height=0.34, stroke_width=0, fill_color=color, fill_opacity=0.85)
    v = T(val if val is not None else f"{round(p * 100, 1)}%", size - 2, color)
    return lab, bar, v


class Knowledge(Scene):
    def until(self, t):
        dt = t - self.renderer.time
        if dt > 1e-3:
            self.wait(dt)

    def line(self, sid, k):
        return SC[sid]["lines"][k]["start"]

    def go(self, sid, k, *anims, rt=0.8):
        t, lim = self.line(sid, k), SC[sid]["end"] - 1.65  # every line fully drawn by the scene end minus 1.6 s
        if anims:
            rt = min(rt, max(0.4, lim - t)); t = min(t, lim - rt)
        self.until(t)
        if anims:
            self.play(*anims, run_time=rt)

    def mid(self, sid, k, frac, *anims, rt=0.5):  # an animation part way through line k
        ln = SC[sid]["lines"][k]
        self.until(ln["start"] + frac * (ln["end"] - ln["start"]))
        self.play(*anims, run_time=rt)

    def close(self, sid):
        self.until(SC[sid]["end"] - 0.55)
        if self.mobjects:
            self.play(*[FadeOut(m) for m in self.mobjects], run_time=0.45)
        self.until(SC[sid]["end"])

    def title(self, n, text):
        self.add(T(f"<b>{n}</b>    {text}", 28, DIM).to_corner(UL, buff=0.45))

    def rows(self, items, size=32, buff=0.28):
        return VGroup(*[T(t, size, c) for t, c in items]).arrange(DOWN, aligned_edge=LEFT, buff=buff)

    def chart(self, data, unit, x0=-2.2, top=1.6, step=0.62, size=28):
        """Bars that start at x0, one row per item: (label, p, color, shown value)."""
        labs, bars, vals = VGroup(), VGroup(), VGroup()
        for i, (label, p, col, val) in enumerate(data):
            lab, bar, v = hbar(label, p, col, unit, size, val)
            y = top - i * step
            lab.move_to([x0 - 0.3, y, 0], aligned_edge=RIGHT)
            bar.move_to([x0, y, 0], aligned_edge=LEFT)
            v.next_to(bar, RIGHT, buff=0.2)
            labs.add(lab); bars.add(bar); vals.add(v)
        return labs, bars, vals


    def arrow(self, a, b, color=INK):
        return Arrow(a.get_right(), b.get_left(), buff=0.12, color=color, stroke_width=3)

    def construct(self):
        # 1 · A fee from nowhere
        s = "ask"; self.title(1, "A fee from nowhere")
        who = T("A customer asks the assistant:", 32, DIM).to_edge(UP, buff=1.3)
        q = T("“What is the late fee?”", 44, GOLD).next_to(who, DOWN, buff=0.35)
        self.go(s, 0, FadeIn(who), Write(q))
        a = T("assistant:  “The late fee is $25.”", 40, BLUE).next_to(q, DOWN, buff=0.8)
        never = T("PayRiver never published that number.", 34, RED).next_to(a, DOWN, buff=0.45)
        self.go(s, 1, FadeIn(a, shift=RIGHT * 0.2))
        self.wait(1.6); self.play(FadeIn(never), run_time=0.6)
        where = T("So where did the number come from?", 38, VIOLET).to_edge(DOWN, buff=0.9)
        self.go(s, 2, Write(where))
        self.close(s)

        # 2 · In the weights
        s = "weights"; self.title(2, "In the weights")
        m = node("the model: its weights", VIOLET, w=4.0, h=1.0, size=32).shift(UP * 0.6)
        bil = T("billions of numbers, set during training", 30, VIOLET).next_to(m, DOWN, buff=1.4)
        self.go(s, 0, FadeIn(m), FadeIn(bil))
        web = node("the web", DIM, w=2.2).shift(LEFT * 5 + UP * 0.6)
        cut = Arrow(web.get_right(), m.get_left(), buff=0.12, color=DIM, stroke_width=3)
        x = Cross(scale_factor=0.25, stroke_color=RED).move_to(cut.get_center())
        nolook = T("no lookup at answer time", 28, RED).next_to(cut, DOWN, buff=0.5)
        pr = node("the prompt", GREEN, w=2.4).shift(RIGHT * 5 + UP * 0.6)
        pa = Arrow(pr.get_left(), m.get_right(), buff=0.12, color=GREEN, stroke_width=3)
        exc = T("the one exception", 28, GREEN).next_to(pa, DOWN, buff=0.5)
        self.go(s, 1, FadeIn(web), GrowArrow(cut), Create(x), FadeIn(nolook))
        self.wait(1.8); self.play(FadeIn(pr), GrowArrow(pa), FadeIn(exc), run_time=0.8)
        how = T("How do facts get into those numbers?", 38, GOLD).to_edge(DOWN, buff=0.9)
        self.go(s, 2, Write(how))
        self.close(s)

        # 3 · Pre-training
        s = "train"; self.title(3, "Pre-training")
        g1 = node("guess the next token", BLUE, w=3.6, size=28)
        g2 = node("check the real one", BLUE, w=3.4, size=28)
        g3 = node("move the weights a tiny bit", VIOLET, w=4.2, size=28)
        loop = VGroup(g1, g2, g3).arrange(RIGHT, buff=0.7).to_edge(UP, buff=1.4)
        a1, a2 = self.arrow(g1, g2), self.arrow(g2, g3)
        self.go(s, 0, FadeIn(g1)); self.play(GrowArrow(a1), FadeIn(g2), run_time=0.7); self.play(GrowArrow(a2), FadeIn(g3), run_time=0.7)
        tr = T("trillions of tokens", 32, GOLD).next_to(loop, DOWN, buff=0.45)
        self.go(s, 1, FadeIn(tr))
        fr = T("“The capital of France is”  →  Paris", 36, GREEN).next_to(tr, DOWN, buff=0.7)
        side = T("facts get in as a side effect of good guesses", 30, VIOLET).next_to(fr, DOWN, buff=0.3)
        self.go(s, 2, Write(fr))
        self.wait(2.6); self.play(FadeIn(side), run_time=0.6)
        kq = T("Andrej Karpathy: “a lossy zip file of the internet”", 34, GOLD).to_edge(DOWN, buff=1.1)
        lossy = T("lossy: the details are lost", 30, RED).next_to(kq, DOWN, buff=0.25)
        self.go(s, 3, FadeIn(kq))
        self.wait(2.6); self.play(FadeIn(lossy), run_time=0.6)
        self.close(s)

        # 4 · A closed-book exam
        s = "exam"; self.title(4, "A closed-book exam")
        h = T("A closed-book exam: the student writes from memory.", 36, INK).to_edge(UP, buff=1.3)
        self.go(s, 0, Write(h))
        gist = T("the gist stays", 34, GREEN).shift(LEFT * 3 + UP * 0.9)
        blur = T("the exact details blur", 34, RED).shift(RIGHT * 3 + UP * 0.9)
        sound = T("the answers sound right; the small facts can be wrong", 30, DIM).next_to(VGroup(gist, blur), DOWN, buff=0.4)
        self.go(s, 1, FadeIn(gist), FadeIn(blur))
        self.play(FadeIn(sound), run_time=0.6)
        mp = self.rows([("memory = the weights", VIOLET), ("exam question = the prompt", VIOLET), ("the answer = the reply", VIOLET)], 32, 0.28).next_to(sound, DOWN, buff=0.6)
        self.go(s, 2, FadeIn(mp[0]))
        self.wait(1.4); self.play(FadeIn(mp[1]), run_time=0.5)
        self.wait(1.6); self.play(FadeIn(mp[2]), run_time=0.5)
        rb = T("The model rebuilds likely text from that blur, one token at a time.", 32, GOLD).to_edge(DOWN, buff=0.6)
        self.go(s, 3, FadeIn(rb))
        self.close(s)

        # 5 · Two more limits
        s = "frozen"; self.title(5, "Two more limits")
        line = Line(LEFT * 5.5, RIGHT * 5.5, color=DIM, stroke_width=3).shift(UP * 1.6)
        known = Line(LEFT * 5.5, RIGHT * 1.0, color=BLUE, stroke_width=10).shift(UP * 1.6)
        cut = DashedLine(UP * 2.2, UP * 1.0, color=GOLD).shift(RIGHT * 1.0)
        kl = T("training data", 28, BLUE).next_to(known, UP, buff=0.2)
        cl_ = T("knowledge cutoff", 28, GOLD).next_to(cut, UP, buff=0.1)
        later = T("later: unknown", 28, DIM).next_to(line.get_right(), UP, buff=0.2).shift(LEFT * 1.2)
        self.go(s, 0, Create(line), Create(known), FadeIn(kl))
        self.play(Create(cut), FadeIn(cl_), FadeIn(later), run_time=0.7)
        fz = self.rows([("The weights do not change while you chat.", VIOLET), ("A conversation teaches the model nothing.", VIOLET)], 30, 0.2).shift(UP * 0.35)
        self.go(s, 1, FadeIn(fz))
        def part(t, c, w):
            return node(t, c, w=w, h=0.7, size=26)
        win = VGroup(part("turn 1", BLUE, 2.0), part("turn 2", BLUE, 2.0), part("question", GREEN, 2.2)).arrange(RIGHT, buff=0.1).shift(DOWN * 1.4 + LEFT * 1.2)
        every = T("the whole conversation, again, on every call", 28, INK).next_to(win, UP, buff=0.3)
        self.go(s, 2, FadeIn(every), LaggedStart(*[FadeIn(p, shift=RIGHT * 0.2) for p in win], lag_ratio=0.4), rt=1.4)
        rep = part("reply", GOLD, 1.8).next_to(win, RIGHT, buff=0.1)
        box = SurroundingRectangle(VGroup(win, rep), color=GREEN, buff=0.15)
        cw = T("context window: the text sent in one call, plus the reply so far", 28, GREEN).next_to(box, DOWN, buff=0.3)
        self.go(s, 3, FadeIn(rep), Create(box), FadeIn(cw))
        self.close(s)

        # 6 · Make a guess
        s = "guess"; self.title(6, "Make a guess")
        h = T("The fee: not in the weights, and not in the prompt.", 36, INK).to_edge(UP, buff=1.3)
        self.go(s, 0, Write(h))
        g = T("So what does the model do? Pause, and make a guess.", 34, VIOLET).next_to(h, DOWN, buff=0.4)
        self.go(s, 1, FadeIn(g))
        a = T("“The late fee is $25.”", 44, RED).next_to(g, DOWN, buff=0.7)
        lp = T("The loop still picks likely tokens, one after another.", 30, DIM).next_to(a, DOWN, buff=0.35)
        self.go(s, 2, FadeIn(a, scale=0.8), FadeIn(lp))
        nb = T("A student can leave a blank. The model has no “I am not sure” check.", 30, GOLD).next_to(lp, DOWN, buff=0.35)
        self.go(s, 3, FadeIn(nb))
        hn = T("Hallucination", 56, RED).to_edge(DOWN, buff=1.2)
        hd = T("a confident answer that is false, with no real fact behind it", 30, INK).next_to(hn, DOWN, buff=0.2)
        self.go(s, 4, Write(hn), FadeIn(hd))
        self.close(s)

        # 7 · An open-book exam
        s = "book"; self.title(7, "An open-book exam")
        h = T("An open-book exam: put the page on the desk.", 36, INK).to_edge(UP, buff=1.3)
        self.go(s, 0, Write(h))
        pol = node("Policy: PayRiver charges a $7 late fee after a 3-day grace period.", GREEN, w=11.0, h=0.9, size=28).next_to(h, DOWN, buff=0.6)
        qq = T("+  “What is the late fee?”", 30, GOLD).next_to(pol, DOWN, buff=0.3)
        self.go(s, 1, FadeIn(pol), FadeIn(qq))
        ans = T("“The late fee is $7, after a 3-day grace period.”", 36, GREEN).next_to(qq, DOWN, buff=0.6)
        self.go(s, 2, FadeIn(ans, shift=RIGHT * 0.2))
        sh = T("context window: sharp      ·      weights: blurry", 32, VIOLET).next_to(ans, DOWN, buff=0.6)
        self.go(s, 3, FadeIn(sh))
        rag = T("“RAG in one picture” puts your own documents into the prompt.", 30, DIM).to_edge(DOWN, buff=0.6)
        self.go(s, 4, FadeIn(rag))
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        h = T("Where did the late fee come from?", 40, INK).to_edge(UP, buff=1.3)
        a = T("A blurry memory, and a loop that always writes something.", 34, GOLD).next_to(h, DOWN, buff=0.4)
        self.go(s, 0, Write(h)); self.play(FadeIn(a), run_time=0.6)
        r = self.rows([("The knowledge in the weights is frozen, and blurry.", VIOLET), ("The prompt is the one sharp source.", GREEN)], 34, 0.3).next_to(a, DOWN, buff=0.7)
        self.go(s, 1, FadeIn(r))
        rule = T("If a fact is not in the prompt, the model guesses. Put the fact in the prompt.", 32, RED).next_to(r, DOWN, buff=0.7)
        self.go(s, 2, Write(rule))
        nx = T("Next: “Calling a model from code”, and the context window directly.", 28, DIM).to_edge(DOWN, buff=0.6)
        self.go(s, 3, FadeIn(nx))
        self.close(s)
