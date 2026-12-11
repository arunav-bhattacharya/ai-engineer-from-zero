"""3Blue1Brown-style twin of "Batch: half price for work that can wait" (w03d6-batch), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
Batch APIs: many requests in one job, each with a custom_id, within 24 hours at half price; results come back in any order.
Claude: up to 100,000 requests or 256 MB; caching stacks (hits 30% to 98%). OpenAI: JSONL, up to 50,000 or 200 MB.
render: TIMELINE=.../w03d6-batch.timeline.json manim -r 2560,1440 --fps 30 w03d6-batch.manim.py BatchHalf"""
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
def shirt(tag, color=BLUE):
    body = Polygon([-0.35, 0.3, 0], [-0.15, 0.4, 0], [0.15, 0.4, 0], [0.35, 0.3, 0], [0.3, 0.1, 0], [0.2, 0.15, 0], [0.2, -0.35, 0], [-0.2, -0.35, 0], [-0.2, 0.15, 0], [-0.3, 0.1, 0],
                   stroke_color=color, stroke_width=2, fill_color=color, fill_opacity=0.25)
    return VGroup(body, T(tag, 16, GOLD).move_to(body.get_center() + DOWN * 0.08))


class BatchHalf(Scene):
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
        # 1 · Work that can wait
        s = "ask"; self.title(1, "Work that can wait")
        dn = node("Dispute notes of the day", GOLD, w=4.4, size=26).shift(UP * 1.4)
        ov = T("No person waits for these labels: made overnight", 24, DIM).next_to(dn, DOWN, buff=0.3)
        self.go(s, 0, FadeIn(dn), FadeIn(ov), rt=0.6)
        q = T("The same price as a live chat? Pause, and make a guess.", 26, VIOLET).shift(DOWN * 1.2)
        self.go(s, 1, Write(q), rt=0.8)
        self.close(s)

        # 2 · Like a settlement file
        s = "file"; self.title(2, "Like a settlement file")
        h = T("Both providers offer a batch API: like a settlement file", 28, INK).shift(UP * 2.4)
        self.go(s, 0, Write(h), rt=0.8)
        rq = VGroup(*[code([(f"custom_id: note-{i + 1}", GOLD)], size=18) for i in range(4)]).arrange(DOWN, buff=0.12)
        job = VGroup(SurroundingRectangle(rq, buff=0.25, color=BLUE, corner_radius=0.15), rq)
        jl = T("One batch job", 24, BLUE).next_to(job, UP, buff=0.15)
        VGroup(job, jl).shift(LEFT * 3.4 + DOWN * 0.4)
        self.go(s, 1, FadeIn(job), FadeIn(jl), rt=0.7)
        pv = node("The provider", INK, w=3.0).shift(RIGHT * 3.4 + DOWN * 0.4)
        pl = VGroup(T("within 24 hours", 26, GREEN), T("half the normal price", 26, GREEN)).arrange(DOWN, buff=0.12).next_to(pv, DOWN, buff=0.35)
        self.go(s, 2, FadeIn(pv), Create(arr(job, pv)), FadeIn(pl), rt=0.7)
        self.close(s)

        # 3 · An overnight laundry
        s = "laundry"; self.title(3, "An overnight laundry")
        bag = VGroup(*[shirt(t, c) for t, c in [("A", BLUE), ("B", GREEN), ("C", VIOLET), ("D", RED)]]).arrange(RIGHT, buff=0.25)
        bb = VGroup(SurroundingRectangle(bag, buff=0.25, color=GOLD, corner_radius=0.2), bag).shift(LEFT * 3.6 + UP * 0.9)
        bl = T("one bag, a tag on each shirt", 22, GOLD).next_to(bb, DOWN, buff=0.2)
        ln = node("The laundry", INK, w=2.8, size=24).shift(RIGHT * 0.6 + UP * 0.9)
        tl = T("back tomorrow, cheaper than express", 22, GREEN).next_to(ln, DOWN, buff=0.2)
        self.go(s, 0, FadeIn(bb), FadeIn(bl), rt=0.6)
        self.mid(s, 0, 0.5, FadeIn(ln), Create(arr(bb, ln)), FadeIn(tl), rt=0.6)
        back = VGroup(*[shirt(t, c) for t, c in [("C", VIOLET), ("A", BLUE), ("D", RED), ("B", GREEN)]]).arrange(RIGHT, buff=0.2).shift(RIGHT * 4.6 + UP * 0.9)
        srt = T("back in any order: sort by tag", 22, VIOLET).next_to(back, DOWN, buff=0.2).shift(LEFT * 0.4)
        self.go(s, 1, FadeIn(back), FadeIn(srt), rt=0.6)
        mp = maprows([("the bag", "the batch"), ("a tag", "a custom_id"), ("express", "the normal API")], size=22, buff=0.6).to_edge(DOWN, buff=0.6)
        for i in range(3):
            self.mid(s, 2, 0.15 + 0.25 * i, FadeIn(mp[i], shift=UP * 0.15), rt=0.4)
        self.close(s)

        # 4 · Match by custom_id
        s = "order"; self.title(4, "Match by custom_id")
        h = T("Never trust the position of a result", 30, RED).shift(UP * 2.3)
        self.go(s, 0, Write(h), rt=0.7)
        req = VGroup(*[code([(f"note-{i}", GOLD)], size=22) for i in (1, 2, 3)]).arrange(DOWN, buff=0.25).shift(LEFT * 3.4 + DOWN * 0.3)
        res = VGroup(*[code([(f"note-{i}: label", GREEN)], size=22) for i in (3, 1, 2)]).arrange(DOWN, buff=0.25).shift(RIGHT * 3.4 + DOWN * 0.3)
        lk = VGroup(*[Line(req[a].get_right(), res[b].get_left(), color=VIOLET, stroke_width=3, buff=0.15) for a, b in [(0, 1), (1, 2), (2, 0)]])
        ml = T("Any order: match each result by custom_id", 24, VIOLET).to_edge(DOWN, buff=0.6)
        self.go(s, 1, FadeIn(req), FadeIn(res), rt=0.5)
        self.mid(s, 1, 0.4, LaggedStart(*[Create(l) for l in lk], lag_ratio=0.3), FadeIn(ml), rt=0.9)
        self.close(s)

        # 5 · The details differ
        s = "details"; self.title(5, "The details differ")
        c = card("Claude Message Batches", ["up to 100,000 requests", "or 256 MB per batch", "most finish in under an hour"], GOLD, w=5.0, size=22, hsize=26)
        o = card("OpenAI Batch", ["a JSONL file: one JSON request per line", "up to 50,000 requests, or 200 MB", "its own pool of rate limits"], GREEN, w=5.6, size=22, hsize=26)
        VGroup(c, o).arrange(RIGHT, buff=0.5, aligned_edge=UP).shift(UP * 0.8)
        self.go(s, 0, FadeIn(c), rt=0.6)
        ca = VGroup(T("Claude: caching stacks with the discount", 24, BLUE), T("cache hits: best effort, from 30% to 98%", 22, BLUE)).arrange(DOWN, buff=0.1).next_to(c, DOWN, buff=0.5)
        self.go(s, 1, FadeIn(ca), rt=0.5)
        self.go(s, 2, FadeIn(o), rt=0.6)
        self.close(s)

        # 6 · Where the picture breaks
        s = "bill"; self.title(6, "Where the picture breaks")
        h = T("The picture breaks on the bill", 30, RED).shift(UP * 2.2)
        rs = VGroup(shirt("X", RED).scale(1.6), T("a ruined shirt: you still pay", 24, RED)).arrange(RIGHT, buff=0.4).shift(UP * 0.5)
        self.go(s, 0, Write(h), FadeIn(rs), rt=0.8)
        nb = VGroup(*[node(x, DIM, w=2.4, h=0.65, size=22) for x in ["errored", "canceled", "expired"]]).arrange(RIGHT, buff=0.3).shift(DOWN * 1.0)
        nl = T("Claude: nothing to pay for these", 26, GREEN).next_to(nb, DOWN, buff=0.3)
        self.go(s, 1, FadeIn(nb), FadeIn(nl), rt=0.6)
        self.close(s)

        # 7 · Nobody waits on a batch
        s = "wait"; self.title(7, "Nobody waits on a batch")
        a = VGroup(T("a batch cannot stream", 28, INK), T("nobody watches it: fine", 26, GREEN)).arrange(DOWN, buff=0.15).shift(UP * 1.3)
        self.go(s, 0, FadeIn(a), rt=0.6)
        b = VGroup(T("Never put a waiting person behind a batch", 30, RED), T("the answer can take up to 24 hours", 24, GOLD)).arrange(DOWN, buff=0.15).shift(DOWN * 0.8)
        self.go(s, 1, FadeIn(b), rt=0.6)
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        a = T("If nobody waits, batch it, and pay half.", 32, GREEN).shift(UP * 0.6)
        b = T("Match by custom_id, never by order.", 30, VIOLET).shift(DOWN * 0.6)
        self.go(s, 0, Write(a), rt=0.6)
        self.go(s, 1, FadeIn(b), rt=0.5)
        self.close(s)
