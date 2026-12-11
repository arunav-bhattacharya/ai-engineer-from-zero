"""3Blue1Brown-style twin of "Rate limits are a token bucket" (w03d5-bucket), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
Claude limits: RPM, ITPM, OTPM per model; OpenAI: requests and tokens per minute and per day. Claude counts OTPM from the tokens
written; OpenAI estimates from the larger of max_tokens and the expected tokens. Cached reads do not count toward Claude ITPM.
render: TIMELINE=.../w03d5-bucket.timeline.json manim -r 2560,1440 --fps 30 w03d5-bucket.manim.py TokenBucket"""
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
def bucket(level=1.0, w=2.0, h=2.2, color=BLUE):
    b = VGroup(Line(LEFT * w / 2 + UP * h / 2, LEFT * w / 2 + DOWN * h / 2), Line(LEFT * w / 2 + DOWN * h / 2, RIGHT * w / 2 + DOWN * h / 2),
               Line(RIGHT * w / 2 + DOWN * h / 2, RIGHT * w / 2 + UP * h / 2)).set_stroke(INK, 4)
    water = Rectangle(width=w - 0.1, height=max(0.02, h * level - 0.05), stroke_width=0, fill_color=color, fill_opacity=0.6)
    water.align_to(b, DOWN).shift(UP * 0.05)
    return VGroup(b, water)


class TokenBucket(Scene):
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
        # 1 · Thirty in two seconds
        s = "ask"; self.title(1, "Thirty in two seconds")
        lim = T("Your limit: 60 requests per minute", 30, INK).shift(UP * 2.3)
        rq = VGroup(*[Rectangle(width=0.28, height=0.5, stroke_width=0, fill_color=GOLD, fill_opacity=0.85) for _ in range(30)]).arrange(RIGHT, buff=0.08).shift(UP * 0.6)
        rl = T("30 requests in 2 seconds", 26, GOLD).next_to(rq, DOWN, buff=0.3)
        self.go(s, 0, Write(lim), rt=0.6)
        self.mid(s, 0, 0.45, LaggedStart(*[FadeIn(r, shift=DOWN * 0.2) for r in rq], lag_ratio=0.03), FadeIn(rl), rt=1.0)
        hf = T("30 is half the limit", 24, DIM).next_to(rl, DOWN, buff=0.25)
        q = T("Do all thirty get through? Pause, and make a guess.", 26, VIOLET).to_edge(DOWN, buff=0.5)
        self.go(s, 1, FadeIn(hf), rt=0.4)
        self.mid(s, 1, 0.45, FadeIn(q), rt=0.4)
        self.close(s)

        # 2 · What the providers count
        s = "measure"; self.title(2, "What the providers count")
        c = card("Claude: three limits for each model", ["requests per minute", "input tokens per minute", "output tokens per minute"], GOLD, w=5.4)
        o = card("OpenAI", ["requests and tokens", "per minute, and per day"], GREEN, w=4.4)
        VGroup(c, o).arrange(RIGHT, buff=0.6, aligned_edge=UP).shift(UP * 0.3)
        self.go(s, 0, FadeIn(c[0]), FadeIn(c[1][0]), rt=0.5)
        for i in range(3):
            self.mid(s, 1, 0.1 + 0.28 * i, FadeIn(c[1][1 + i]), rt=0.35)
        self.go(s, 2, FadeIn(o), rt=0.5)
        self.close(s)

        # 3 · A bucket under a tap
        s = "tap"; self.title(3, "A bucket under a tap")
        bk = bucket(0.8).shift(LEFT * 3.6 + DOWN * 0.6)
        tap = VGroup(Rectangle(width=1.2, height=0.3, stroke_color=INK, fill_color=INK, fill_opacity=0.2), Rectangle(width=0.25, height=0.4, stroke_color=INK, fill_color=INK, fill_opacity=0.2)).arrange(DOWN, buff=0, aligned_edge=RIGHT).next_to(bk, UP, buff=0.7).shift(RIGHT * 0.3)
        drops = VGroup(*[Dot(radius=0.06, color=BLUE).move_to(tap[1].get_bottom() + DOWN * (0.2 + 0.2 * i)) for i in range(3)])
        tl = T("the tap: a little water every moment", 22, BLUE).next_to(tap, RIGHT, buff=0.3)
        self.go(s, 0, FadeIn(bk), FadeIn(tap), FadeIn(drops), FadeIn(tl), rt=0.8)
        cup = VGroup(Polygon([-0.25, 0.3, 0], [0.25, 0.3, 0], [0.18, -0.3, 0], [-0.18, -0.3, 0], color=GOLD, fill_opacity=0.3)).next_to(bk, RIGHT, buff=0.6)
        cl = VGroup(T("one request takes one cup", 22, GOLD), T("empty bucket: 429", 22, RED)).arrange(DOWN, buff=0.12, aligned_edge=LEFT).next_to(cup, RIGHT, buff=0.3)
        self.go(s, 1, FadeIn(cup), FadeIn(cl[0]), bk[1].animate.stretch_to_fit_height(1.4).align_to(bk[0], DOWN).shift(UP * 0.05), rt=0.7)
        self.mid(s, 1, 0.6, FadeIn(cl[1]), rt=0.4)
        mp = maprows([("the tap", "the refill rate"), ("a cup", "one unit of allowance: the token")], size=22, buff=0.6).shift(DOWN * 2.6 + RIGHT * 1.0)
        self.go(s, 2, FadeIn(mp[0]), rt=0.4)
        self.mid(s, 2, 0.4, FadeIn(mp[1]), rt=0.4)
        rr = VGroup(T("request limit: a cup = 1 request", 22, INK), T("token limits: a cup = 1 token", 22, INK)).arrange(DOWN, buff=0.12, aligned_edge=LEFT).shift(RIGHT * 3.6 + UP * 1.7)
        self.go(s, 3, FadeIn(rr), rt=0.5)
        self.close(s)

        # 4 · The burst
        s = "burst"; self.title(4, "The burst")
        h = T("60 per minute is about 1 per second", 30, INK).shift(UP * 2.4)
        bk = bucket(0.9).shift(LEFT * 3.0 + DOWN * 0.4)
        self.go(s, 0, Write(h), FadeIn(bk), rt=0.8)
        rq = VGroup(*[Rectangle(width=0.22, height=0.4, stroke_width=0, fill_color=GOLD, fill_opacity=0.85) for _ in range(30)]).arrange_in_grid(3, 10, buff=0.07).shift(RIGHT * 2.8 + UP * 0.4)
        self.go(s, 1, FadeIn(rq), rt=0.4)
        self.mid(s, 1, 0.3, bk[1].animate.stretch_to_fit_height(0.02).align_to(bk[0], DOWN).shift(UP * 0.05), *[rq[i].animate.set_fill(RED) for i in range(8, 30)], rt=1.0)
        rl = T("the rest get a 429", 24, RED).next_to(rq, DOWN, buff=0.3)
        self.mid(s, 1, 0.65, FadeIn(rl), rt=0.4)
        bt = T("Total for the minute: fine. The bucket does not care about the total.", 24, GOLD).to_edge(DOWN, buff=0.5)
        self.go(s, 2, FadeIn(bt), rt=0.5)
        self.close(s)

        # 5 · Two ways to count max_tokens
        s = "cups"; self.title(5, "Two ways to count max_tokens")
        h = VGroup(T("<tt>max_tokens</tt>: 4,000", 28, INK), T("the model writes 300 tokens", 28, GREEN)).arrange(RIGHT, buff=1.0).shift(UP * 2.4)
        self.go(s, 0, FadeIn(h[0]), rt=0.4)
        self.mid(s, 0, 0.5, FadeIn(h[1]), rt=0.4)
        cb = bucket(0.8, w=2.4, h=2.0, color=GOLD).shift(LEFT * 3.4 + DOWN * 0.3)
        cl = VGroup(T("Claude bucket", 24, GOLD), T("counts the 300 it writes", 22, INK), T("max_tokens: no cost on the limit", 22, GREEN)).arrange(DOWN, buff=0.1).next_to(cb, DOWN, buff=0.25)
        self.go(s, 1, FadeIn(cb), FadeIn(cl), cb[1].animate.stretch_to_fit_height(1.5).align_to(cb[0], DOWN).shift(UP * 0.05), rt=0.8)
        ob = bucket(0.8, w=2.4, h=2.0, color=GREEN).shift(RIGHT * 3.4 + DOWN * 0.3)
        ol = VGroup(T("OpenAI bucket", 24, GREEN), T("counts the larger: 4,000", 22, INK), T("can throttle you early", 22, RED)).arrange(DOWN, buff=0.1).next_to(ob, DOWN, buff=0.25)
        self.go(s, 2, FadeIn(ob), FadeIn(ol), ob[1].animate.stretch_to_fit_height(0.15).align_to(ob[0], DOWN).shift(UP * 0.05), rt=0.8)
        m = T("OpenAI takes your cup size. Claude takes what you drink.", 26, VIOLET).shift(UP * 1.4)
        self.go(s, 3, FadeIn(m), rt=0.5)
        self.close(s)

        # 6 · A few more rules
        s = "rules"; self.title(6, "A few more rules")
        rows = numbered([("Claude: cached reads do not count toward input tokens per minute", BLUE),
                         ("a sharp spike: a 429 below your limits (OpenAI: slow down)", RED),
                         ("OpenAI: failed requests still count", GOLD),
                         ("headers: anthropic-ratelimit-requests-remaining: slow down first", GREEN)], size=24, buff=0.4).shift(DOWN * 0.1)
        for i in range(4):
            self.go(s, i, FadeIn(rows[i], shift=RIGHT * 0.2), rt=0.5)
        self.close(s)

        # 7 · A queue with fixed workers
        s = "queue"; self.title(7, "A queue with fixed workers")
        h = T("For a big job, never fire everything at once", 28, INK).shift(UP * 2.4)
        self.go(s, 0, Write(h), rt=0.7)
        q = VGroup(*[Rectangle(width=0.3, height=0.6, stroke_width=0, fill_color=GOLD, fill_opacity=0.8) for _ in range(12)]).arrange(RIGHT, buff=0.06).shift(LEFT * 3.8 + UP * 0.4)
        ql = T("The queue", 22, GOLD).next_to(q, DOWN, buff=0.2)
        ws = VGroup(*[node(f"worker {i + 1}", BLUE, w=1.8, h=0.6, size=20) for i in range(3)]).arrange(DOWN, buff=0.2).shift(RIGHT * 0.4 + UP * 0.4)
        bk = bucket(0.7, w=1.4, h=1.5).shift(RIGHT * 4.4 + UP * 0.4)
        bl = T("The bucket", 22, BLUE).next_to(bk, DOWN, buff=0.2)
        a1 = VGroup(*[Arrow(q.get_right(), w.get_left(), buff=0.15, color=DIM, stroke_width=3) for w in ws])
        a2 = VGroup(*[Arrow(w.get_right(), bk.get_left(), buff=0.15, color=DIM, stroke_width=3) for w in ws])
        self.go(s, 1, FadeIn(q), FadeIn(ql), FadeIn(ws), Create(a1), FadeIn(bk), FadeIn(bl), Create(a2), rt=0.9)
        rp = T("ramp up slowly, and read the headers as you go", 24, GREEN).to_edge(DOWN, buff=0.6)
        self.mid(s, 1, 0.5, FadeIn(rp), rt=0.4)
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        bk = bucket(0.05).shift(LEFT * 4.0)
        a = T("Thirty at once: the bucket empties long before the minute ends", 26, INK).shift(UP * 2.0)
        self.go(s, 0, Write(a), FadeIn(bk), rt=0.8)
        b = VGroup(T("A bucket that refills at a steady rate", 28, BLUE), T("Spread your calls out, and watch the headers", 28, GREEN)).arrange(DOWN, buff=0.3).shift(RIGHT * 1.4 + DOWN * 0.2)
        self.go(s, 1, FadeIn(b[0]), bk[1].animate.stretch_to_fit_height(1.6).align_to(bk[0], DOWN).shift(UP * 0.05), rt=0.8)
        self.mid(s, 1, 0.45, FadeIn(b[1]), rt=0.4)
        self.close(s)
