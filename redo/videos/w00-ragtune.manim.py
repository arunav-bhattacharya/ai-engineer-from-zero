"""3Blue1Brown-style twin of "RAG or fine-tuning: which comes first" (w00-ragtune), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
render: TIMELINE=.../w00-ragtune.timeline.json manim -r 2560,1440 --fps 30 w00-ragtune.manim.py RagOrTune"""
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
           ("“", "``"), ("”", "''"), ("’", "'"), ("→", r"$\rightarrow$"), ("·", r"$\cdot$"), ("≈", r"$\approx$"),
           ("✓", r"$\checkmark$"), ("✗", r"$\times$"), ("    ", r"\quad ")]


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


def varrow(a, b, color=INK, buff=0.12):  # top to bottom, or bottom to top
    return Arrow(a.get_bottom() if a.get_y() > b.get_y() else a.get_top(), b.get_top() if a.get_y() > b.get_y() else b.get_bottom(),
                 buff=buff, stroke_width=4, color=color, max_tip_length_to_length_ratio=0.15)


def weights(color=VIOLET, n=5, w=2.6, h=1.6):  # a small grid of numbers: the model's weights
    g = VGroup(*[Square(0.34, stroke_color=color, stroke_width=2, fill_color=color, fill_opacity=0.15 + 0.5 * ((i * 7) % 5) / 5) for i in range(n * 3)])
    return g.arrange_in_grid(rows=3, cols=n, buff=0.08)


class RagOrTune(Scene):
    def until(self, t):
        dt = t - self.renderer.time
        if dt > 1e-3:
            self.wait(dt)

    def line(self, sid, k):
        return SC[sid]["lines"][k]["start"]

    def at(self, sid, k, f):  # a moment inside line k: f of the way to the next line (or the scene end)
        L = SC[sid]["lines"]; a = L[k]["start"]; b = L[k + 1]["start"] if k + 1 < len(L) else SC[sid]["end"]
        return a + (b - a) * f

    def go(self, sid, k, *anims, rt=0.8, t=None):
        self.until(self.line(sid, k) if t is None else t)
        if anims:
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
        old = node("fee policy v1", DIM, w=3.0).shift(LEFT * 3.6 + UP * 1.2)
        new = node("fee policy v2", GOLD, w=3.0).shift(RIGHT * 3.6 + UP * 1.2)
        ar = arrow(old, new, GOLD)
        self.go(s, 0, FadeIn(old), rt=0.5)
        self.play(GrowArrow(ar), FadeIn(new), run_time=0.8)
        bot = T("Bot: ``The fee is the old rule.''    ✗", 34, RED).shift(DOWN * 0.1)
        conf = T("with full confidence", 26, DIM).next_to(bot, DOWN, buff=0.25)
        self.until(self.at(s, 0, 0.5))
        self.play(FadeIn(bot, shift=UP * 0.1), FadeIn(conf), run_time=0.7)
        mate = T("Teammate: ``Fine-tune the model on our docs.''", 32, VIOLET).next_to(conf, DOWN, buff=0.6)
        self.go(s, 1, FadeIn(mate, shift=UP * 0.1))
        q = T("Is fine-tuning the right fix?", 40).to_edge(DOWN, buff=0.7)
        self.go(s, 2, Write(q), rt=1.0)
        self.close(s)

        # 2 · What the model knows
        s = "why"; self.title(2, "What the model knows")
        web = node("public text", BLUE, w=2.6).shift(LEFT * 4.2 + UP * 0.8)
        mdl = node("the model", VIOLET, w=2.4).shift(UP * 0.8)
        a1 = arrow(web, mdl, BLUE)
        cut = T("training stops at a knowledge cutoff", 26, DIM).next_to(VGroup(web, mdl), DOWN, buff=0.3)
        self.go(s, 0, FadeIn(web), GrowArrow(a1), FadeIn(mdl), FadeIn(cut), rt=1.0)
        fee = node("your fee policy", GOLD, w=3.0).shift(RIGHT * 4.0 + UP * 0.8)
        gap = DashedLine(fee.get_left(), mdl.get_right(), color=RED, dash_length=0.12).shift(LEFT * 0.05)
        x = T("✗", 40, RED).move_to(gap)
        self.go(s, 1, FadeIn(fee), Create(gap), FadeIn(x))
        rule = T("it knows: its training data + the text in the request", 32, GREEN).shift(DOWN * 1.4)
        self.go(s, 2, Write(rule), rt=1.1)
        two = VGroup(node("tool 1", VIOLET, w=1.8), node("tool 2", BLUE, w=1.8)).arrange(RIGHT, buff=0.8).next_to(rule, DOWN, buff=0.6)
        self.go(s, 3, LaggedStart(*[FadeIn(t, shift=UP * 0.1) for t in two], lag_ratio=0.4), rt=0.9)
        self.close(s)

        # 3 · Two tools
        s = "two"; self.title(3, "Two tools")
        hdl = T("Fine-tuning", 36, VIOLET).shift(LEFT * 3.5 + UP * 2.1)
        ex = node("your examples", GOLD, w=2.6).shift(LEFT * 5.0 + UP * 0.6)
        wl = weights().shift(LEFT * 1.9 + UP * 0.6)
        a1 = arrow(ex, wl, GOLD)
        ch = T("the weights change", 26, VIOLET).next_to(wl, DOWN, buff=0.25)
        self.go(s, 0, FadeIn(hdl), FadeIn(ex), FadeIn(wl), rt=0.6)
        self.play(GrowArrow(a1), wl.animate.set_color(VIOLET), *[sq.animate.set_fill(VIOLET, 0.15 + 0.6 * ((i * 3) % 4) / 4) for i, sq in enumerate(wl)], FadeIn(ch), run_time=1.0)
        hdr = T("Rag: look it up first, then answer", 34, BLUE).shift(RIGHT * 3.3 + UP * 2.1)
        self.go(s, 1, FadeIn(hdr))
        docs = node("your docs", GOLD, w=2.0).shift(RIGHT * 1.4 + DOWN * 0.1)
        pr = node("the prompt", BLUE, w=2.2).shift(RIGHT * 4.2 + DOWN * 0.1)
        mr = node("the model", VIOLET, w=2.2).shift(RIGHT * 4.2 + DOWN * 1.9)
        a2, a3 = arrow(docs, pr, GOLD), varrow(pr, mr, BLUE)
        st = T("search, paste the best passages", 24, DIM).next_to(VGroup(docs, pr), UP, buff=0.25)
        self.go(s, 2, FadeIn(docs), GrowArrow(a2), FadeIn(st), FadeIn(pr), rt=0.9)
        self.play(GrowArrow(a3), FadeIn(mr), run_time=0.6)
        sm = VGroup(T("changes the model", 30, VIOLET).next_to(ch, DOWN, buff=0.5),
                    T("changes only what the model reads", 30, BLUE).next_to(mr, DOWN, buff=0.4))
        sm[1].shift(LEFT * 1.2)
        self.go(s, 3, FadeIn(sm[0], shift=UP * 0.1), rt=0.6)
        self.until(self.at(s, 3, 0.5))
        self.play(FadeIn(sm[1], shift=UP * 0.1), run_time=0.6)
        self.close(s)

        # 4 · A new hire with no memory
        s = "hire"; self.title(4, "A new hire with no memory")
        hire = node("brilliant new hire", GREEN, w=3.4).shift(UP * 1.6)
        nm = T("no memory of your company", 26, DIM).next_to(hire, DOWN, buff=0.2)
        self.go(s, 0, FadeIn(hire), FadeIn(nm))
        bind = node("the binder, open at the right page", BLUE, w=5.0, size=28).shift(LEFT * 3.4 + DOWN * 0.6)
        crs = node("a training course", VIOLET, w=3.4, size=28).shift(RIGHT * 3.6 + DOWN * 0.6)
        lb, lc = T("Rag", 30, BLUE).next_to(bind, UP, buff=0.2), T("Fine-tuning", 30, VIOLET).next_to(crs, UP, buff=0.2)
        self.go(s, 1, FadeIn(bind), FadeIn(lb))
        self.go(s, 2, FadeIn(crs), FadeIn(lc))
        mb = T("binder = text in the context window", 28, BLUE).next_to(bind, DOWN, buff=0.4)
        mc = T("course = changed weights", 28, VIOLET).next_to(crs, DOWN, buff=0.4)
        self.go(s, 3, FadeIn(mb, shift=UP * 0.1))
        self.until(self.at(s, 3, 0.5))
        self.play(FadeIn(mc, shift=UP * 0.1), run_time=0.6)
        self.close(s)

        # 5 · The policy changes again
        s = "change"; self.title(5, "The policy changes again")
        q = T("Policy v3. Which tool keeps up?", 38, GOLD).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(q))
        lr = T("Rag", 32, BLUE).shift(LEFT * 3.6 + UP * 1.0)
        r1 = VGroup(node("update the doc", BLUE, w=2.8, size=26), node("index it again", BLUE, w=2.8, size=26),
                    node("new rule ✓", GREEN, w=2.8, size=26)).arrange(DOWN, buff=0.35).next_to(lr, DOWN, buff=0.3)
        nr = T("no retraining", 26, GREEN).next_to(r1[2], RIGHT, buff=0.3)
        self.go(s, 1, FadeIn(lr), LaggedStart(*[FadeIn(b, shift=DOWN * 0.1) for b in r1], lag_ratio=0.5), rt=1.4)
        self.play(FadeIn(nr), run_time=0.4)
        lf = T("Fine-tuning", 32, VIOLET).shift(RIGHT * 3.4 + UP * 1.0)
        wf = weights(n=4).next_to(lf, DOWN, buff=0.35)
        oldr = T("old rule, in the weights", 26, RED).next_to(wf, DOWN, buff=0.25)
        stale = T("a cutoff again: it goes stale", 26, RED).next_to(oldr, DOWN, buff=0.2)
        self.go(s, 2, FadeIn(lf), FadeIn(wf), FadeIn(oldr), rt=0.8)
        self.until(self.at(s, 2, 0.55))
        self.play(FadeIn(stale), run_time=0.5)
        kq = T("knowledge in the weights: fuzzy.    text in the context: sharp.", 30, INK).to_edge(DOWN, buff=0.45)
        self.go(s, 3, Write(kq), rt=1.2)
        self.close(s)

        # 6 · When fine-tuning pays off
        s = "pays"; self.title(6, "When fine-tuning pays off")
        nf = T("Not for facts.", 40, RED).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(nf))
        rows = VGroup(T("tone and format: prompts and examples first", 32, GOLD),
                      T("fast to change, easy to test", 26, DIM),
                      T("fine-tune when a style or format will not hold steady", 32, VIOLET),
                      T("a small tuned model for one narrow task: lower cost", 32, GREEN)).arrange(DOWN, buff=0.4).shift(DOWN * 0.3)
        self.go(s, 1, FadeIn(rows[0], shift=UP * 0.1), rt=0.6)
        self.play(FadeIn(rows[1]), run_time=0.5)
        self.go(s, 2, FadeIn(rows[2], shift=UP * 0.1))
        big, small = node("big general model", DIM, w=3.4, size=26), node("small tuned model", GREEN, w=3.2, size=26)
        pair = VGroup(big, small).arrange(RIGHT, buff=1.2).to_edge(DOWN, buff=0.5)
        sw = arrow(big, small, GREEN)
        self.go(s, 3, FadeIn(rows[3], shift=UP * 0.1), FadeIn(big), rt=0.7)
        self.play(GrowArrow(sw), FadeIn(small), run_time=0.7)
        self.close(s)

        # 7 · What fine-tuning costs
        s = "cost"; self.title(7, "What fine-tuning costs")
        ex = node("good examples: input → ideal output", GOLD, w=6.4, size=28).shift(UP * 1.6)
        self.go(s, 0, FadeIn(ex, shift=UP * 0.1))
        tr, cp, rp = node("train", VIOLET, w=2.0), node("compare on your evals", BLUE, w=3.8), node("repeat", GREEN, w=2.0)
        loop = VGroup(tr, cp, rp).arrange(RIGHT, buff=0.9).shift(DOWN * 0.1)
        la = VGroup(arrow(tr, cp), arrow(cp, rp))
        back = CurvedArrow(rp.get_bottom() + DOWN * 0.05, tr.get_bottom() + DOWN * 0.05, angle=-TAU / 6, color=DIM, stroke_width=3)
        gpu = T("+ compute", 28, DIM).next_to(loop, UP, buff=0.35)
        self.go(s, 1, FadeIn(gpu), LaggedStart(FadeIn(tr), GrowArrow(la[0]), FadeIn(cp), GrowArrow(la[1]), FadeIn(rp), lag_ratio=0.3), rt=1.6)
        self.play(Create(back), run_time=0.6)
        ne = T("No eval set? You cannot tell whether tuning helped.", 34, RED).to_edge(DOWN, buff=0.6)
        self.go(s, 2, Write(ne), rt=1.1)
        self.close(s)

        # 8 · The order to try things
        s = "order"; self.title(8, "The order to try things")
        hd = T("Use this order.", 38).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(hd))
        steps = VGroup(node("1 · start with a prompt", GOLD, w=5.6, size=28), node("2 · add Rag, for facts", BLUE, w=5.6, size=28),
                       node("3 · add tools, for actions", GREEN, w=5.6, size=28), node("4 · fine-tune: behavior nothing else fixes", VIOLET, w=5.6, size=26))
        steps.arrange(DOWN, buff=0.25).shift(LEFT * 1.4 + DOWN * 0.4)
        self.go(s, 1, LaggedStart(*[FadeIn(b, shift=UP * 0.1) for b in steps[:3]], lag_ratio=0.45), rt=1.6)
        self.go(s, 2, FadeIn(steps[3], shift=UP * 0.1))
        ev = node("evals, at every step", RED, w=1.8, h=steps.height, size=26)
        ev[1].rotate(PI / 2)
        ev.next_to(steps, RIGHT, buff=0.5)
        self.go(s, 3, FadeIn(ev, shift=LEFT * 0.1))
        self.close(s)

        # 9 · The moral
        s = "moral"; self.title(9, "The moral")
        fx = T("The old fee rule? The fix is Rag.", 38, GOLD).to_edge(UP, buff=1.2)
        sub = T("put the new policy in front of the model", 28, DIM).next_to(fx, DOWN, buff=0.25)
        self.go(s, 0, Write(fx), rt=0.9)
        self.play(FadeIn(sub), run_time=0.5)
        m1 = T("Rag changes what the model reads.", 34, BLUE).shift(UP * 0.1)
        m2 = T("Fine-tuning changes the model itself.", 34, VIOLET).next_to(m1, DOWN, buff=0.35)
        self.go(s, 1, FadeIn(m1, shift=UP * 0.1), rt=0.6)
        self.until(self.at(s, 1, 0.5))
        self.play(FadeIn(m2, shift=UP * 0.1), run_time=0.6)
        m3 = T("Facts go in the context. Behavior goes in the weights, last.", 34, GREEN).to_edge(DOWN, buff=0.8)
        self.go(s, 2, Write(m3), rt=1.2)
        self.close(s)
        self.until(TL["duration"])
