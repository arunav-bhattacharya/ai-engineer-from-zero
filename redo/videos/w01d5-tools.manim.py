"""3Blue1Brown-style twin of "Tool calling: the model asks, your code acts" (w01d5-tools), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
The story: payment P-1003 failed an hour ago; the assistant says it is probably fine.
render: TIMELINE=.../w01d5-tools.timeline.json manim -r 2560,1440 --fps 30 w01d5-tools.manim.py ToolCalling"""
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


class ToolCalling(Scene):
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
        # 1 · The question
        s = "ask"; self.title(1, "The question")
        a = node("PayRiver support assistant", GREEN, w=5.0).shift(UP * 2.2)
        self.go(s, 0, FadeIn(a), rt=0.5)
        q = T("“Did my payment go through?”", 34, GOLD).shift(UP * 1.0)
        self.go(s, 1, FadeIn(q), rt=0.5)
        an = node("Your payment is probably fine.", RED, w=5.4, h=0.8, size=26).shift(LEFT * 3.2 + DOWN * 0.4)
        self.go(s, 2, FadeIn(an, shift=RIGHT * 0.2), rt=0.5)
        db = node("P-1003: failed, an hour ago", GREEN, w=5.0, h=0.8, size=26).shift(RIGHT * 3.4 + DOWN * 0.4)
        self.go(s, 3, FadeIn(db), rt=0.5)
        w = T("Why did the assistant not look it up?", 36, VIOLET).to_edge(DOWN, buff=0.7)
        self.go(s, 4, Write(w), rt=0.7)
        self.close(s)

        # 2 · Why it guesses
        s = "why"; self.title(2, "Why it guesses")
        h = T("Start with what you already know", 28, DIM).shift(UP * 2.6)
        self.go(s, 0, FadeIn(h), rt=0.4)
        md = node("The model", VIOLET, w=2.4).shift(LEFT * 3.6 + UP * 1.2)
        tk = VGroup(*[Square(0.32, stroke_width=0, fill_color=VIOLET, fill_opacity=0.35 + 0.1 * k) for k in range(5)]).arrange(RIGHT, buff=0.08).next_to(md, DOWN, buff=0.35)
        tl = T("a model only writes text, one token at a time", 24, VIOLET).next_to(tk, DOWN, buff=0.2)
        self.go(s, 1, FadeIn(md), LaggedStart(*[FadeIn(x) for x in tk], lag_ratio=0.2), FadeIn(tl), rt=1.0)
        db = node("Payments DB", BLUE, w=2.8).shift(RIGHT * 3.6 + UP * 1.2)
        nv = DashedLine(md.get_right(), db.get_left(), color=RED)
        cx = Cross(scale_factor=0.18, stroke_color=RED).move_to(nv)
        nl = T("it cannot open a database or call an API", 22, RED).next_to(nv, UP, buff=0.5)
        self.go(s, 2, FadeIn(db), Create(nv), FadeIn(cx), FadeIn(nl), rt=0.7)
        cm = T("changes every minute", 24, BLUE).next_to(db, DOWN, buff=0.25)
        self.go(s, 3, FadeIn(cm), rt=0.4)
        bl = T("most likely words → “probably fine”", 28, GOLD).shift(DOWN * 1.2)
        self.go(s, 4, FadeIn(bl), rt=0.5)
        wi = T("the wish: ask your code for the fact, then answer", 30, GREEN).to_edge(DOWN, buff=0.4)
        self.go(s, 5, Write(wi), rt=0.8)
        self.close(s)

        # 3 · The obvious fix
        s = "paste"; self.title(3, "The obvious fix")
        h = T("Paste the whole payments table into the prompt?", 32, GOLD).shift(UP * 2.5)
        self.go(s, 0, Write(h), rt=0.8)
        box = Rectangle(width=4.0, height=2.6, color=BLUE, stroke_width=3).shift(LEFT * 3.2 + DOWN * 0.1)
        bl = T("The prompt", 24, BLUE).next_to(box, UP, buff=0.12)
        self.go(s, 1, Create(box), FadeIn(bl), rt=0.5)
        rws = VGroup(*[Rectangle(width=3.6, height=0.16, stroke_width=0, fill_color=BLUE, fill_opacity=0.5) for _ in range(19)]).arrange(DOWN, buff=0.06).move_to(box.get_top() + DOWN * 0.15, aligned_edge=UP)
        ov = T("2,000,000 payments: the prompt overflows", 26, RED).shift(RIGHT * 3.2 + UP * 1.0)
        self.go(s, 2, LaggedStart(*[FadeIn(r) for r in rws], lag_ratio=0.08), rt=1.4)
        self.mid(s, 2, 0.5, FadeIn(ov), rt=0.4)
        od = T("old the moment you paste it", 26, RED).next_to(ov, DOWN, buff=0.35)
        self.go(s, 3, FadeIn(od), rt=0.4)
        pv = T("every customer’s payments in one prompt", 26, RED).next_to(od, DOWN, buff=0.35)
        self.go(s, 4, FadeIn(pv), rt=0.4)
        wl = T("Well. Not the fix we wanted.", 30, VIOLET).move_to([3.2, -2.6, 0])
        self.go(s, 5, FadeIn(wl), rt=0.5)
        self.close(s)

        # 4 · A new hire with a phone
        s = "phone"; self.title(4, "A new hire with a phone")
        nh = node("New hire", VIOLET, w=2.4).shift(LEFT * 4.2 + UP * 1.5)
        self.go(s, 0, FadeIn(nh), rt=0.5)
        ex = node("phone + list of extensions", GOLD, w=4.4, h=0.7, size=24).next_to(nh, DOWN, buff=0.3)
        self.go(s, 1, FadeIn(ex), rt=0.5)
        cl = node("Colleague", BLUE, w=2.6).shift(RIGHT * 4.0 + UP * 1.5)
        ca = arrow(nh.get_right(), cl.get_left())
        call = T("“payment P-1003?”", 24, GOLD).next_to(ca, UP, buff=0.15)
        self.go(s, 2, FadeIn(cl), GrowArrow(ca), FadeIn(call), rt=0.7)
        rb = T("“failed: card expired”", 24, GREEN).next_to(ca, DOWN, buff=0.15)
        self.go(s, 3, FadeIn(rb, shift=LEFT * 0.3), rt=0.5)
        mh = T("map it, part by part", 24, DIM).shift(DOWN * 0.7)
        self.go(s, 4, FadeIn(mh), rt=0.4)
        mp = [("new hire = the model", 5), ("extensions = tool descriptions", 6), ("a call = a tool call", 7), ("colleague = your code", 8)]
        mv = VGroup(*[T(t, 26, VIOLET) for t, _ in mp]).arrange_in_grid(2, 2, buff=(0.9, 0.25)).shift(DOWN * 1.9)
        for k, (_, li) in enumerate(mp):
            self.go(s, li, FadeIn(mv[k]), rt=0.4)
        self.close(s)

        # 5 · Make a guess
        s = "guess"; self.title(5, "Make a guess")
        sm = T("same model · same question · now with one tool", 26, DIM).shift(UP * 2.6)
        md = node("The model", VIOLET, w=2.4).shift(LEFT * 4.4 + UP * 1.2)
        tl = node("get_payment_status", GOLD, w=3.6, h=0.7, size=24).next_to(md, DOWN, buff=0.3)
        self.go(s, 0, FadeIn(sm), FadeIn(md), FadeIn(tl), rt=0.6)
        q = T("Does the model answer now?", 32, VIOLET).shift(RIGHT * 2.2 + UP * 1.2)
        self.go(s, 1, FadeIn(q), rt=0.5)
        rq = node("Tool call: get_payment_status(P-1003)", GOLD, w=6.6, h=0.7, size=24).shift(RIGHT * 2.2 + UP * 0.1)
        nt = T("not yet: a request", 24, GOLD).next_to(rq, DOWN, buff=0.12)
        self.go(s, 2, FadeOut(q), FadeIn(rq, shift=RIGHT * 0.2), FadeIn(nt), rt=0.6)
        yc = node("Your code", BLUE, w=2.6, h=0.7, size=26).shift(LEFT * 3.2 + DOWN * 1.2)
        tm = node("Tool message: failed, card expired", GREEN, w=6.0, h=0.7, size=24).shift(RIGHT * 2.4 + DOWN * 1.2)
        self.go(s, 3, FadeIn(yc), FadeIn(tm, shift=RIGHT * 0.2), rt=0.6)
        an = node("P-1003 failed: the card expired.", GREEN, w=6.0, h=0.8, size=26).to_edge(DOWN, buff=0.5)
        self.go(s, 4, FadeIn(an), rt=0.5)
        self.close(s)

        # 6 · Name it
        s = "name"; self.title(6, "Name it")
        nm = T("Tool calling", 46, VIOLET).shift(UP * 2.3)
        self.go(s, 0, Write(nm), rt=0.7)
        r = VGroup()
        for k, (a_, b_, c_) in enumerate([("tool", "the function you describe: name · description · inputs", INK), ("tool call", "the request that the model writes", GOLD), ("tool message", "the result that goes back to the model", GREEN)]):
            y = 0.9 - 0.75 * k
            r.add(VGroup(T(f"<b>{a_}</b>", 30, c_).move_to([-3.6, y, 0], aligned_edge=RIGHT), T(b_, 28, INK).move_to([-3.2, y, 0], aligned_edge=LEFT)))
        for k in range(3):
            self.go(s, k + 1, FadeIn(r[k], shift=RIGHT * 0.2), rt=0.5)
        cn = T("The model calls nothing. It only asks.", 32, GOLD).to_edge(DOWN, buff=0.5)
        self.go(s, 4, FadeIn(cn), rt=0.5)
        self.close(s)

        # 7 · Where it breaks
        s = "limits"; self.title(7, "Where it breaks")
        h = T("Where does the picture break?", 32, INK).shift(UP * 2.5)
        self.go(s, 0, FadeIn(h), rt=0.5)
        r = rows([("1", "a new hire remembers the call · the model forgets when the task ends", INK), ("2", "the model can invent an id that looks real", RED),
                  ("3", "your code checks every input and every permission", GREEN), ("4", "a tool that moves money: a check in code, never in the prompt", GOLD)], size=25, buff=0.45).shift(DOWN * 0.2)
        for k in range(4):
            self.go(s, k + 1, FadeIn(r[k], shift=RIGHT * 0.2), rt=0.5)
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        h = T("Why did the assistant not look it up?", 34, INK).shift(UP * 2.4)
        self.go(s, 0, Write(h), rt=0.7)
        a = T("a model only writes text: it cannot look anything up", 28, RED).shift(UP * 1.2)
        self.go(s, 1, FadeIn(a), rt=0.5)
        b = T("with tool calling it asks · your code does the lookup", 28, GREEN).next_to(a, DOWN, buff=0.3)
        self.go(s, 2, FadeIn(b), rt=0.5)
        c = T("The model writes a request. Your code decides what runs.", 32, VIOLET).shift(DOWN * 0.9)
        self.go(s, 3, Write(c), rt=0.8)
        nx = T("Next: a model in a loop", 28, DIM).to_edge(DOWN, buff=0.5)
        self.go(s, 4, FadeIn(nx), rt=0.5)
        self.close(s)
