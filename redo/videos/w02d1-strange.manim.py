"""3Blue1Brown-style twin of "Why tokens explain strange answers" (w02d1-strange), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
Facts: "idempotency" is 11 letters and 3 pieces ( id / empot / ency ); it has 2 e's. In GPT-2, "127" is 1 token and
"677" is " 6" + "77". " Payment" is ID 26873 and " payment" is ID 9277. OpenAI keeps API abuse-monitoring logs up to 30 days.
render: TIMELINE=.../w02d1-strange.timeline.json manim -r 2560,1440 --fps 30 w02d1-strange.manim.py StrangeAnswers"""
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

class StrangeAnswers(Scene):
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
        # 1 · A question for a child
        s = "ask"; self.title(1, "A question for a child")
        cust = node("Customer", GOLD, w=2.6).shift(LEFT * 4.6 + UP * 0.2)
        bot = node("PayRiver bot", BLUE, w=3.0).shift(UP * 0.2)
        mdl = node("The model", VIOLET, w=2.6).shift(RIGHT * 4.6 + UP * 0.2)
        q = T("How many times does e appear in idempotency?", 32, INK).shift(UP * 2.2)
        self.go(s, 0, FadeIn(cust), FadeIn(bot), FadeIn(mdl), Create(arr(cust, bot)), Create(arr(bot, mdl)), rt=0.9)
        self.mid(s, 0, 0.3, Write(q), rt=1.0)
        a1 = T("``3 times.''", 32, RED).shift(LEFT * 2.0 + DOWN * 1.3)
        a2 = T("``2 times.''", 32, GREEN).shift(RIGHT * 2.0 + DOWN * 1.3)
        both = T("two runs, two answers, both sure", 28, DIM).shift(DOWN * 2.0)
        self.go(s, 1, FadeIn(a1, shift=UP * 0.2), rt=0.5)
        self.mid(s, 1, 0.45, FadeIn(a2, shift=UP * 0.2), FadeIn(both), rt=0.6)
        w = T("Paragraphs about late fees, but a miss on a question for a child. Why?", 28, GOLD).to_edge(DOWN, buff=0.5)
        self.go(s, 2, Write(w), rt=1.0)
        self.close(s)

        # 2 · Pieces, not letters
        s = "pieces"; self.title(2, "Pieces, not letters")
        h = T("The model sees pieces, never single letters", 34, INK).shift(UP * 2.4)
        self.go(s, 0, Write(h), rt=0.9)
        lets = toks(list("idempotency"), GOLD, size=32, h=0.75, pad=0.2, buff=0.06).shift(UP * 1.0)
        pcs = toks(["id", "empot", "ency"], VIOLET, size=32, h=0.75, pad=0.5, buff=0.12).shift(DOWN * 0.6)
        ly = T("you: 11 letters", 28, GOLD).next_to(lets, LEFT, buff=0.4)
        lm = T("the model: 3 pieces", 28, VIOLET).next_to(pcs, LEFT, buff=0.4)
        self.go(s, 1, LaggedStart(*[FadeIn(x) for x in lets], lag_ratio=0.08), FadeIn(ly), rt=1.0)
        self.mid(s, 1, 0.5, TransformFromCopy(lets, pcs), FadeIn(lm), rt=1.0)
        e1 = VGroup(lets[2], lets[7])
        self.go(s, 2, *[Indicate(x, color=RED) for x in e1], rt=0.8)
        py = T("one line of Python: 2, every time", 30, GREEN).shift(DOWN * 1.9)
        code = Tex(r"\texttt{\small \textquotesingle idempotency\textquotesingle.count(\textquotesingle e\textquotesingle)}", font_size=32, color=BLUE).next_to(py, DOWN, buff=0.25)
        gs = T("the model: a guess", 30, RED).to_edge(DOWN, buff=0.3)
        self.mid(s, 2, 0.35, FadeIn(py), FadeIn(code), rt=0.6)
        self.mid(s, 2, 0.75, FadeIn(gs), rt=0.5)
        self.close(s)

        # 3 · A phone number in chunks
        s = "phone"; self.title(3, "A phone number in chunks")
        h = T("A phone number: three chunks, not ten digits", 34, INK).shift(UP * 2.4)
        self.go(s, 0, Write(h), rt=0.9)
        ch = toks(["555", "123", "4567"], GREEN, size=40, h=0.9, pad=0.6, buff=0.2).shift(UP * 0.7)
        self.mid(s, 0, 0.4, LaggedStart(*[FadeIn(x, shift=DOWN * 0.2) for x in ch], lag_ratio=0.3), rt=0.9)
        q = T("What is the seventh digit?", 32, VIOLET).next_to(ch, DOWN, buff=0.5)
        self.go(s, 1, FadeIn(q), Indicate(ch[2], color=GOLD), rt=0.8)
        op = toks(["4", "5", "6", "7"], GOLD, size=40, h=0.9, pad=0.35, buff=0.08).move_to(ch[2]).shift(DOWN * 2.3)
        un = T("unpack the chunk, count along: 4", 28, GOLD).next_to(op, DOWN, buff=0.3)
        self.mid(s, 1, 0.45, TransformFromCopy(ch[2], op), rt=0.8)
        self.mid(s, 1, 0.7, FadeIn(un), Indicate(op[0], color=RED), rt=0.6)
        m = VGroup(T("a chunk = a token", 30, VIOLET), T("a digit inside = a letter inside a token", 30, VIOLET)).arrange(DOWN, buff=0.2)
        self.go(s, 2, FadeOut(q), FadeOut(op), FadeOut(un), rt=0.4)
        m.next_to(ch, DOWN, buff=0.6)
        self.play(FadeIn(m), run_time=0.6)
        br = VGroup(T("you can unpack a chunk", 30, GREEN), T("a model cannot open a token", 30, RED)).arrange(RIGHT, buff=1.0).to_edge(DOWN, buff=0.6)
        self.go(s, 3, FadeIn(br[0]), rt=0.5)
        self.mid(s, 3, 0.35, FadeIn(br[1]), rt=0.5)
        self.close(s)

        # 4 · Make a guess
        s = "guess"; self.title(4, "Make a guess")
        h = T("Which go wrong for the same reason?", 36, INK).shift(UP * 2.3)
        tasks = VGroup(*[node(x, BLUE, w=3.8, h=1.0, size=28) for x in ["Count the letters", "Reverse a string", "Spell a word backward"]]).arrange(RIGHT, buff=0.4).shift(UP * 0.4)
        self.go(s, 0, Write(h), rt=0.8)
        self.mid(s, 0, 0.3, LaggedStart(*[FadeIn(t, shift=UP * 0.2) for t in tasks], lag_ratio=0.3), rt=1.2)
        g = T("Pause, and make a guess.", 32, VIOLET).shift(DOWN * 1.3)
        self.mid(s, 0, 0.85, FadeIn(g), rt=0.5)
        ok = VGroup(*[Tex(r"\checkmark", font_size=48, color=GREEN).next_to(t, DOWN, buff=0.25) for t in tasks])
        a = T("All three: each needs single letters", 34, GREEN).shift(DOWN * 1.9)
        self.go(s, 1, FadeOut(g), FadeIn(ok), *[t[0].animate.set_stroke(GREEN) for t in tasks], Write(a), rt=0.9)
        self.close(s)

        # 5 · Numbers split unevenly
        s = "numbers"; self.title(5, "Numbers split unevenly")
        h = T("In GPT-2", 32, DIM).shift(UP * 2.4)
        t1 = toks(["127"], GREEN, size=36, h=0.8, pad=0.5); l1 = T("1 token", 28, GREEN)
        t2 = toks([r"!\textvisiblespace 6", "77"], RED, size=36, h=0.8, pad=0.5); l2 = T("2 tokens", 28, RED)
        r1 = VGroup(t1, l1).arrange(RIGHT, buff=0.4); r2 = VGroup(t2, l2).arrange(RIGHT, buff=0.4)
        VGroup(r1, r2).arrange(RIGHT, buff=1.6).shift(UP * 1.3)
        self.go(s, 0, FadeIn(h), FadeIn(r1), rt=0.7)
        self.go(s, 1, FadeIn(r2), rt=0.7)
        cd = VGroup(node("A test card number", INK, w=3.6), node("Your code: check digits", GREEN, w=4.2)).arrange(RIGHT, buff=1.0).shift(DOWN * 0.2)
        ca = arr(cd[0], cd[1])
        rule = T("digit math, checksums: in code, never in the model", 28, GREEN).next_to(cd, DOWN, buff=0.35)
        self.go(s, 2, FadeIn(cd), Create(ca), rt=0.8)
        self.mid(s, 2, 0.45, FadeIn(rule), rt=0.5)
        p1 = VGroup(Tex(r"``\textvisiblespace Payment''", font_size=28, color=INK), T("ID 26873", 28, BLUE)).arrange(RIGHT, buff=0.3)
        p2 = VGroup(Tex(r"``\textvisiblespace payment''", font_size=28, color=INK), T("ID 9277", 28, BLUE)).arrange(RIGHT, buff=0.3)
        pp = VGroup(p1, p2).arrange(RIGHT, buff=1.2).shift(DOWN * 2.2)
        cap = T("a capital or a space: a different piece", 26, GOLD).next_to(pp, DOWN, buff=0.25)
        self.go(s, 3, FadeIn(pp), rt=0.6)
        self.mid(s, 3, 0.4, FadeIn(cap), rt=0.5)
        self.close(s)

        # 6 · One word, two meanings
        s = "two"; self.title(6, "One word, two meanings")
        h = T("One word, two meanings: tokenization", 36, INK).shift(UP * 2.4)
        self.go(s, 0, Write(h), rt=0.8)
        lp = T("In payments", 30, GOLD).shift(LEFT * 3.5 + UP * 1.4)
        c = node("A card number", INK, w=3.2).next_to(lp, DOWN, buff=0.4)
        v = node("A secure vault: the real number", GREEN, w=5.0, size=24).next_to(c, DOWN, buff=0.7)
        st = node("A stand-in value", GOLD, w=3.2).next_to(v, DOWN, buff=0.4)
        a1 = darr(c, v)
        self.go(s, 1, FadeIn(lp), FadeIn(c), rt=0.5)
        self.mid(s, 1, 0.3, Create(a1), FadeIn(v), rt=0.6)
        self.mid(s, 1, 0.6, FadeIn(st), rt=0.5)
        rp = T("In LLMs", 30, VIOLET).shift(RIGHT * 3.5 + UP * 1.4)
        tx = node("Text", INK, w=2.4).next_to(rp, DOWN, buff=0.4)
        tk = node("Tokenizer", VIOLET, w=3.2).next_to(tx, DOWN, buff=0.7)
        pc = toks(["Pie", "ces"], VIOLET, size=28, h=0.7).next_to(tk, DOWN, buff=0.4)
        self.go(s, 2, FadeIn(rp), FadeIn(tx), Create(darr(tx, tk)), FadeIn(tk), rt=0.7)
        self.mid(s, 2, 0.35, FadeIn(pc), rt=0.5)
        un = T("two unrelated ideas", 30, RED).to_edge(DOWN, buff=0.35)
        self.mid(s, 2, 0.65, FadeIn(un), rt=0.5)
        self.close(s)

        # 7 · A token protects nothing
        s = "mask"; self.title(7, "A token protects nothing")
        h = T("An LLM token gives no protection", 34, RED).shift(UP * 2.4)
        self.go(s, 0, Write(h), rt=0.8)
        cn = node("A test card number", INK, w=3.6).shift(LEFT * 4.4 + UP * 0.9)
        pcs = toks([""] * 12, VIOLET, h=0.55, pad=0.0, buff=0.06).shift(RIGHT * 1.2 + UP * 0.9)
        lab = T("12 pieces, up to 3 digits each", 24, DIM).next_to(pcs, UP, buff=0.2)
        still = T("still a card number", 28, RED).next_to(pcs, DOWN, buff=0.25)
        self.mid(s, 0, 0.3, FadeIn(cn), Create(Arrow(cn.get_right(), pcs.get_left(), buff=0.15, color=DIM, stroke_width=3)), LaggedStart(*[FadeIn(x) for x in pcs], lag_ratio=0.05), FadeIn(lab), rt=1.0)
        self.mid(s, 0, 0.65, FadeIn(still), rt=0.5)
        lg = node("Logs of the provider", GOLD, w=4.0).shift(DOWN * 1.2)
        lt = T("OpenAI, for example: abuse-monitoring logs, up to 30 days", 26, GOLD).next_to(lg, DOWN, buff=0.25)
        self.go(s, 1, FadeIn(lg), Create(Arrow(pcs.get_bottom() + DOWN * 0.5, lg.get_top(), buff=0.1, color=DIM, stroke_width=3)), rt=0.7)
        self.mid(s, 1, 0.4, FadeIn(lt), rt=0.5)
        mk = T("mask card numbers before any model call", 32, GREEN).to_edge(DOWN, buff=0.4)
        self.go(s, 2, Write(mk), rt=0.8)
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        q = T("A model that writes essays misses a question for a child:", 30, INK).shift(UP * 2.4)
        q2 = T("it sees pieces, not letters", 36, VIOLET).next_to(q, DOWN, buff=0.3)
        self.go(s, 0, Write(q), rt=0.9)
        self.mid(s, 0, 0.5, FadeIn(q2), rt=0.5)
        c1 = card("Exact work in code", ["letter counts, digits, checksums"], GREEN, w=5.6)
        c2 = card("Mask before you send", ["an LLM token protects nothing"], RED, w=5.6)
        VGroup(c1, c2).arrange(RIGHT, buff=0.5).shift(DOWN * 0.6)
        self.go(s, 1, FadeIn(c1, shift=UP * 0.2), rt=0.6)
        self.go(s, 2, FadeIn(c2, shift=UP * 0.2), rt=0.6)
        n = T("Next: Next-token prediction and temperature", 28, GOLD).to_edge(DOWN, buff=0.5)
        self.go(s, 3, FadeIn(n), rt=0.5)
        self.close(s)
