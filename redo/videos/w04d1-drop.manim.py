"""3Blue1Brown-style twin of "Old tricks to drop, and how to test a prompt" (w04d1-drop), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
render: TIMELINE=.../w04d1-drop.timeline.json manim -r 2560,1440 --fps 30 w04d1-drop.manim.py DropTricks"""
import json, os
from manim import *

TL = json.load(open(os.environ["TIMELINE"]))
SC = {s["id"]: s for s in TL["scenes"]}
BG, INK, DIM = "#0f1013", "#ece6da", "#6b6f7a"
BLUE, GREEN, RED, GOLD, VIOLET = "#58c4dd", "#83c167", "#fc6255", "#f0c674", "#b294f0"
config.background_color = BG

# Scripts write plain text with a little markup; tex() turns it into LaTeX, so "$142.50" stays a price, not math.
TEX_ESC = {"\\": r"\textbackslash{}", "&": r"\&", "%": r"\%", "$": r"\$", "#": r"\#", "_": r"\_",
           "{": r"\{", "}": r"\}", "~": r"\textasciitilde{}", "^": r"\textasciicircum{}"}
TEX_SUB = [("<b>", r"\textbf{"), ("</b>", "}"), ("<i>", r"\emph{"), ("</i>", "}"), ("<tt>", r"\texttt{"), ("</tt>", "}"),
           ("“", "``"), ("”", "''"), ("’", "'"), ("→", r"$\rightarrow$"), ("←", r"$\leftarrow$"), ("⇒", r"$\Rightarrow$"),
           ("×", r"$\times$"), ("·", r"$\cdot$"), ("≈", r"$\approx$"), ("≤", r"$\leq$"), ("≥", r"$\geq$"), ("…", r"\dots{}"),
           ("✓", r"$\checkmark$"), ("✗", r"$\times$"), ("    ", r"\quad "), ("\x01", r"\textless{}"), ("\x02", r"\textgreater{}")]
MAXW = 13.0  # the frame is 14.2 wide: a long line shrinks to fit


def tex(s):
    s = s.replace("&lt;", "\x01").replace("&gt;", "\x02")  # angle brackets as text, after the escapes
    s = "".join(TEX_ESC.get(c, c) for c in s)
    for a, b in TEX_SUB:
        s = s.replace(a, b)
    return s


def T(s, size=36, color=INK):
    m = Tex(tex(s), font_size=size, color=color)
    if m.width > MAXW:
        m.scale_to_fit_width(MAXW)
    return m


def node(label, color, w=2.3, h=0.9, size=28):
    t = T(label, size)
    w = max(w, t.width + 0.4)
    box = RoundedRectangle(corner_radius=0.18, width=w, height=h, stroke_color=color, stroke_width=3, fill_color=color, fill_opacity=0.12)
    return VGroup(box, t).arrange(ORIGIN)


def arrow(a, b, color=DIM, buff=0.12, sw=3):
    if abs(a.get_x() - b.get_x()) >= abs(a.get_y() - b.get_y()):
        p, q = (a.get_right(), b.get_left()) if a.get_x() < b.get_x() else (a.get_left(), b.get_right())
    else:
        p, q = (a.get_bottom(), b.get_top()) if a.get_y() > b.get_y() else (a.get_top(), b.get_bottom())
    return Arrow(p, q, buff=buff, stroke_width=sw, color=color, max_tip_length_to_length_ratio=0.15)


def chain(labels, colors, w=2.4, buff=0.9, size=28):
    boxes = VGroup(*[node(t, c, w=w, size=size) for t, c in zip(labels, colors)]).arrange(RIGHT, buff=buff)
    arrows = VGroup(*[arrow(boxes[i], boxes[i + 1]) for i in range(len(boxes) - 1)])
    return boxes, arrows


def person(color, r=0.3):
    return VGroup(Circle(r, color=color, fill_opacity=0.3), RoundedRectangle(corner_radius=0.2, width=r * 2.8, height=r * 2.6, color=color, fill_opacity=0.15)).arrange(DOWN, buff=0.08)


def card(lines, color=DIM, size=26, buff=0.25, tcolor=INK):  # a framed block of text lines
    body = VGroup(*[T(l, size, tcolor) if isinstance(l, str) else l for l in lines]).arrange(DOWN, aligned_edge=LEFT, buff=0.16)
    return VGroup(SurroundingRectangle(body, color=color, buff=buff, corner_radius=0.12, stroke_width=2.5), body)


def rows(items, size=30, buff=0.4):  # [(text, color)] as a left-aligned list
    return VGroup(*[T(t, size, c) for t, c in items]).arrange(DOWN, aligned_edge=LEFT, buff=buff)


def bars(vals, colors, labels, maxh=3.0, w=1.0, buff=0.8, size=26):  # a bar chart on a base line, labels below
    top = max(vals)
    bs = VGroup(*[Rectangle(width=w, height=max(0.04, maxh * v / top), stroke_width=0, fill_color=c, fill_opacity=0.85) for v, c in zip(vals, colors)])
    bs.arrange(RIGHT, buff=buff, aligned_edge=DOWN)
    ls = VGroup(*[T(l, size).next_to(b, DOWN, buff=0.2) for l, b in zip(labels, bs)])
    return bs, ls


class DropTricks(Scene):
    def until(self, t):
        dt = t - self.renderer.time
        if dt > 1e-3:
            self.wait(dt)

    def line(self, sid, k):
        return SC[sid]["lines"][k]["start"]

    def go(self, sid, k, *anims, rt=0.8, tail=0.0):  # at the start of line k; this play and `tail` seconds of plays after it end by the scene end minus 1.7 s
        self.until(min(self.line(sid, k), SC[sid]["end"] - 1.7 - (rt if anims else 0) - tail))
        if anims:
            self.play(*anims, run_time=rt)

    def mid(self, sid, k, frac, *anims, rt=0.5):  # an animation part way through line k
        ln = SC[sid]["lines"][k]
        self.until(min(ln["start"] + frac * (ln["end"] - ln["start"]), SC[sid]["end"] - 1.7 - rt))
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
        doc = card(["<b>Prompt tips</b> (an older tutorial)"], DIM, 32).shift(UP * 2.0)
        self.go(s, 0, FadeIn(doc, shift=DOWN * 0.2))
        tricks = VGroup(node("“You are a world-class expert.”", GOLD, h=0.8, size=26), node("temperature = 0", GOLD, h=0.8, size=26),
                        node("“I will tip you \\$200.”".replace("\\", ""), GOLD, h=0.8, size=26)).arrange(RIGHT, buff=0.4).shift(DOWN * 0.1)
        self.go(s, 1, LaggedStart(*[FadeIn(t, shift=UP * 0.2) for t in tricks], lag_ratio=0.5), rt=2.0)
        q = T("Which tricks still help?", 44, VIOLET).to_edge(DOWN, buff=1.0)
        self.go(s, 2, Write(q))
        self.close(s)

        # 2 · The expert line
        s = "persona"; self.title(2, "The expert line")
        hd = T("Some tricks fail with an error. Some never worked well.", 34).shift(UP * 2.3)
        self.go(s, 0, Write(hd), rt=1.0)
        ex = node("“You are a world-class expert.”", GOLD, w=6.5, size=30).shift(UP * 0.7)
        bs, ls = bars([1.0, 1.0], [DIM, GOLD], ["no persona", "expert persona"], maxh=1.6, w=1.4, buff=1.6)
        VGroup(bs, ls).next_to(ex, DOWN, buff=0.5).shift(LEFT * 2.5)
        st = VGroup(T("Wharton study:", 30, DIM), T("no reliable gain", 32, RED), T("in accuracy", 30, RED)).arrange(DOWN, buff=0.12).next_to(bs, RIGHT, buff=1.6)
        self.go(s, 1, FadeIn(ex), FadeIn(bs), FadeIn(ls), Write(st), rt=1.2)
        keep = T("Keep a role, for tone and focus.", 36, GREEN).to_edge(DOWN, buff=0.5)
        self.go(s, 2, Write(keep))
        self.close(s)

        # 3 · Errors today
        s = "errors"; self.title(3, "Errors today")
        msgs = VGroup(node("user: the request", BLUE, w=4.6, h=0.7, size=26), node("assistant: \\{".replace("\\", ""), GOLD, w=4.6, h=0.7, size=26)).arrange(DOWN, buff=0.25).shift(LEFT * 3.4 + UP * 1.2)
        pre = T("prefill: the reply starts as JSON", 26, DIM).next_to(msgs, UP, buff=0.25)
        self.go(s, 0, FadeIn(msgs), FadeIn(pre), rt=0.8)
        api = node("Claude 4.6 and later", BLUE, w=3.6).shift(RIGHT * 2.4 + UP * 1.2)
        a = arrow(msgs, api)
        e1 = T("400 error", 36, RED).next_to(api, DOWN, buff=0.25)
        fix1 = T("use structured output (Structured JSON output)", 26, GREEN).next_to(e1, DOWN, buff=0.15)
        self.go(s, 1, GrowArrow(a), FadeIn(api), rt=0.6)
        self.play(Write(e1), FadeIn(fix1), run_time=0.7)
        t0 = node("temperature = 0", GOLD, w=4.0, h=0.7, size=26).shift(LEFT * 3.4 + DOWN * 1.2)
        r = VGroup(T("current Claude models: rejected", 28, RED), T("GPT-6: rejected unless reasoning is off", 28, RED)).arrange(DOWN, aligned_edge=LEFT, buff=0.15).next_to(t0, RIGHT, buff=0.8)
        self.go(s, 2, FadeIn(t0), FadeIn(r[0]), rt=0.6)
        self.play(FadeIn(r[1]), run_time=0.5)
        st = T("For steadier output, close the gaps in your prompt.", 32, GREEN).to_edge(DOWN, buff=0.45)
        self.go(s, 3, Write(st))
        self.close(s)

        # 4 · Only noise
        s = "noise"; self.title(4, "Only noise")
        cols = [("“do not ...” × 12", "say what to do instead"), ("“I will tip you $200”", "recent models do not need it"),
                ("“be thorough, double-check”", "Opus 5 checks its own work")]
        items = VGroup(*[VGroup(node(a, RED, w=5.2, h=0.8, size=26), T("→", 32, DIM), T(b, 28, GREEN)).arrange(RIGHT, buff=0.35) for a, b in cols])
        items.arrange(DOWN, aligned_edge=LEFT, buff=0.6).shift(DOWN * 0.2)
        for k in range(3):
            self.go(s, k, FadeIn(items[k][0], shift=RIGHT * 0.2), rt=0.5, tail=1.3 if k == 2 else 0)
            self.play(FadeIn(items[k][1]), Write(items[k][2]), run_time=0.7)
        warn = T("Lines like that can make new models overdo it.", 28, GOLD).to_edge(DOWN, buff=0.5)
        self.mid(s, 2, 0.6, FadeIn(warn))
        self.close(s)

        # 5 · The old recipe
        s = "oven"; self.title(5, "The old recipe")
        q = T("“That trick worked for me.”    It did, on an older model.", 32, DIM).shift(UP * 2.5)
        self.go(s, 0, FadeIn(q))
        rec = card(["<b>Family recipe</b>", "bake for 40 minutes"], GOLD, 28).shift(LEFT * 4.2 + UP * 0.5)
        oven = VGroup(RoundedRectangle(corner_radius=0.15, width=2.4, height=2.0, color=RED, fill_opacity=0.12), T("new oven", 26, RED)).arrange(ORIGIN).shift(UP * 0.5)
        hot = T("runs hotter", 26, RED).next_to(oven, DOWN, buff=0.2)
        cake = VGroup(Circle(0.55, color=DIM, fill_color="#3a2a20", fill_opacity=1), T("burnt", 24, RED)).arrange(DOWN, buff=0.15).shift(RIGHT * 3.6 + UP * 0.5)
        self.go(s, 1, FadeIn(rec), FadeIn(oven), FadeIn(hot), rt=0.7)
        self.play(GrowArrow(a1 := arrow(oven, cake)), FadeIn(cake), run_time=0.7)
        tb = node("one small test batch", GREEN, w=3.6).next_to(cake, DOWN, buff=0.6)
        self.go(s, 2, FadeIn(tb, shift=UP * 0.2))
        mp = VGroup(T("recipe = the tip", 30, GOLD), T("oven = the model", 30, RED), T("test batch = your own samples", 30, GREEN)).arrange(RIGHT, buff=0.7).to_edge(DOWN, buff=0.5)
        self.go(s, 3, LaggedStart(*[FadeIn(m) for m in mp], lag_ratio=0.5), rt=2.0)
        self.close(s)

        # 6 · A fuzzy interpreter
        s = "code"; self.title(6, "A fuzzy interpreter")
        a = T("Anthropic: check a tip again with your own tests, on each new model.", 30, DIM).shift(UP * 2.4)
        self.go(s, 0, FadeIn(a))
        b, ar = chain(["prompt", "fuzzy interpreter", "output"], [GOLD, VIOLET, BLUE], w=2.6, buff=0.9)
        VGroup(b, ar).shift(UP * 0.6)
        self.go(s, 1, LaggedStart(*[FadeIn(x) for x in b], lag_ratio=0.3), Create(ar), rt=1.2)
        c = T("It works only after you run it on real-looking inputs, and read the outputs.", 30, GREEN).shift(DOWN * 1.3)
        self.go(s, 2, Write(c), rt=1.0)
        self.close(s)

        # 7 · Your samples
        s = "samples"; self.title(7, "Your samples")
        smp = VGroup(*[node(t, c, w=2.2, h=0.7, size=24) for t, c in [("refund", BLUE), ("late fee", BLUE), ("teh typo", GOLD), ("no amount", GOLD),
                                                                       ("autopay", BLUE), ("two asks", BLUE), ("angry", GOLD), ("empty", GOLD)]]).arrange_in_grid(2, 4, buff=0.3).shift(UP * 1.2)
        lab = T("5 to 10 sample inputs, ugly ones too", 30, DIM).next_to(smp, UP, buff=0.3)
        self.go(s, 0, FadeIn(lab), LaggedStart(*[FadeIn(x) for x in smp], lag_ratio=0.15), rt=1.4)
        pr = VGroup(*[node(t, DIM, w=1.6, h=0.6, size=22) for t in ["role", "task", "rules", "format"]]).arrange(RIGHT, buff=0.2).shift(DOWN * 1.2)
        self.go(s, 1, FadeIn(pr), rt=0.5, tail=1.7)
        self.play(pr[2][0].animate.set_stroke(GOLD).set_fill(GOLD, 0.3), run_time=0.5)
        rr = T("change one part, then run every sample again", 30, GREEN).next_to(pr, DOWN, buff=0.45)
        self.play(Write(rr), LaggedStart(*[Indicate(x, color=GREEN, scale_factor=1.06) for x in smp], lag_ratio=0.08), run_time=1.2)
        self.close(s)

        # 8 · Make a guess
        s = "runs"; self.title(8, "Make a guess")
        inp = node("one input", BLUE, w=2.2).shift(LEFT * 4.6 + UP * 0.6)
        outs = VGroup(*[node(t, c, w=3.6, h=0.7, size=24) for t, c in [("run 1: short, polite", INK), ("run 2: a long apology", GOLD), ("run 3: promises a refund", RED)]]).arrange(DOWN, buff=0.3).shift(RIGHT * 1.2 + UP * 0.6)
        ars = VGroup(*[arrow(inp, o) for o in outs])
        self.go(s, 0, FadeIn(inp), LaggedStart(*[AnimationGroup(GrowArrow(a), FadeIn(o)) for a, o in zip(ars, outs)], lag_ratio=0.4), rt=1.6)
        g = T("?", 80, GOLD).next_to(outs, RIGHT, buff=0.6)
        self.play(FadeIn(g), run_time=0.4)
        u = T("Something in the prompt is still unclear.", 34, VIOLET).shift(DOWN * 1.6)
        self.go(s, 1, FadeOut(g), Write(u))
        f = T("A wrong output: which part of the prompt prevents it? Fix that part.", 28, GREEN).to_edge(DOWN, buff=0.5)
        self.go(s, 2, FadeIn(f))
        self.close(s)

        # 9 · Where it stops
        s = "limits"; self.title(9, "Where it stops")
        a = T("A few samples, read by eye, do not scale far.", 34, RED).shift(UP * 2.2)
        self.go(s, 0, Write(a))
        st = VGroup(node("a few samples", DIM, w=3.0), node("golden set", GOLD, w=3.0), node("eval suite", GREEN, w=3.0)).arrange(RIGHT, buff=1.0).shift(UP * 0.4)
        ar = VGroup(arrow(st[0], st[1]), arrow(st[1], st[2]))
        d1 = T("saved inputs + expected outputs", 24, GOLD).next_to(st[1], DOWN, buff=0.25)
        n1 = T("Prompt templates and versions", 24, DIM).next_to(d1, DOWN, buff=0.12)
        self.go(s, 1, FadeIn(st[0]), GrowArrow(ar[0]), FadeIn(st[1]), FadeIn(d1), FadeIn(n1), rt=0.9)
        d2 = T("tests that score many outputs", 24, GREEN).next_to(st[2], DOWN, buff=0.25)
        n2 = T("a later lesson", 24, DIM).next_to(d2, DOWN, buff=0.12)
        self.go(s, 2, GrowArrow(ar[1]), FadeIn(st[2]), FadeIn(d2), FadeIn(n2), rt=0.9)
        self.close(s)

        # 10 · The moral
        s = "moral"; self.title(10, "The moral")
        m = T("Trust a trick only after your own tests say so.", 40, GREEN).shift(UP * 1.4)
        self.go(s, 0, Write(m), rt=1.0)
        loop_, la = chain(["change one part", "run every sample", "read the outputs"], [GOLD, BLUE, VIOLET], w=3.0, buff=0.6)
        VGroup(loop_, la).shift(DOWN * 0.4)
        self.go(s, 1, LaggedStart(*[FadeIn(x) for x in loop_], lag_ratio=0.3), Create(la), rt=1.2)
        nx = T("Next: solved examples for the model to copy", 28, DIM).to_edge(DOWN, buff=0.5)
        self.go(s, 2, FadeIn(nx))
        self.close(s)
        self.until(TL["duration"])
