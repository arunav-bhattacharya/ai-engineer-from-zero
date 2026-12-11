"""3Blue1Brown-style twin of "Fine-tuning: the last thing to try" (w00-ragtune), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
Numbers: 8.5% of AI engineer job postings named fine-tuning; the late fee in the stiff reply is 25 dollars.
render: TIMELINE=.../w00-ragtune.timeline.json manim -r 2560,1440 --fps 30 w00-ragtune.manim.py FineTuneLast"""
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
           ("≈", r"$\approx$"), ("…", r"\dots{}"), ("    ", r"\quad ")]


def tex(s):
    s = "".join(TEX_ESC.get(c, c) for c in s)
    for a, b in TEX_SUB:
        s = s.replace(a, b)
    return s


def T(s, size=36, color=INK):
    return Tex(tex(s), font_size=size, color=color)


def node(label, color, w=2.3, h=0.9, size=28):
    box = RoundedRectangle(corner_radius=0.18, width=w, height=h, stroke_color=color, stroke_width=3, fill_color=color, fill_opacity=0.12)
    return VGroup(box, T(label, size)).arrange(ORIGIN)


def tag(label, color, size=18):
    t = T(label, size, color)
    box = RoundedRectangle(corner_radius=0.1, width=t.width + 0.24, height=t.height + 0.16, stroke_color=color, stroke_width=2, fill_color=BG, fill_opacity=1)
    return VGroup(box, t.move_to(box))


def arrow(a, b, color=DIM, buff=0.08):
    return Arrow(a, b, buff=buff, stroke_width=3, color=color, max_tip_length_to_length_ratio=0.15)


def chain(labels, colors, w=2.6, buff=0.8, h=0.9, size=28):
    boxes = VGroup(*[node(t, c, w=w, h=h, size=size) for t, c in zip(labels, colors)]).arrange(RIGHT, buff=buff)
    arrows = VGroup(*[Arrow(boxes[i].get_right(), boxes[i + 1].get_left(), buff=0.06, stroke_width=3, color=DIM,
                            max_tip_length_to_length_ratio=0.3) for i in range(len(boxes) - 1)])
    return boxes, arrows


def rows(items, size=30, buff=0.4):
    """Numbered rows: [(n, text, color)], left aligned."""
    return VGroup(*[VGroup(T(f"<b>{n}</b>", size + 4, GOLD), T(t, size, c)).arrange(RIGHT, buff=0.4) for n, t, c in items]).arrange(DOWN, buff=buff, aligned_edge=LEFT)


class FineTuneLast(Scene):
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

    def construct(self):
        # 1 · The question
        s = "ask"; self.title(1, "The question")
        bot = node("Your bot, with RAG", GREEN, w=3.6).shift(UP * 1.8 + LEFT * 3.6)
        ok = T("the facts: right", 28, GREEN).next_to(bot, DOWN, buff=0.25)
        self.go(s, 0, FadeIn(bot), FadeIn(ok), rt=0.6)
        r1 = node("LATE FEE = $25 (see doc)", INK, w=5.6, h=0.7, size=26).shift(RIGHT * 2.8 + UP * 1.4)
        r2 = node("Per section 4.2, the applicable fee amount is 25 dollars.", INK, w=8.4, h=0.7, size=24).shift(RIGHT * 1.6 + UP * 0.3)
        st = T("the tone: stiff · the format: changes", 28, RED).next_to(r2, DOWN, buff=0.3)
        self.go(s, 1, FadeIn(r1, shift=LEFT * 0.2), rt=0.5)
        self.mid(s, 1, 0.4, FadeIn(r2, shift=LEFT * 0.2), rt=0.5)
        self.mid(s, 1, 0.7, FadeIn(st), rt=0.4)
        tm = node("A teammate: “Time to fine-tune.”", GOLD, w=6.4, h=0.8).shift(DOWN * 1.6)
        q = T("Is fine-tuning the first thing to try?", 36, VIOLET).to_edge(DOWN, buff=0.4)
        self.go(s, 2, FadeIn(tm), rt=0.5)
        self.mid(s, 2, 0.35, Write(q), rt=0.8)
        self.close(s)

        # 2 · Name it
        s = "name"; self.title(2, "Name it")
        app = node("Your app", GOLD, w=2.4).shift(LEFT * 0.6 + UP * 0.9)
        llm = node("The model", VIOLET, w=2.4).shift(RIGHT * 4.2 + UP * 0.9)
        al = arrow(app.get_right(), llm.get_left())
        side = VGroup(node("RAG", BLUE, w=1.6, h=0.6, size=24), node("Tools", BLUE, w=1.6, h=0.6, size=24), node("Evals", BLUE, w=1.6, h=0.6, size=24)).arrange(DOWN, buff=0.25).next_to(app, LEFT, buff=0.9)
        sl = VGroup(*[Line(b.get_right(), app.get_left(), stroke_width=2, color=DIM) for b in side])
        oth = T("the other boxes change the request or the reply", 26, DIM).next_to(VGroup(side, llm), UP, buff=0.4)
        self.go(s, 0, FadeIn(app), FadeIn(llm), GrowArrow(al), FadeIn(side), Create(sl), FadeIn(oth), rt=1.0)
        ex, tr = node("Your examples", GREEN, w=2.8, h=0.7, size=24), node("More training", GREEN, w=2.8, h=0.7, size=24)
        VGroup(ex, tr).arrange(RIGHT, buff=0.8).shift(DOWN * 1.2 + RIGHT * 0.9)
        e1, e2 = arrow(ex.get_right(), tr.get_left(), color=GREEN), arrow(tr.get_right(), llm.get_bottom(), color=GREEN)
        ft = T("fine-tuning: more training on your examples · its weights change", 26, GREEN).next_to(VGroup(ex, tr), DOWN, buff=0.3)
        self.go(s, 1, FadeIn(ex), FadeIn(tr), GrowArrow(e1), GrowArrow(e2), rt=0.9)
        self.play(FadeIn(ft), run_time=0.4)
        ob = T("It sounds obvious. Teams usually try it last.", 30, GOLD).to_edge(DOWN, buff=0.4)
        self.go(s, 2, FadeIn(ob), rt=0.6)
        pc = MathTex(r"8.5\%", font_size=56, color=RED).shift(LEFT * 5.2 + DOWN * 1.4)
        pl = T("of AI engineer job postings named it", 22, RED).next_to(pc, DOWN, buff=0.12)
        self.go(s, 3, FadeIn(pc), FadeIn(pl), rt=0.6)
        self.close(s)

        # 3 · A binder or a course
        s = "hire"; self.title(3, "A binder or a course")
        hire = node("A new hire, no memory", GOLD, w=3.8).shift(UP * 1.6)
        self.go(s, 0, FadeIn(hire), rt=0.5)
        bd = node("The right binder, open", BLUE, w=3.8).shift(LEFT * 3.6 + DOWN * 0.3)
        cr = node("A training course", GREEN, w=3.8).shift(RIGHT * 3.6 + DOWN * 0.3)
        a1, a2 = arrow(bd.get_top(), hire.get_left(), color=BLUE), arrow(cr.get_top(), hire.get_right(), color=GREEN)
        l1, l2 = T("RAG", 26, BLUE).next_to(bd, UP, buff=0.15).shift(LEFT * 1.0), T("Fine-tuning", 26, GREEN).next_to(cr, UP, buff=0.15).shift(RIGHT * 1.0)
        self.go(s, 1, FadeIn(bd), GrowArrow(a1), FadeIn(l1), rt=0.6)
        self.mid(s, 1, 0.5, FadeIn(cr), GrowArrow(a2), FadeIn(l2), rt=0.6)
        m1, m2 = T("the binder = the text it reads", 26, VIOLET).next_to(bd, DOWN, buff=0.3), T("the course = new weights", 26, VIOLET).next_to(cr, DOWN, buff=0.3)
        self.go(s, 2, FadeIn(m1), rt=0.5)
        self.mid(s, 2, 0.6, FadeIn(m2), rt=0.5)
        c1, c2 = T("a new binder: minutes", 26, GREEN).next_to(m1, DOWN, buff=0.35), T("a course: time, money, good examples", 26, RED).next_to(m2, DOWN, buff=0.35)
        self.go(s, 3, FadeIn(c1), rt=0.5)
        self.mid(s, 3, 0.4, FadeIn(c2), rt=0.5)
        self.close(s)

        # 4 · The policy changes again
        s = "change"; self.title(4, "The policy changes again")
        q = T("Can a course teach a fact? The policy changes again.", 32, INK).shift(UP * 2.4)
        self.go(s, 0, Write(q), rt=1.0)
        L = VGroup(node("RAG: the context window", BLUE, w=4.6, h=0.8, size=26), T("update the doc, index it again", 26, INK), T("the new rule, no retraining", 28, GREEN)).arrange(DOWN, buff=0.3).shift(LEFT * 3.4 + UP * 0.4)
        R = VGroup(node("Fine-tuning: the weights", GREEN, w=4.6, h=0.8, size=26), T("the old rule sits in the weights", 26, RED), T("a tuned model still has a cutoff", 26, RED)).arrange(DOWN, buff=0.3).shift(RIGHT * 3.4 + UP * 0.4)
        self.go(s, 1, FadeIn(L[0]), FadeIn(L[1]), rt=0.6)
        self.mid(s, 1, 0.55, FadeIn(L[2]), rt=0.5)
        self.go(s, 2, FadeIn(R[0]), FadeIn(R[1]), rt=0.6)
        self.mid(s, 2, 0.5, FadeIn(R[2]), rt=0.5)
        w1 = T("tuning does not fully stop prompt injection", 26, RED)
        w2 = T("a better model ships: your tuned one can fall behind", 26, RED)
        VGroup(w1, w2).arrange(DOWN, buff=0.2).to_edge(DOWN, buff=0.5)
        self.go(s, 3, FadeIn(w1), rt=0.5)
        self.mid(s, 3, 0.5, FadeIn(w2), rt=0.5)
        self.close(s)

        # 5 · When fine-tuning pays off
        s = "pays"; self.title(5, "When fine-tuning pays off")
        q = VGroup(T("when does fine-tuning pay off?", 34, GOLD), T("not for facts", 34, RED)).arrange(RIGHT, buff=0.5).shift(UP * 2.3)
        self.go(s, 0, Write(q[0]), rt=0.7)
        self.mid(s, 0, 0.7, FadeIn(q[1]), rt=0.4)
        r = rows([("1", "Tone, format: prompts + examples. Fast to change, easy to test.", INK),
                  ("2", "A style that will not hold: fine-tune.", GOLD),
                  ("3", "A small tuned model can replace a big one for one narrow task.", GREEN)], size=28, buff=0.6).shift(DOWN * 0.3)
        for k in range(3):
            self.go(s, k + 1, FadeIn(r[k], shift=RIGHT * 0.2), rt=0.6)
        self.close(s)

        # 6 · Fine-tuning has a price
        s = "cost"; self.title(6, "Fine-tuning has a price")
        ex = node("Good examples", GREEN, w=3.0).shift(UP * 1.6)
        cp = node("Compute: train", GOLD, w=3.0).shift(RIGHT * 3.4)
        tm = node("The tuned model", VIOLET, w=3.0).shift(DOWN * 1.6)
        ev = node("Evals: compare", BLUE, w=3.0).shift(LEFT * 3.6)
        ea = T("each one: an input + the ideal output", 22, GREEN).next_to(ex, UP, buff=0.15)
        self.go(s, 0, FadeIn(ex), FadeIn(ea), rt=0.6)
        loop = VGroup(arrow(ex.get_right(), cp.get_top()), arrow(cp.get_bottom(), tm.get_right()), arrow(tm.get_left(), ev.get_bottom()), arrow(ev.get_top(), ex.get_left()))
        self.go(s, 1, FadeIn(cp), GrowArrow(loop[0]), rt=0.5)
        self.play(FadeIn(tm), GrowArrow(loop[1]), run_time=0.5)
        self.play(FadeIn(ev), GrowArrow(loop[2]), GrowArrow(loop[3]), run_time=0.6)
        lp = VGroup(T("train, compare, repeat", 28, GOLD), T("with the original model", 22, BLUE)).arrange(DOWN, buff=0.15)
        self.play(FadeIn(lp), run_time=0.4)
        ne = T("No eval set: no way to tell whether tuning helped.", 28, RED).to_edge(DOWN, buff=0.25)
        self.go(s, 2, FadeIn(ne), rt=0.5)
        self.close(s)

        # 7 · A cheaper way: LoRA
        s = "lora"; self.title(7, "A cheaper way: LoRA")
        grid = VGroup(*[Square(0.32, stroke_width=1, stroke_color=VIOLET, fill_color=VIOLET, fill_opacity=0.35) for _ in range(48)]).arrange_in_grid(6, 8, buff=0.06).shift(LEFT * 3.4 + UP * 0.6)
        gl = T("billions of weights, all trained", 26, VIOLET).next_to(grid, DOWN, buff=0.3)
        gpus = VGroup(*[node("GPU", RED, w=1.0, h=0.55, size=22) for _ in range(4)]).arrange(RIGHT, buff=0.2).next_to(gl, DOWN, buff=0.3)
        gg = T("large, costly GPUs", 24, RED).next_to(gpus, DOWN, buff=0.15)
        self.go(s, 0, FadeIn(grid), FadeIn(gl), rt=0.7)
        self.mid(s, 0, 0.5, FadeIn(gpus), FadeIn(gg), rt=0.6)
        nm = T("LoRA: low-rank adaptation", 34, GOLD).shift(RIGHT * 3.4 + UP * 2.2)
        self.go(s, 1, Write(nm), grid.animate.set_fill(DIM, opacity=0.3).set_stroke(DIM), rt=0.9)
        fz = T("Original weights: frozen", 24, DIM).next_to(grid, UP, buff=0.2)
        ad = VGroup(Rectangle(width=0.3, height=1.9, stroke_color=GREEN, fill_color=GREEN, fill_opacity=0.6),
                    Rectangle(width=1.9, height=0.3, stroke_color=GREEN, fill_color=GREEN, fill_opacity=0.6)).arrange(RIGHT, buff=0.3, aligned_edge=UP).shift(RIGHT * 3.4 + UP * 0.4)
        al = T("LoRA adapter: trained", 26, GREEN).next_to(ad, DOWN, buff=0.3)
        self.mid(s, 1, 0.55, FadeIn(fz), FadeIn(ad), FadeIn(al), rt=0.7)
        one = VGroup(node("GPU", GREEN, w=1.0, h=0.55, size=22), T("a small open model, tuned on a single GPU", 26, GREEN)).arrange(RIGHT, buff=0.3).next_to(al, DOWN, buff=0.5)
        self.go(s, 2, FadeIn(one), rt=0.6)
        self.close(s)

        # 8 · Which comes first
        s = "order"; self.title(8, "Which comes first")
        h = T("so use this order, from the bottom", 32, GOLD).shift(UP * 2.4)
        self.go(s, 0, FadeIn(h), rt=0.5)
        st = VGroup(node("4 · Fine-tune: behavior nothing else fixes", GREEN, w=7.6, h=0.7, size=26),
                    node("3 · Tools: for actions", BLUE, w=7.6, h=0.7, size=26),
                    node("2 · RAG: for facts", BLUE, w=7.6, h=0.7, size=26),
                    node("1 · Start with a prompt", BLUE, w=7.6, h=0.7, size=26)).arrange(DOWN, buff=0.18).shift(LEFT * 1.4 + DOWN * 0.3)
        self.go(s, 1, FadeIn(st[3], shift=UP * 0.2), rt=0.4)
        self.mid(s, 1, 0.4, FadeIn(st[2], shift=UP * 0.2), rt=0.4)
        self.mid(s, 1, 0.75, FadeIn(st[1], shift=UP * 0.2), rt=0.4)
        self.go(s, 2, FadeIn(st[0], shift=UP * 0.2), rt=0.5)
        ev = VGroup(node("Evals", GOLD, w=1.6, h=2.9, size=28)).next_to(st, RIGHT, buff=0.5)
        el = T("run evals at every step", 24, GOLD).next_to(ev, DOWN, buff=0.15)
        self.go(s, 3, FadeIn(ev), FadeIn(el), rt=0.5)
        self.close(s)

        # 9 · The moral
        s = "moral"; self.title(9, "The moral")
        p = node("tone rules + 2 example replies", BLUE, w=5.6).shift(UP * 1.9 + LEFT * 2.8)
        pl = T("back to the stiff replies: fix the prompt first", 26, BLUE).next_to(p, RIGHT, buff=0.3)
        self.go(s, 0, FadeIn(p), FadeIn(pl), rt=0.6)
        st = T("still stiff? fine-tune, then run evals", 28, GOLD).next_to(p, DOWN, buff=0.35).align_to(p, LEFT)
        self.go(s, 1, FadeIn(st), rt=0.5)
        cmp = VGroup(T("RAG: changes what the model reads", 30, BLUE), T("fine-tuning: changes the model itself", 30, GREEN)).arrange(DOWN, buff=0.2, aligned_edge=LEFT).shift(DOWN * 0.4)
        self.go(s, 2, FadeIn(cmp[0]), rt=0.5)
        self.mid(s, 2, 0.5, FadeIn(cmp[1]), rt=0.5)
        m = T("Facts go in the context. Behavior goes in the weights.", 36, VIOLET).shift(DOWN * 1.8)
        self.go(s, 3, Write(m), rt=1.0)
        nx = T("Next: What an AI engineer does", 28, GOLD).to_edge(DOWN, buff=0.35)
        self.go(s, 4, FadeIn(nx), rt=0.5)
        self.close(s)
