"""3Blue1Brown-style twin of "Scoring a fine-tune honestly, then serving it" (w11d5-score), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
Facts from the lesson: perplexity is exp(loss); 48 test rows, so one row is about 2 points; the eval script uses the
training chat template and system line, greedy decoding, test rows only; Qwen3.5 thinks, MLX turns thinking on by default,
so the script sets enable_thinking=False; mlx_lm.fuse --dequantize saves 16-bit weights, about 4 GB.
render: TIMELINE=.../w11d5-score.timeline.json manim -r 2560,1440 --fps 30 w11d5-score.manim.py HonestScore"""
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




class HonestScore(Scene):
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
        # 1 · Which number is honest?
        s = "pickup"; self.title(1, "Which number is honest?")
        tr = node("test rows: the sealed pile", BLUE, w=4.4).shift(LEFT * 3.6 + UP * 0.8)
        sc = node("the honest score?", GOLD, w=3.6).shift(RIGHT * 3.0 + UP * 0.8)
        sv = node("the served copy: the same?", VIOLET, w=4.6).shift(RIGHT * 3.0 + DOWN * 1.4)
        a1 = arrow(tr.get_right(), sc.get_left()); a2 = arrow(sc.get_bottom(), sv.get_top())
        self.go(s, 0, FadeIn(tr), rt=0.5)
        self.play(Create(a1), FadeIn(sc), run_time=0.6)
        self.mid(s, 0, 0.7, Create(a2), FadeIn(sv), rt=0.6)
        self.close(s)

        # 2 · Two ways to score
        s = "two"; self.title(2, "Two ways to score")
        m = node("base + adapter", GREEN, w=3.4).shift(LEFT * 4.2 + UP * 1.6)
        t1 = T("test loss and perplexity: a smooth signal", 28, BLUE).shift(RIGHT * 1.6 + UP * 1.6)
        self.go(s, 0, FadeIn(m), rt=0.5)
        self.mid(s, 0, 0.4, Create(arrow(m.get_right(), t1.get_left())), FadeIn(t1), rt=0.6)
        e = MathTex(r"\text{perplexity} = e^{\,\text{loss}}", font_size=40, color=INK).shift(UP * 0.2)
        p1 = T("perplexity 1: sure of every token", 26, GREEN).shift(LEFT * 3.2 + DOWN * 0.9)
        p4 = T("perplexity 4: as torn as a pick among 4", 26, GOLD).shift(RIGHT * 3.0 + DOWN * 0.9)
        self.go(s, 1, Write(e), rt=0.7)
        self.mid(s, 1, 0.4, FadeIn(p1), rt=0.4)
        self.mid(s, 1, 0.7, FadeIn(p4), rt=0.4)
        acc = T("accuracy on the test rows: you report this", 30, VIOLET).to_edge(DOWN, buff=0.7)
        box = SurroundingRectangle(acc, color=VIOLET, buff=0.2)
        self.go(s, 2, FadeIn(acc), rt=0.5)
        self.mid(s, 2, 0.6, Create(box), rt=0.5)
        self.close(s)

        # 3 · Three protections
        s = "protect"; self.title(3, "Three protections")
        ev = node("the eval script", GOLD, w=3.4).shift(UP * 2.0)
        r = rows([("1. the same chat template and system line", INK), ("2. greedy: the most likely token, so runs repeat", INK), ("3. test rows only, never training rows", INK)], 28, 0.35).shift(DOWN * 0.4)
        ticks = VGroup(*[MathTex(r"\checkmark", color=GREEN, font_size=40).next_to(x, LEFT, buff=0.3) for x in r])
        self.go(s, 0, FadeIn(ev), rt=0.5)
        self.mid(s, 0, 0.6, FadeIn(r[0]), FadeIn(ticks[0]), rt=0.5)
        self.go(s, 1, FadeIn(r[1]), FadeIn(ticks[1]), rt=0.5)
        self.mid(s, 1, 0.6, FadeIn(r[2]), FadeIn(ticks[2]), rt=0.5)
        self.close(s)

        # 4 · A plain template call?
        s = "break"; self.title(4, "A plain template call?")
        c = code(["prompt = tok.apply_chat_template(msgs,", "    add_generation_prompt=True)"], 26).shift(UP * 1.9)
        q = T("Qwen3.5: it can think", 28, GOLD).shift(DOWN * 0.1)
        self.go(s, 0, FadeIn(c), rt=0.6)
        self.mid(s, 0, 0.7, FadeIn(q), rt=0.5)
        hid = T("hidden reasoning inside think tags", 26, INK).shift(LEFT * 3.4 + DOWN * 1.1)
        mx = T("MLX: thinking on by default", 26, VIOLET).shift(RIGHT * 3.4 + DOWN * 1.1)
        end = code(["... <|im_start|>assistant", "<think>"], 26, RED).to_edge(DOWN, buff=0.55)
        self.go(s, 1, FadeIn(hid), rt=0.4)
        self.mid(s, 1, 0.4, FadeIn(mx), rt=0.4)
        self.mid(s, 1, 0.7, FadeIn(end), rt=0.5)
        self.close(s)

        # 5 · Envelopes the clerk never saw
        s = "analogy"; self.title(5, "Envelopes the clerk never saw")
        def env(op, c):
            b = Rectangle(width=1.3, height=0.85, color=c, fill_opacity=0.15)
            f = Polygon(b.get_corner(UL), b.get_corner(UR), b.get_center() + (UP * 0.85 if op else DOWN * 0.05), color=c)
            return VGroup(b, f)
        pr = VGroup(*[env(False, BLUE) for _ in range(3)]).arrange(RIGHT, buff=0.15).shift(LEFT * 4.0 + UP * 1.2)
        pl = T("practice letters: envelope shut", 24, BLUE).next_to(pr, DOWN, buff=0.25)
        ck = person(GOLD, 0.32).shift(UP * 1.2)
        cl = T("the clerk", 24, GOLD).next_to(ck, DOWN, buff=0.2)
        te = VGroup(*[env(True, RED) for _ in range(3)]).arrange(RIGHT, buff=0.15).shift(RIGHT * 4.0 + UP * 1.0)
        tl = T("the test pile: envelope open", 24, RED).next_to(te, DOWN, buff=0.25)
        self.go(s, 0, FadeIn(pr), FadeIn(pl), FadeIn(ck), FadeIn(cl), rt=0.7)
        self.mid(s, 0, 0.55, FadeIn(te), FadeIn(tl), rt=0.6)
        mp = rows([("the envelope = the chat template", INK), ("envelope shut = the empty think block", INK)], 28, 0.25).shift(DOWN * 1.3)
        g = T("Pause and guess: what does the clerk do?", 28, VIOLET).to_edge(DOWN, buff=0.45)
        self.go(s, 1, LaggedStart(*[FadeIn(x) for x in mp], lag_ratio=0.6), rt=1.2)
        self.mid(s, 1, 0.65, Write(g), rt=0.7)
        self.close(s)

        # 6 · A template mismatch
        s = "name"; self.title(6, "A template mismatch")
        md = node("the model", GOLD, w=2.6).shift(LEFT * 4.2 + UP * 1.4)
        out = T("``Okay, the user asks about a fee, so first I ...''", 26, RED).shift(RIGHT * 1.6 + UP * 1.4)
        self.go(s, 0, FadeIn(md), rt=0.5)
        self.mid(s, 0, 0.35, Create(arrow(md.get_right(), out.get_left())), FadeIn(out), rt=0.6)
        bh = T("Becker and Husain: it rambles, or goes off topic", 28, INK).shift(DOWN * 0.2)
        fx = code(["enable_thinking=False"], 28, GREEN).shift(DOWN * 1.4)
        ok = T("thinking off: the prompt matches training", 28, GREEN).next_to(fx, DOWN, buff=0.35)
        self.go(s, 1, FadeIn(bh), rt=0.5)
        self.mid(s, 1, 0.6, FadeIn(fx), FadeIn(ok), rt=0.6)
        self.close(s)

        # 7 · Three numbers, same rows
        s = "compare"; self.title(7, "Three numbers, same rows")
        bs, ls = bars([2.2, 3.2, 3.4], [DIM, BLUE, GREEN], ["base alone", "prompted", "base + adapter"], unit=1.0, w=1.4, buff=1.6, size=24)
        VGroup(bs, ls).shift(LEFT * 2.6 + DOWN * 0.2)
        h = T("the same 48 rows", 28, INK).shift(RIGHT * 3.6 + UP * 2.0)
        self.go(s, 0, FadeIn(h), FadeIn(ls), rt=0.5)
        for i in range(3):
            self.mid(s, 0, 0.35 + 0.22 * i, GrowFromEdge(bs[i], DOWN), rt=0.5)
        n1 = T("one row = about 2 points", 28, GOLD).shift(RIGHT * 3.6 + UP * 0.6)
        n2 = T("a gap of 1 or 2 rows: noise", 28, RED).next_to(n1, DOWN, buff=0.35)
        self.go(s, 1, FadeIn(n1), rt=0.5)
        self.mid(s, 1, 0.55, FadeIn(n2), rt=0.5)
        self.close(s)

        # 8 · Fuse it, serve it
        s = "fuse"; self.title(8, "Fuse it, serve it")
        bm = node("the base model", BLUE, w=3.2).shift(LEFT * 4.4 + UP * 1.6)
        ad = node("the adapter", GREEN, w=3.2).shift(LEFT * 4.4 + DOWN * 0.2)
        fu = node("fused", GOLD, w=2.6).shift(UP * 0.7)
        self.go(s, 0, FadeIn(bm), FadeIn(ad), rt=0.6)
        e = MathTex(r"W' = W + BA", font_size=40, color=GOLD).next_to(fu, DOWN, buff=0.3)
        self.mid(s, 0, 0.55, FadeIn(fu), Create(arrow(bm.get_right(), fu.get_left())), Create(arrow(ad.get_right(), fu.get_left())), Write(e), rt=0.9)
        dq = T("dequantize: 16-bit, about 4 GB", 26, INK).next_to(e, DOWN, buff=0.4)
        ml = node("the MLX server", VIOLET, w=3.2).shift(RIGHT * 4.4 + UP * 1.6)
        ol = node("Ollama", VIOLET, w=3.2).shift(RIGHT * 4.4 + DOWN * 0.2)
        self.go(s, 1, FadeIn(dq), rt=0.5)
        self.mid(s, 1, 0.55, FadeIn(ml), Create(arrow(fu.get_right(), ml.get_left())), rt=0.5)
        self.mid(s, 1, 0.75, FadeIn(ol), Create(arrow(fu.get_right(), ol.get_left())), rt=0.5)
        self.close(s)

        # 9 · The same score?
        s = "guard"; self.title(9, "The same score?")
        ev = node("the eval script on each", GOLD, w=4.2).shift(UP * 2.0)
        ml = node("the MLX server", GREEN, w=3.2).shift(LEFT * 3.4 + UP * 0.2)
        ol = node("Ollama", RED, w=3.2).shift(RIGHT * 3.4 + UP * 0.2)
        self.go(s, 0, FadeIn(ev), FadeIn(ml), FadeIn(ol), Create(arrow(ev.get_bottom(), ml.get_top())), Create(arrow(ev.get_bottom(), ol.get_top())), rt=0.9)
        lo = T("Ollama lower: its prompt format differs", 26, RED).next_to(ol, DOWN, buff=0.3)
        self.mid(s, 0, 0.6, FadeIn(lo), rt=0.5)
        w1 = T("serve with MLX; write down the gap", 28, GREEN).shift(DOWN * 1.6)
        w2 = T("your own machine only, not production", 28, GOLD).next_to(w1, DOWN, buff=0.3)
        self.go(s, 1, FadeIn(w1), rt=0.5)
        self.mid(s, 1, 0.5, FadeIn(w2), rt=0.5)
        self.close(s)

        # 10 · The moral
        s = "moral"; self.title(10, "The moral")
        b, ar = chain(["held-out rows only", "the same template", "the honest score", "served: the same"], [BLUE, GOLD, GREEN, VIOLET], w=2.9, buff=0.45, size=24)
        VGroup(b, ar).shift(UP * 0.8)
        self.go(s, 0, LaggedStart(*[FadeIn(x) for x in b], lag_ratio=0.5), Create(ar), rt=2.0)
        n = T("Next: Images and audio as input", 30, VIOLET).to_edge(DOWN, buff=0.8)
        self.go(s, 1, FadeIn(n), rt=0.5)
        self.close(s)
