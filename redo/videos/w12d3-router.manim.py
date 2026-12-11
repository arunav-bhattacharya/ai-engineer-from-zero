"""3Blue1Brown-style twin of "A router that fails safe, and schemas that check shape" (w12d3-router), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
The story: one cheap call labels each message; what if the reply is not one clean label?
render: TIMELINE=.../w12d3-router.timeline.json manim -r 2560,1440 --fps 30 w12d3-router.manim.py SafeRouter"""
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


class SafeRouter(Scene):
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

    def construct(self):
        # 1 · One cheap call
        s = "pickup"; self.title(1, "One cheap call")
        ms = node("A message", INK, w=2.6).shift(LEFT * 4.6 + UP * 1.4)
        rt_ = node("Router: one cheap call", VIOLET, w=4.2).shift(UP * 1.4)
        a1 = arrow(ms.get_right(), rt_.get_left())
        self.go(s, 0, FadeIn(ms), GrowArrow(a1), FadeIn(rt_), rt=0.6)
        lb = VGroup(*[node(t, c, w=2.6, h=0.7, size=24) for t, c in [("policy", BLUE), ("account", GOLD), ("other", DIM)]]).arrange(DOWN, buff=0.25).shift(RIGHT * 4.6 + UP * 1.1)
        la = VGroup(*[arrow(rt_.get_right(), l.get_left()) for l in lb])
        self.mid(s, 0, 0.6, LaggedStart(*[AnimationGroup(GrowArrow(a), FadeIn(l)) for a, l in zip(la, lb)], lag_ratio=0.3), rt=1.0)
        cm = T("code matches the label", 26, GREEN).shift(DOWN * 0.9)
        self.go(s, 1, FadeIn(cm), rt=0.4)
        q = T("not one clean label?", 34, RED).shift(DOWN * 2.0)
        self.mid(s, 1, 0.5, Write(q), rt=0.6)
        self.close(s)

        # 2 · Three details
        s = "labels"; self.title(2, "Three details")
        r1 = T("1 · labels without case: “Account.” counts as account", 28, INK).shift(UP * 1.8)
        self.go(s, 0, FadeIn(r1), rt=0.5)
        r2 = T("2 · unclear: other · the path that takes no action", 28, GREEN).shift(UP * 0.5)
        r3 = T("3 · the local model, temperature 0: steadier labels", 28, BLUE).shift(DOWN * 0.8)
        self.go(s, 1, FadeIn(r2), rt=0.5)
        self.mid(s, 1, 0.5, FadeIn(r3), rt=0.5)
        self.close(s)

        # 3 · Temperature zero
        s = "temp"; self.title(3, "Temperature zero")
        h = T("Temperature 0 · the same message · 3 runs", 30, INK).shift(UP * 2.5)
        q = T("Always the same label?", 32, VIOLET).shift(UP * 1.5)
        self.go(s, 0, FadeIn(h), rt=0.4)
        self.mid(s, 0, 0.5, FadeIn(q), rt=0.4)
        runs = VGroup(*[node(t, c, w=3.0, h=0.7, size=24) for t, c in [("run 1: account", GOLD), ("run 2: account", GOLD), ("run 3: other", DIM)]]).arrange(RIGHT, buff=0.4).shift(UP * 0.3)
        lr = T("least random, still varies · hosted: batching changes the math", 26, RED).shift(DOWN * 0.7)
        self.go(s, 1, LaggedStart(*[FadeIn(r) for r in runs], lag_ratio=0.3), rt=0.9)
        self.mid(s, 1, 0.4, FadeIn(lr), rt=0.5)
        nc = node("Claude: no temperature", RED, w=4.6, h=0.8, size=26).shift(DOWN * 1.8)
        nd = T("as of October 2026, the 5.5 models reject it with a 400 error", 24, DIM).next_to(nc, DOWN, buff=0.2)
        self.go(s, 2, FadeIn(nc), rt=0.4)
        self.mid(s, 2, 0.4, FadeIn(nd), rt=0.4)
        self.close(s)

        # 4 · The payment form
        s = "form"; self.title(4, "The payment form")
        fm = VGroup(Rectangle(width=4.2, height=2.6, stroke_color=INK, stroke_width=2))
        ab = VGroup(T("amount", 24, DIM), Rectangle(width=2.0, height=0.5, stroke_color=BLUE, stroke_width=2)).arrange(RIGHT, buff=0.3)
        pb = node("pay", GREEN, w=1.4, h=0.55, size=24)
        VGroup(ab, pb).arrange(DOWN, buff=0.5).move_to(fm)
        fm.add(ab, pb).shift(LEFT * 3.6 + UP * 0.6)
        fl = T("the fake back end", 24, DIM).next_to(fm, UP, buff=0.15)
        self.go(s, 0, FadeIn(fl), Create(fm[0]), FadeIn(ab), FadeIn(pb), rt=0.6)
        nn = T("amount: a number?", 26, BLUE).next_to(fm, DOWN, buff=0.2)
        self.mid(s, 0, 0.6, FadeIn(nn), rt=0.4)
        yl = T("your limit: back end only", 28, GOLD).shift(RIGHT * 3.0 + UP * 1.4)
        m1 = T("form check = the schema", 28, VIOLET).shift(RIGHT * 3.0 + UP * 0.3)
        m2 = T("back end = your code", 28, GREEN).next_to(m1, DOWN, buff=0.35)
        self.go(s, 1, FadeIn(yl), rt=0.4)
        self.mid(s, 1, 0.35, FadeIn(m1), rt=0.4)
        self.mid(s, 1, 0.65, FadeIn(m2), rt=0.4)
        self.close(s)

        # 5 · Structured outputs
        s = "schema"; self.title(5, "Structured outputs")
        h = T("On Claude: structured outputs force a reply into JSON", 30, INK).shift(UP * 2.5)
        self.go(s, 0, FadeIn(h), rt=0.5)
        oc = T("<tt>output_config</tt> · a <tt>json_schema</tt> format", 28, BLUE).shift(UP * 1.4)
        st = T("strict tools: the same for tool arguments", 28, GOLD).shift(UP * 0.5)
        self.mid(s, 0, 0.35, FadeIn(oc), rt=0.5)
        self.mid(s, 0, 0.75, FadeIn(st), rt=0.4)
        s1 = node("strict: every required field", GREEN, w=5.2, h=0.8, size=26).shift(LEFT * 3.0 + DOWN * 1.0)
        s2 = node("strict: no other fields", GREEN, w=5.2, h=0.8, size=26).shift(RIGHT * 3.0 + DOWN * 1.0)
        self.go(s, 1, FadeIn(s1), rt=0.4)
        self.mid(s, 1, 0.5, FadeIn(s2), rt=0.4)
        self.close(s)

        # 6 · Does the schema stop it?
        s = "amount"; self.title(6, "Does the schema stop it?")
        sc = node("Schema: amount is a number", VIOLET, w=5.2, h=0.8, size=26).shift(LEFT * 3.2 + UP * 1.6)
        md = node("The model: amount $20,000", RED, w=5.2, h=0.8, size=26).shift(RIGHT * 3.2 + UP * 1.6)
        self.go(s, 0, FadeIn(sc), rt=0.4)
        self.mid(s, 0, 0.45, FadeIn(md), rt=0.4)
        q = T("Does the schema stop it?", 32, GOLD).shift(UP * 0.4)
        self.mid(s, 0, 0.75, FadeIn(q), rt=0.4)
        no = T("No. A fine number: it passes. The schema checks only shape.", 30, RED).shift(DOWN * 0.6)
        self.go(s, 1, FadeOut(q), FadeIn(no), rt=0.5)
        nl = VGroup(*[T(t, 26, DIM) for t in ("no minimum", "no maximum", "no string length limit")]).arrange(RIGHT, buff=0.8).shift(DOWN * 1.8)
        self.mid(s, 1, 0.5, LaggedStart(*[FadeIn(x) for x in nl], lag_ratio=0.3), rt=0.9)
        self.close(s)

        # 7 · Know the limits
        s = "limits"; self.title(7, "Know the limits")
        r = rows([("1", "a refusal can break the schema", RED), ("2", "a stop at max tokens can break it", RED),
                  ("3", "enum case: no guarantee · compare labels without case", GOLD), ("4", "citations + a schema in one request: a 400 error", RED)], size=27, buff=0.45).shift(UP * 0.1)
        self.go(s, 0, FadeIn(r[0], shift=RIGHT * 0.2), rt=0.4)
        self.mid(s, 0, 0.5, FadeIn(r[1], shift=RIGHT * 0.2), rt=0.4)
        self.go(s, 1, FadeIn(r[2], shift=RIGHT * 0.2), rt=0.4)
        self.mid(s, 1, 0.55, FadeIn(r[3], shift=RIGHT * 0.2), rt=0.4)
        self.close(s)

        # 8 · One message, traced
        s = "trace"; self.title(8, "One message, traced")
        ms = node("“What do I owe? card 4242 4242 4242 4242”", INK, w=8.4, h=0.8, size=26).shift(UP * 2.3)
        self.go(s, 0, FadeIn(ms), rt=0.5)
        b, ar = chain(["Router: account", "account stub: SQL", "the reply"], [GOLD, BLUE, GREEN], w=3.4, buff=0.6, h=0.8, size=24)
        VGroup(b, ar).shift(UP * 0.8)
        self.go(s, 1, FadeIn(b[0]), rt=0.4)
        self.mid(s, 1, 0.2, GrowArrow(ar[0]), FadeIn(b[1]), GrowArrow(ar[1]), FadeIn(b[2]), rt=0.6)
        tr = node("trace: what do I owe? [CARD]", VIOLET, w=6.0, h=0.7, size=24).shift(DOWN * 0.5)
        tm = T("the trace code masks anything that looks like a card", 22, VIOLET).next_to(tr, DOWN, buff=0.15)
        self.mid(s, 1, 0.6, FadeIn(tr), FadeIn(tm), rt=0.5)
        sa = T("but the router call sent the full number to the model", 26, RED).shift(DOWN * 1.9)
        lo = T("local: it stays on your Mac · “Guardrails” masks it first", 24, GREEN).next_to(sa, DOWN, buff=0.2)
        self.go(s, 2, FadeIn(sa), rt=0.4)
        self.mid(s, 2, 0.4, FadeIn(lo), rt=0.4)
        self.close(s)

        # 9 · The moral
        s = "moral"; self.title(9, "The moral")
        a = T("the router fails safe to other · labels without case", 30, VIOLET).shift(UP * 1.8)
        b_ = T("a schema checks shape · code checks every number rule", 30, GREEN).shift(UP * 0.7)
        self.go(s, 0, FadeIn(a), rt=0.5)
        self.mid(s, 0, 0.5, FadeIn(b_), rt=0.5)
        n1 = T("first: “Add RAG”, the RAG bot replaces the policy stub", 26, DIM).shift(DOWN * 1.2)
        n2 = T("then: “Add tools”, the payment limits go into code", 26, DIM).next_to(n1, DOWN, buff=0.25)
        self.go(s, 1, FadeIn(n1), rt=0.4)
        self.mid(s, 1, 0.4, FadeIn(n2), rt=0.4)
        self.close(s)
