"""3Blue1Brown-style twin of "Pydantic at the boundary, and reading its errors" (pyd3-pydantic), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
Code from the lesson: a Payment model with Field rules (a pattern for payment_id, min_length for biller, gt=0 for a
Decimal amount) and status: Literal["settled", "pending", "failed"]; model_validate_json and model_dump_json; a payment
that breaks four rules gives 1 ValidationError with 4 errors (loc, type, msg); a fenced reply fails as invalid JSON at
character 1; after the fence is stripped, "Pending" gives a literal_error; the corrected reply passes.
render: TIMELINE=.../pyd3-pydantic.timeline.json manim -r 2560,1440 --fps 30 pyd3-pydantic.manim.py PydanticDoor"""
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
           ("≈", r"$\approx$"), ("…", r"\dots{}"), ("    ", r"\quad "), ("≤", r"$\leq$"), ("≥", r"$\geq$"), ("ˋ", r"\textasciigrave{}")]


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



def pycode(lines, size=24, color=INK):  # code lines that keep their indent
    g = VGroup(*[T("<tt>" + l.lstrip() + "</tt>", size, color) for l in lines]).arrange(DOWN, buff=0.14, aligned_edge=LEFT)
    cw = T("<tt>mmmmmmmmmm</tt>", size).width / 10
    for l, m in zip(lines, g):
        m.shift(RIGHT * cw * (len(l) - len(l.lstrip())))
    return g

def bars(vals, colors, labels, unit=1.0, w=1.1, buff=0.9, size=26):  # bars standing on one base line
    bs = VGroup(*[Rectangle(width=w, height=max(0.02, v * unit), stroke_width=0, fill_color=c, fill_opacity=0.85) for v, c in zip(vals, colors)])
    bs.arrange(RIGHT, buff=buff, aligned_edge=DOWN)
    ls = VGroup(*[T(l, size, c).next_to(b, DOWN, buff=0.2) for l, c, b in zip(labels, colors, bs)])
    return bs, ls


def person(color, r=0.28):
    h = Circle(radius=r, color=color, fill_opacity=0.3, stroke_width=3)
    b = Arc(radius=r * 1.6, start_angle=PI * 0.1, angle=PI * 0.8, color=color, stroke_width=3).next_to(h, DOWN, buff=0.08)
    return VGroup(h, b)




class PydanticDoor(Scene):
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
        # 1 · The question
        s = "ask"; self.title(1, "The question")
        l = node("a language model answers in JSON", VIOLET, w=5.6).shift(UP * 2.0)
        self.go(s, 0, FadeIn(l), rt=0.5)
        a = code(['ˋˋˋjson {"payment_id": "P-1004", ...} ˋˋˋ'], 24, RED).shift(UP * 0.8)
        b = code(['"status": "Pending"'], 26, RED).shift(DOWN * 0.1)
        self.go(s, 1, FadeIn(a), rt=0.4)
        self.mid(s, 1, 0.55, FadeIn(b), rt=0.4)
        t = T("trust nothing until it passes a check", 26, INK).shift(DOWN * 1.1)
        self.go(s, 2, FadeIn(t), rt=0.4)
        q = T("Exactly what went wrong, field by field?", 30, GOLD).to_edge(DOWN, buff=0.7)
        self.go(s, 3, Write(q), rt=0.7)
        self.close(s)

        # 2 · With Kotlin eyes
        s = "familiar"; self.title(2, "With Kotlin eyes")
        b, ar = chain(["JSON text", "Jackson: parses", "Bean Validation: checks"], [DIM, VIOLET, VIOLET], w=3.6, buff=0.5, size=24)
        VGroup(b, ar).shift(UP * 1.6)
        self.go(s, 0, LaggedStart(*[FadeIn(x) for x in b], lag_ratio=0.4), Create(ar), rt=1.0)
        p = T("Python: json.loads gives dicts, and checks nothing", 26, BLUE).shift(UP * 0.1)
        self.go(s, 1, FadeIn(p), rt=0.4)
        f = VGroup(*[node(f"f{i + 1}()", DIM, w=1.6, size=24) for i in range(3)]).arrange(RIGHT, buff=0.6).shift(DOWN * 1.3)
        fa = VGroup(*[arrow(f[i].get_right(), f[i + 1].get_left()) for i in range(2)])
        x = T("it fails here, far from the cause", 22, RED).next_to(f[2], DOWN, buff=0.2)
        self.go(s, 2, FadeIn(f), Create(fa), rt=0.6)
        self.play(f[2][0].animate.set_color(RED), FadeIn(x), run_time=0.4)
        self.close(s)

        # 3 · Map it
        s = "desk"; self.title(3, "Map it")
        dk = node("the receiving desk", BLUE, w=3.6).shift(UP * 1.5)
        dl = Rectangle(width=1.2, height=0.9, color=GOLD, fill_opacity=0.25).shift(LEFT * 4.6 + UP * 1.5)
        of = node("the order form", INK, w=2.8, size=24).shift(RIGHT * 4.2 + UP * 1.5)
        self.go(s, 0, FadeIn(dk), rt=0.4)
        self.go(s, 1, FadeIn(dl), FadeIn(of), Create(arrow(dl.get_right(), dk.get_left())), Create(arrow(of.get_left(), dk.get_right())), rt=0.6)
        fl = T("a bad delivery goes back with a list of every fault", 24, RED).shift(UP * 0.4)
        self.go(s, 2, FadeIn(fl), rt=0.4)
        mp = rows([("the desk = a Pydantic model", INK), ("the order form = fields and rules", INK), ("the list of faults = one ValidationError", INK)], 24, 0.2).shift(DOWN * 0.9)
        self.go(s, 3, LaggedStart(*[FadeIn(x) for x in mp], lag_ratio=0.5), rt=1.4)
        rp = code(['"84.20" → Decimal("84.20")'], 24, GREEN).to_edge(DOWN, buff=0.45)
        self.go(s, 4, FadeIn(rp), rt=0.5)
        self.close(s)

        # 4 · Name it
        s = "rules"; self.title(4, "Name it")
        c = pycode(["class Payment(BaseModel):", '    payment_id: str = Field(pattern=r"^P-\\d{4}$")', "    biller: str = Field(min_length=1)", "    amount: Decimal = Field(gt=0)", '    status: Literal["settled", "pending", "failed"]'], 24, BLUE).shift(UP * 0.8)
        self.go(s, 0, FadeIn(c[0]), rt=0.4)
        self.go(s, 1, FadeIn(c[1]), FadeIn(c[2]), FadeIn(c[3]), rt=0.6)
        self.go(s, 2, FadeIn(c[4]), rt=0.4)
        m = code(["Payment.model_validate_json(text)  # parse and check", "payment.model_dump_json()  # back to text"], 22, GREEN).shift(DOWN * 1.8)
        self.go(s, 3, FadeIn(m), rt=0.5)
        self.close(s)

        # 5 · Make a guess
        s = "errors"; self.title(5, "Make a guess")
        r = code(['{"payment_id": "1001", "biller": "",', ' "amount": -5, "status": "done"}'], 24, RED).shift(UP * 2.0)
        self.go(s, 0, FadeIn(r), rt=0.5)
        g = T("One error, or four?", 30, VIOLET).shift(UP * 0.8)
        self.go(s, 1, Write(g), rt=0.6)
        e = code(["1 ValidationError: 4 errors"], 28, GOLD).shift(UP * 0.8)
        self.go(s, 2, FadeOut(g), FadeIn(e), rt=0.5)
        pairs = [("payment_id", "string_pattern_mismatch"), ("biller", "string_too_short"), ("amount", "greater_than"), ("status", "literal_error")]
        t = VGroup()
        for i, (a, b) in enumerate(pairs):
            la = code([a], 22, INK).move_to([-2.4, -0.2 - i * 0.42, 0], aligned_edge=LEFT)
            lb = code([b], 22, GOLD).move_to([0.2, -0.2 - i * 0.42, 0], aligned_edge=LEFT)
            t.add(VGroup(la, lb))
        tl = T("loc · type · msg, for each fault", 24, INK).to_edge(DOWN, buff=0.5)
        self.go(s, 3, LaggedStart(*[FadeIn(x) for x in t], lag_ratio=0.3), FadeIn(tl), rt=1.0)
        self.close(s)

        # 6 · Make a guess
        s = "fence"; self.title(6, "Make a guess")
        a = code(['ˋˋˋjson {"payment_id": "P-1004", ..., "status": "Pending"} ˋˋˋ'], 22, INK).shift(UP * 2.0)
        self.go(s, 0, FadeIn(a), rt=0.5)
        e1 = T("invalid JSON at character 1", 26, RED).shift(UP * 1.0)
        self.go(s, 1, FadeIn(e1), rt=0.4)
        st = code(['text.strip().removeprefix("ˋˋˋjson").removesuffix("ˋˋˋ")'], 22, BLUE).shift(UP * 0.1)
        self.go(s, 2, FadeIn(st), rt=0.5)
        e2 = code(['literal_error: "Pending": not allowed'], 24, RED).shift(DOWN * 0.8)
        self.go(s, 3, FadeIn(e2), rt=0.5)
        ok = code(['send that line back → "pending" → it passes'], 24, GREEN).shift(DOWN * 1.8)
        self.go(s, 4, FadeIn(ok), rt=0.5)
        self.close(s)

        # 7 · Where it breaks
        s = "limits"; self.title(7, "Where it breaks")
        h = T("Where does the desk stop?", 30, GOLD).shift(UP * 2.4)
        self.go(s, 0, Write(h), rt=0.6)
        a = T("checks types and rules; never: did the payment really happen?", 24, INK).shift(UP * 1.1)
        self.go(s, 1, FadeIn(a), rt=0.4)
        b = T("a limit for one customer: your code", 26, VIOLET).shift(DOWN * 0.1)
        self.go(s, 2, FadeIn(b), rt=0.4)
        c = T("Check once, at the edge", 30, GREEN).shift(DOWN * 1.4)
        self.go(s, 3, FadeIn(c), rt=0.4)
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        q = T("Exactly what went wrong?", 30, GOLD).shift(UP * 2.3)
        self.go(s, 0, FadeIn(q), rt=0.5)
        r = rows([("one ValidationError lists every fault", BLUE), ("broken JSON: the same door", RED), ("check outside data once, at the boundary", GREEN)], 28, 0.35).shift(UP * 0.4)
        for i in range(3):
            self.go(s, i + 1, FadeIn(r[i]), rt=0.4)
        n = T("Next: Projects and tooling", 26, VIOLET).to_edge(DOWN, buff=0.7)
        self.go(s, 4, FadeIn(n), rt=0.4)
        self.close(s)
