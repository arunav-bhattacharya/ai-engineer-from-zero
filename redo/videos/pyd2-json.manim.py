"""3Blue1Brown-style twin of "From JSON to dicts to dataclasses, and back" (pyd2-json), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
Code from the lesson: a renamed key ("amount" to "total") read with get(..., 0) gives a $0.00 report; json.loads gives
dicts, lists and None; JSON has no date type; @dataclass(frozen=True) class Bill; Bill(**row) raises TypeError with the
key name; asdict and json.dumps go back; replace copies with one field changed; setting a field raises
FrozenInstanceError; a dataclass never checks values.
render: TIMELINE=.../pyd2-json.timeline.json manim -r 2560,1440 --fps 30 pyd2-json.manim.py JsonDataclass"""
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




class JsonDataclass(Scene):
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
        r = node("the report", GREEN, w=2.8).shift(LEFT * 4.0 + UP * 1.6)
        self.go(s, 0, FadeIn(r), rt=0.5)
        k = code(['"amount": 84.2  →  "total": 84.2'], 28, GOLD).shift(RIGHT * 1.4 + UP * 1.6)
        self.go(s, 1, FadeIn(k), rt=0.5)
        g = code(['b.get("amount", 0)'], 28, BLUE).shift(UP * 0.4)
        self.go(s, 2, FadeIn(g), rt=0.5)
        z = T("the report: $0.00 · no error anywhere", 28, RED).shift(DOWN * 0.8)
        self.go(s, 3, FadeIn(z), rt=0.5)
        q = T("How does the shape of a bill fail loudly?", 30, VIOLET).to_edge(DOWN, buff=0.7)
        self.go(s, 4, Write(q), rt=0.7)
        self.close(s)

        # 2 · With Kotlin eyes
        s = "familiar"; self.title(2, "With Kotlin eyes")
        k = T("Kotlin: a data class; a renamed field fails at the parse", 26, VIOLET).shift(UP * 1.8)
        self.go(s, 0, FadeIn(k), rt=0.5)
        p = code(["json.loads(text) → plain dicts"], 28, BLUE).shift(UP * 0.4)
        pl = T("no class · no list of fields", 24, INK).next_to(p, DOWN, buff=0.3)
        self.go(s, 1, FadeIn(p), FadeIn(pl), rt=0.6)
        d = T("a dict takes any key: a wrong key travels far", 28, RED).shift(DOWN * 1.6)
        self.go(s, 2, FadeIn(d), rt=0.5)
        self.close(s)

        # 3 · Make a guess
        s = "load"; self.title(3, "Make a guess")
        c = code(['rows = json.loads(Path("bills.json").read_text())'], 26).shift(UP * 2.2)
        self.go(s, 0, FadeIn(c), rt=0.5)
        m = rows([("objects → dicts · arrays → lists", INK), ("null → None", INK)], 26, 0.2).shift(UP * 0.9)
        self.go(s, 1, FadeIn(m), rt=0.5)
        g = code(['"due": "2026-11-05" → what type?'], 28, VIOLET).shift(DOWN * 0.4)
        self.go(s, 2, FadeIn(g), rt=0.5)
        a = code(["str"], 34, GREEN).shift(DOWN * 1.4)
        n = T("JSON has no date type; this form still sorts in order", 24, INK).shift(DOWN * 2.3)
        self.go(s, 3, FadeIn(a), FadeIn(n), rt=0.5)
        self.close(s)

        # 4 · Map it
        s = "form"; self.title(4, "Map it")
        notes = VGroup(*[Square(1.0, color=GOLD, fill_opacity=0.3).rotate(a) for a in (0.1, -0.08, 0.05)]).arrange(RIGHT, buff=0.15).shift(LEFT * 3.6 + UP * 1.0)
        nl = T("sticky notes: any words", 22, GOLD).next_to(notes, DOWN, buff=0.25)
        fm = VGroup(Rectangle(width=3.2, height=2.2, color=INK, fill_opacity=0.04), *[VGroup(T(t, 18, DIM), Rectangle(width=1.8, height=0.4, color=BLUE)).arrange(RIGHT, buff=0.15) for t in ("id", "amount", "status")])
        fm[1:].arrange(DOWN, buff=0.15, aligned_edge=RIGHT).move_to(fm[0])
        fm.shift(RIGHT * 3.4 + UP * 1.0)
        fl = T("a printed form: one box per field", 22, BLUE).next_to(fm, DOWN, buff=0.25)
        self.go(s, 1, FadeIn(notes), FadeIn(nl), rt=0.5)
        self.mid(s, 1, 0.5, FadeIn(fm), FadeIn(fl), rt=0.5)
        mp = T("sticky notes = dicts · the printed form = a dataclass · each box = a field", 22, INK).shift(DOWN * 1.4)
        self.go(s, 2, FadeIn(mp), rt=0.5)
        r = T("A box it does not have: refused at once", 28, RED).shift(DOWN * 2.4)
        self.go(s, 3, FadeIn(r), rt=0.5)
        self.close(s)

        # 5 · Name it
        s = "name"; self.title(5, "Name it")
        c = pycode(["@dataclass(frozen=True)", "class Bill:", "    id: str", "    amount: float", "    status: str"], 28, BLUE).shift(LEFT * 3.0 + UP * 0.8)
        self.go(s, 0, FadeIn(c), rt=0.6)
        w = code(["writes __init__, __repr__, __eq__"], 22, INK).shift(RIGHT * 3.0 + UP * 1.6)
        self.go(s, 1, FadeIn(w), rt=0.4)
        f = T("frozen: read only, like val", 24, GREEN).next_to(w, DOWN, buff=0.4)
        self.go(s, 2, FadeIn(f), rt=0.4)
        u = code(["Bill(**row) → TypeError"], 28, RED).shift(DOWN * 1.4)
        e = code(["unexpected keyword argument 'total'"], 24, RED).next_to(u, DOWN, buff=0.25)
        self.go(s, 3, FadeIn(u), rt=0.4)
        self.mid(s, 3, 0.6, FadeIn(e), rt=0.4)
        self.close(s)

        # 6 · Make a guess
        s = "back"; self.title(6, "Make a guess")
        b, ar = chain(["Bill", "asdict(bill)", "json.dumps(...)"], [BLUE, VIOLET, GOLD], w=3.0, buff=0.6, size=24)
        VGroup(b, ar).shift(UP * 1.8)
        self.go(s, 0, LaggedStart(*[FadeIn(x) for x in b], lag_ratio=0.4), Create(ar), rt=1.0)
        r = code(['replace(bill, status="paid") → a copy'], 26, GREEN).shift(UP * 0.5)
        self.go(s, 1, FadeIn(r), rt=0.4)
        g = code(['bill.status = "paid" → ?'], 28, VIOLET).shift(DOWN * 0.7)
        self.go(s, 2, FadeIn(g), rt=0.4)
        a = code(["FrozenInstanceError"], 30, RED).shift(DOWN * 1.7)
        a2 = T("the bill stays as it was", 24, INK).next_to(a, DOWN, buff=0.2)
        self.go(s, 3, FadeIn(a), FadeIn(a2), rt=0.5)
        self.close(s)

        # 7 · Where it breaks
        s = "limits"; self.title(7, "Where it breaks")
        h = T("Where does the form break?", 30, GOLD).shift(UP * 2.4)
        self.go(s, 0, Write(h), rt=0.6)
        a = T("checks the names of the boxes; never the values inside", 26, INK).shift(UP * 1.2)
        self.go(s, 1, FadeIn(a), rt=0.5)
        c = code(['Bill(id="B-107", amount="oops", status="due")  # accepted'], 24, RED).shift(UP * 0.0)
        self.go(s, 2, FadeIn(c), rt=0.5)
        t = T("trusted data: a dataclass · the edges: checks", 28, GREEN).shift(DOWN * 1.4)
        self.go(s, 3, FadeIn(t), rt=0.5)
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        q = T("How does the shape of a bill fail loudly?", 30, GOLD).shift(UP * 2.3)
        self.go(s, 0, FadeIn(q), rt=0.5)
        b, ar = chain(["JSON", "dicts", "Bill: a frozen dataclass"], [DIM, GOLD, BLUE], w=3.4, buff=0.6, size=24)
        VGroup(b, ar).shift(UP * 0.8)
        self.go(s, 1, LaggedStart(*[FadeIn(x) for x in b], lag_ratio=0.4), Create(ar), rt=1.0)
        e = T("a renamed key: TypeError, at once, its name in the error", 26, RED).shift(DOWN * 0.6)
        self.go(s, 2, FadeIn(e), rt=0.5)
        n = T("Next: Types and validation", 28, VIOLET).to_edge(DOWN, buff=0.7)
        self.go(s, 3, FadeIn(n), rt=0.4)
        self.close(s)
