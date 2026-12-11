"""3Blue1Brown-style twin of "What a schema cannot check" (w03d4-gaps), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
Four cases reach your code after messages.parse: a refusal (200, stop_reason refusal), truncation (ValidationError raised from
the call), casing drift ("Fraud"), and a wrong value that passes the schema (stolen card, urgent: false). The dispute notes are
fake. The analogy is a neat form checked by a clerk.
render: TIMELINE=.../w03d4-gaps.timeline.json manim -r 2560,1440 --fps 30 w03d4-gaps.manim.py SchemaGaps"""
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


def chain(labels, colors, w=2.6, buff=0.8):
    boxes = VGroup(*[node(t, c, w=w) for t, c in zip(labels, colors)]).arrange(RIGHT, buff=buff)
    arrows = VGroup(*[Arrow(boxes[i].get_right(), boxes[i + 1].get_left(), buff=0.06, stroke_width=3, color=DIM,
                            max_tip_length_to_length_ratio=0.3) for i in range(len(boxes) - 1)])
    return boxes, arrows

def arr(a, b, color=DIM, buff=0.1, sw=3):
    return Arrow(a.get_right(), b.get_left(), buff=buff, stroke_width=sw, color=color, max_tip_length_to_length_ratio=0.25)


def darr(a, b, color=DIM, buff=0.1, sw=3):
    return Arrow(a.get_bottom(), b.get_top(), buff=buff, stroke_width=sw, color=color, max_tip_length_to_length_ratio=0.25)


def card(head, lines, color, w=4.2, size=26, hsize=30):
    body = VGroup(T(f"<b>{head}</b>", hsize, color), *[T(l, size, INK) for l in lines]).arrange(DOWN, buff=0.16)
    box = RoundedRectangle(corner_radius=0.18, width=max(w, body.width + 0.5), height=body.height + 0.5, stroke_color=color,
                           stroke_width=3, fill_color=color, fill_opacity=0.10)
    return VGroup(box, body.move_to(box))


def numbered(items, size=30, buff=0.45, ncolor=GOLD):
    return VGroup(*[VGroup(T(f"<b>{n + 1}</b>", size + 2, ncolor), T(t, size, c)).arrange(RIGHT, buff=0.35)
                    for n, (t, c) in enumerate(items)]).arrange(DOWN, buff=buff, aligned_edge=LEFT)


def toks(pieces, color, size=26, h=0.6, pad=0.25, buff=0.08):
    out = VGroup()
    for p in pieces:
        t = Tex(p[1:], font_size=size, color=INK) if p.startswith("!") else (T(p, size) if p else T(" ", size))
        w = max(0.45, t.width + pad)
        box = Rectangle(width=w, height=h, stroke_color=color, stroke_width=2.5, fill_color=color, fill_opacity=0.18)
        out.add(VGroup(box, t.move_to(box)))
    return out.arrange(RIGHT, buff=buff)


def barchart(vals, labels, colors, unit=1.0, w=1.1, buff=0.9, size=26):
    bars = VGroup(*[Rectangle(width=w, height=max(0.02, v * unit), stroke_width=0, fill_color=c, fill_opacity=0.85)
                    for v, c in zip(vals, colors)]).arrange(RIGHT, buff=buff, aligned_edge=DOWN)
    labs = VGroup(*[T(l, size, INK).next_to(b, DOWN, buff=0.2) for l, b in zip(labels, bars)])
    return bars, labs


def strike(m, color=RED):
    return Line(m.get_left() + LEFT * 0.1, m.get_right() + RIGHT * 0.1, color=color, stroke_width=5)



def code(lines, size=22, w=None, color=DIM):
    """monospace lines in a box; a line is text or (text, color)"""
    ls = [(l, INK) if isinstance(l, str) else l for l in lines]
    body = VGroup(*[T(f"<tt>{t.lstrip(' ')}</tt>", size, c) for t, c in ls]).arrange(DOWN, aligned_edge=LEFT, buff=0.14)
    cw = T("<tt>" + "M" * 20 + "</tt>", size).width / 20  # monospace: one character
    for (t, _), m in zip(ls, body):
        m.shift(RIGHT * cw * (len(t) - len(t.lstrip(' '))))
    box = RoundedRectangle(corner_radius=0.12, width=max(w or 0, body.width + 0.5), height=body.height + 0.4, stroke_color=color,
                           stroke_width=2, fill_color=INK, fill_opacity=0.04)
    return VGroup(box, body.move_to(box))


def maprows(pairs, size=24, buff=0.6, ca=GOLD, cb=BLUE, cols=None):
    rows = VGroup(*[VGroup(T(x, size, ca), MathTex(r"\rightarrow", color=DIM), T(y, size, cb)).arrange(RIGHT, buff=0.22) for x, y in pairs])
    if cols:
        return rows.arrange_in_grid(cols=cols, buff=(buff, 0.25), col_alignments="l" * cols)
    return rows.arrange(RIGHT, buff=buff)
class SchemaGaps(Scene):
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
        # 1 · A typed object from a note
        s = "ask"; self.title(1, "A typed object from a note")
        nt = card("Dispute notes (fake)", ["“I was charged twice for May.”", "“My card was stolen and used.”"], GOLD, w=4.6, size=20, hsize=24).shift(LEFT * 4.2 + UP * 0.6)
        mp = node("messages.parse", VIOLET, w=3.0, size=24).shift(UP * 0.6)
        ob = code(['category: "fraud"', "urgent: true", 'summary: "..."'], size=22).shift(RIGHT * 4.4 + UP * 0.6)
        self.go(s, 0, FadeIn(nt), rt=0.5)
        self.mid(s, 0, 0.5, FadeIn(mp), Create(arr(nt, mp)), rt=0.5)
        ol = T("A typed object", 22, GREEN).next_to(ob, UP, buff=0.2)
        q = T("Is the object right now? Pause, and make a guess.", 26, VIOLET).to_edge(DOWN, buff=0.6)
        self.go(s, 1, FadeIn(ob), FadeIn(ol), Create(arr(mp, ob)), rt=0.6)
        self.mid(s, 1, 0.55, FadeIn(q), rt=0.4)
        self.close(s)

        # 2 · Only the shape
        s = "shape"; self.title(2, "Only the shape")
        c = code(["additionalProperties: false"], size=28).shift(UP * 1.6)
        g = T("the shape: guaranteed", 26, GREEN).next_to(c, DOWN, buff=0.25)
        self.go(s, 0, FadeIn(c), FadeIn(g), rt=0.6)
        f = T("A schema fixes the shape, and only the shape", 28, GOLD).shift(DOWN * 0.4)
        n4 = VGroup(*[node(x, RED, w=2.6, h=0.7, size=22) for x in ["refusal", "truncation", "casing drift", "a wrong value"]]).arrange(RIGHT, buff=0.3).shift(DOWN * 1.6)
        self.go(s, 1, FadeIn(f), rt=0.4)
        self.mid(s, 1, 0.45, LaggedStart(*[FadeIn(x) for x in n4], lag_ratio=0.2), rt=0.8)
        self.close(s)

        # 3 · One: a refusal
        s = "refusal"; self.title(3, "One: a refusal")
        a = T("HTTP 200", 32, GREEN).shift(UP * 1.4 + LEFT * 2.4)
        b = code(['stop_reason: "refusal"'], size=28).shift(UP * 1.4 + RIGHT * 2.4)
        self.go(s, 0, FadeIn(a), FadeIn(b), rt=0.6)
        p = VGroup(T("you still pay for it", 26, GOLD), T("the text can miss the schema", 26, RED)).arrange(DOWN, buff=0.2).shift(DOWN * 0.6)
        self.go(s, 1, FadeIn(p), rt=0.5)
        self.close(s)

        # 4 · Two: truncation
        s = "trunc"; self.title(4, "Two: truncation")
        c = code(["max_tokens=40"], size=28).shift(UP * 2.0)
        js = code([('{"category": "fraud", "summ', RED)], size=26).shift(UP * 0.8)
        self.go(s, 0, FadeIn(c), rt=0.4)
        self.mid(s, 0, 0.4, FadeIn(js), rt=0.5)
        ve = VGroup(T("<tt>ValidationError</tt> from the call itself", 26, RED), T("raised before you see stop_reason", 22, DIM)).arrange(DOWN, buff=0.12).shift(DOWN * 0.6)
        self.go(s, 1, FadeIn(ve), rt=0.6)
        fx = T("catch it; the fix is a bigger budget, because the hidden thinking shares it", 24, GREEN).to_edge(DOWN, buff=0.6)
        self.go(s, 2, FadeIn(fx), rt=0.5)
        self.close(s)

        # 5 · Three: casing drift
        s = "casing"; self.title(5, "Three: casing drift")
        lt = code(['Literal["fraud", ...]'], size=26).shift(UP * 1.8)
        f1 = T('<tt>"Fraud"</tt>', 32, RED).shift(LEFT * 3.8 + UP * 0.2)
        self.go(s, 0, FadeIn(lt), FadeIn(f1), rt=0.6)
        self.mid(s, 0, 0.6, Create(strike(f1)), rt=0.4)
        vd = node("a validator: lowercase", VIOLET, w=3.8, size=24).shift(UP * 0.2 + RIGHT * 0.6)
        f2 = T('<tt>"fraud"</tt>: passes', 28, GREEN).shift(DOWN * 1.4 + RIGHT * 0.6)
        self.go(s, 1, FadeIn(vd), Create(arr(f1, vd, buff=0.4)), rt=0.5)
        self.mid(s, 1, 0.5, FadeIn(f2), rt=0.4)
        self.close(s)

        # 6 · Four: a wrong value
        s = "wrong"; self.title(6, "Four: a wrong value")
        nt = T("“my card was stolen and used”", 28, GOLD).shift(UP * 2.0)
        self.go(s, 0, FadeIn(nt), rt=0.5)
        ob = code([("urgent: false", RED)], size=30).shift(UP * 0.6)
        pp = T("The shape is perfect. The value is wrong.", 26, RED).next_to(ob, DOWN, buff=0.3)
        self.go(s, 1, FadeIn(ob), FadeIn(pp), rt=0.6)
        rl = code([("if \"stolen\" in note: urgent = True", GREEN)], size=26).shift(DOWN * 1.2)
        w = T("No schema can catch it. The code rule wins.", 26, GREEN).to_edge(DOWN, buff=0.5)
        self.go(s, 2, FadeIn(rl), rt=0.5)
        self.mid(s, 2, 0.5, FadeIn(w), rt=0.4)
        self.close(s)

        # 7 · A neat form
        s = "forged"; self.title(7, "A neat form")
        frm = VGroup(Rectangle(width=3.2, height=3.0, stroke_color=INK, fill_color=INK, fill_opacity=0.05),
                     VGroup(*[VGroup(T(k, 20, DIM), Rectangle(width=1.4, height=0.4, stroke_color=DIM)).arrange(RIGHT, buff=0.2) for k in ["name", "date", "amount"]]).arrange(DOWN, buff=0.35, aligned_edge=RIGHT)).arrange(ORIGIN).shift(LEFT * 4.0 + UP * 0.3)
        gs = T("a guess", 18, GOLD).move_to(frm[1][2][1])
        self.go(s, 0, FadeIn(frm), FadeIn(gs), rt=0.6)
        ck = VGroup(T("the right kind of thing? yes", 24, GREEN), T("true? the clerk cannot know", 24, RED)).arrange(DOWN, buff=0.25, aligned_edge=LEFT).shift(RIGHT * 1.6 + UP * 0.8)
        self.go(s, 1, FadeIn(ck[0]), rt=0.4)
        self.mid(s, 1, 0.55, FadeIn(ck[1]), rt=0.4)
        mp = maprows([("a neat form", "a valid object"), ("the clerk", "the schema"), ("the truth of each value", "your job, in code")], size=22, buff=0.45).to_edge(DOWN, buff=0.6)
        for i in range(3):
            self.mid(s, 2, 0.15 + 0.25 * i, FadeIn(mp[i], shift=UP * 0.15), rt=0.4)
        self.close(s)

        # 8 · Your code checks the values
        s = "rules"; self.title(8, "Your code checks the values")
        h = T("Treat it like any other untrusted input", 30, INK).shift(UP * 2.4)
        self.go(s, 0, Write(h), rt=0.7)
        rows = VGroup(T("amount above zero", 26, GREEN), T("date not in the past", 26, GREEN), T("the account exists", 26, GREEN)).arrange(RIGHT, buff=0.8).shift(UP * 1.0)
        for i in range(3):
            self.mid(s, 1, 0.1 + 0.25 * i, FadeIn(rows[i]), rt=0.4)
        lg = card("Log both", ["raw text + parsed object: debug later"], BLUE, w=5.2, size=22, hsize=26).shift(DOWN * 0.5)
        self.go(s, 2, FadeIn(lg), rt=0.5)
        mm = T("Money moves only with a rule or a human check", 26, RED).to_edge(DOWN, buff=0.6)
        self.go(s, 3, FadeIn(mm), rt=0.4)
        self.close(s)

        # 9 · The moral
        s = "moral"; self.title(9, "The moral")
        a = card("The schema", ["checks the shape, never the truth"], VIOLET, w=5.0)
        b = card("Your code", ["checks the values"], GREEN, w=5.0)
        VGroup(a, b).arrange(RIGHT, buff=0.7)
        self.go(s, 0, FadeIn(a), rt=0.5)
        self.go(s, 1, FadeIn(b), rt=0.4)
        self.close(s)
