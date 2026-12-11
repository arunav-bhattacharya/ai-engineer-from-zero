"""3Blue1Brown-style twin of "Prompt caching, priced on a chat of twenty turns" (w03d6-cache), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
Prices as multiples of input: write 1.25x, 1-hour cache 2x, read 0.1x (Opus and Sonnet 5.5: 0.05x). Lives 5 minutes; under
512 tokens not cached on the 5.5 models. The 20-turn chat: writes 12,700 (about 3 cents), reads 127,300 (about 1 cent); input
about 4.5 cents, down from 28 (about 84% less). 10,000 chats a day: about $3,400 plain, about $1,050 cached.
render: TIMELINE=.../w03d6-cache.timeline.json manim -r 2560,1440 --fps 30 w03d6-cache.manim.py PromptCache"""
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
class PromptCache(Scene):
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
        # 1 · The same history, again
        s = "ask"; self.title(1, "The same history, again")
        h = T("A support chat of twenty turns on Sonnet 5.5", 28, INK).shift(UP * 2.3)
        bars, labs = barchart([2.8, 0.6], ["input: 28 cents", "output: 6 cents"], [GOLD, GREEN], unit=1.0, w=1.4, buff=1.6, size=24)
        VGroup(bars, labs).move_to(LEFT * 2.6 + DOWN * 0.3)
        self.go(s, 0, Write(h), rt=0.7)
        self.mid(s, 0, 0.35, LaggedStart(*[GrowFromEdge(b, DOWN) for b in bars], lag_ratio=0.3), FadeIn(labs), rt=0.8)
        ms = T("most of it: the same history", 24, GOLD).next_to(bars[0], RIGHT, buff=2.4).shift(UP * 0.6)
        self.mid(s, 0, 0.75, FadeIn(ms), rt=0.4)
        q = T("Can you pay less for that repeat? Pause, and make a guess.", 26, VIOLET).to_edge(DOWN, buff=0.5)
        self.go(s, 1, FadeIn(q), rt=0.5)
        self.close(s)

        # 2 · The prep station of a cook
        s = "prep"; self.title(2, "The prep station of a cook")
        bowls = VGroup(*[Arc(radius=0.45, start_angle=PI, angle=PI, color=c, stroke_width=4) for c in (GOLD, GREEN, BLUE)]).arrange(RIGHT, buff=0.3)
        bw = VGroup(bowls, T("Prepared bowls", 22, GOLD)).arrange(DOWN, buff=0.2).shift(LEFT * 4.4 + UP * 1.0)
        d1 = T("dish 1: chop, make the stock: slow", 24, RED).shift(RIGHT * 1.6 + UP * 1.6)
        self.go(s, 0, FadeIn(bw), FadeIn(d1), rt=0.7)
        d2 = T("every later dish: from the bowls", 24, GREEN).next_to(d1, DOWN, buff=0.25)
        self.go(s, 1, FadeIn(d2), rt=0.5)
        mp = maprows([("the prep", "the processed prefix"), ("dish 1", "the cache write"), ("later dishes", "cache reads")], size=22, buff=0.6).shift(DOWN * 1.1)
        for i in range(3):
            self.mid(s, 2, 0.15 + 0.25 * i, FadeIn(mp[i], shift=UP * 0.15), rt=0.4)
        fr = T("each dish: cooked fresh. Each answer: written fresh.", 24, VIOLET).to_edge(DOWN, buff=0.6)
        self.go(s, 3, FadeIn(fr), rt=0.5)
        self.close(s)

        # 3 · Prompt caching
        s = "name"; self.title(3, "Prompt caching")
        h = T("Prompt caching", 40, BLUE).shift(UP * 2.3)
        pf = VGroup(Rectangle(width=6.0, height=0.7, stroke_color=BLUE, fill_color=BLUE, fill_opacity=0.25), T("the same long prefix: a policy document", 22, INK)).arrange(ORIGIN)
        nw = VGroup(Rectangle(width=1.6, height=0.7, stroke_color=GOLD, fill_color=GOLD, fill_opacity=0.25), T("new", 22, GOLD)).arrange(ORIGIN)
        pr = VGroup(pf, nw).arrange(RIGHT, buff=0).shift(UP * 0.9)
        self.go(s, 0, Write(h), FadeIn(pr), rt=0.8)
        kp = VGroup(T("kept for a few minutes", 24, BLUE), T("a repeat skips the work: cheaper and faster", 24, GREEN)).arrange(DOWN, buff=0.15).shift(DOWN * 0.5)
        self.go(s, 1, FadeIn(kp[0]), rt=0.4)
        self.mid(s, 1, 0.5, FadeIn(kp[1]), rt=0.4)
        oc = T("Only the prompt is cached. The output costs the same.", 26, GOLD).to_edge(DOWN, buff=0.7)
        self.go(s, 2, FadeIn(oc), rt=0.5)
        self.close(s)

        # 4 · What to cache on Claude
        s = "modes"; self.title(4, "What to cache on Claude")
        h = T("On Claude, you choose what to cache", 28, INK).shift(UP * 2.4)
        a = VGroup(code([('cache_control={"type": "ephemeral"}', BLUE)], size=24), T("automatic: one top-level setting", 22, BLUE)).arrange(DOWN, buff=0.2).shift(LEFT * 3.4 + UP * 0.7)
        self.go(s, 0, Write(h), FadeIn(a), rt=0.8)
        turns = VGroup(*[Rectangle(width=0.7, height=0.5, stroke_color=DIM, fill_color=BLUE, fill_opacity=0.15) for _ in range(6)]).arrange(RIGHT, buff=0.06).shift(LEFT * 3.4 + DOWN * 1.0)
        cp = Triangle(color=GOLD, fill_opacity=1).scale(0.15).rotate(PI).next_to(turns[2], UP, buff=0.08)
        cl = T("the cache point moves forward: suits chats", 22, GOLD).next_to(turns, DOWN, buff=0.25)
        self.go(s, 1, FadeIn(turns), FadeIn(cp), FadeIn(cl), rt=0.5)
        self.mid(s, 1, 0.4, cp.animate.next_to(turns[5], UP, buff=0.08), rt=1.2)
        b = card("Or explicit breakpoints", ['"cache_control" on up to 4 blocks', "such as the end of a system block"], VIOLET, w=5.0, size=22, hsize=26).shift(RIGHT * 3.4 + DOWN * 0.1)
        self.go(s, 2, FadeIn(b), rt=0.6)
        self.close(s)

        # 5 · The prices
        s = "prices"; self.title(5, "The prices")
        h = T("As multiples of the input price", 26, DIM).shift(UP * 2.5)
        bars, labs = barchart([1.0, 1.25, 2.0, 0.1, 0.05], ["input", "write", "1-hour", "read", "read on 5.5"], [DIM, GOLD, RED, GREEN, GREEN], unit=1.0, w=0.9, buff=0.7, size=20)
        vals = VGroup(*[T(v, 20, INK).next_to(b, UP, buff=0.1) for v, b in zip(["1", "1.25", "2", "0.1", "0.05"], bars)])
        ch = VGroup(bars, labs, vals).shift(LEFT * 2.8 + UP * 0.3 - bars.get_bottom()[1] * UP + DOWN * 0.6)
        self.go(s, 0, FadeIn(h), GrowFromEdge(bars[0], DOWN), FadeIn(labs[0]), FadeIn(vals[0]), rt=0.6)
        self.mid(s, 0, 0.45, GrowFromEdge(bars[1], DOWN), FadeIn(labs[1]), FadeIn(vals[1]), rt=0.5)
        self.mid(s, 0, 0.75, GrowFromEdge(bars[2], DOWN), FadeIn(labs[2]), FadeIn(vals[2]), rt=0.5)
        self.go(s, 1, GrowFromEdge(bars[3], DOWN), FadeIn(labs[3]), FadeIn(vals[3]), rt=0.5)
        self.mid(s, 1, 0.5, GrowFromEdge(bars[4], DOWN), FadeIn(labs[4]), FadeIn(vals[4]), rt=0.5)
        rl = VGroup(T("lives 5 minutes; each read refreshes it", 22, BLUE), T("under 512 tokens: not cached", 22, RED), T("no error tells you", 22, RED)).arrange(DOWN, buff=0.12, aligned_edge=LEFT).shift(RIGHT * 3.8 + UP * 0.9)
        self.go(s, 2, FadeIn(rl[0]), rt=0.4)
        self.mid(s, 2, 0.55, FadeIn(rl[1]), FadeIn(rl[2]), rt=0.4)
        us = VGroup(code([("usage.input_tokens: only the uncached part", INK)], size=20),
                    T("total = input + cache creation + cache read", 22, GOLD)).arrange(DOWN, buff=0.15).to_edge(DOWN, buff=0.4).shift(RIGHT * 2.4)
        self.go(s, 3, FadeIn(us), rt=0.6)
        self.wait(3)
        self.close(s)

        # 6 · The chat, cached
        s = "priced"; self.title(6, "The chat, cached")
        q = T("Automatic caching on. How much of the 28 cents is left? Make a guess.", 24, VIOLET).shift(UP * 2.4)
        self.go(s, 0, FadeIn(q), rt=0.5)
        rows = VGroup()
        for i, n in enumerate([1, 2, 3, 20]):
            rd = Rectangle(width=0.0001 if i == 0 else 0.5 * (i if i < 3 else 6.5), height=0.4, stroke_width=0, fill_color=GREEN, fill_opacity=0.6)
            wr = Rectangle(width=0.9 if i == 0 else 0.5, height=0.4, stroke_width=0, fill_color=GOLD, fill_opacity=0.8)
            bar = VGroup(rd, wr).arrange(RIGHT, buff=0)
            lab = T(f"turn {n}" if n != 20 else "turn 20", 20, DIM)
            rows.add(VGroup(lab, bar).arrange(RIGHT, buff=0.3))
        dots = T("...", 24, DIM)
        stack = VGroup(rows[0], rows[1], rows[2], dots, rows[3]).arrange(DOWN, aligned_edge=LEFT, buff=0.18).shift(LEFT * 2.6 + UP * 0.4)
        for r in rows:
            r[1].align_to(rows[3][1], LEFT)
        lg = VGroup(T("read what the last turn stored", 22, GREEN), T("write only the new 600 tokens", 22, GOLD), T("turn 1: writes all 1,300", 22, GOLD)).arrange(DOWN, buff=0.12, aligned_edge=LEFT).shift(RIGHT * 4.2 + UP * 0.6)
        self.go(s, 1, FadeIn(stack), FadeIn(lg), rt=0.9)
        nm = VGroup(T("writes: 12,700 tokens, about 3 cents", 24, GOLD), T("reads: 127,300 tokens, about 1 cent", 24, GREEN)).arrange(DOWN, buff=0.12).shift(DOWN * 1.4)
        self.go(s, 2, FadeIn(nm[0]), rt=0.4)
        self.mid(s, 2, 0.5, FadeIn(nm[1]), rt=0.4)
        rs = T("Input: about 4.5 cents, down from 28. About 84% less.", 28, BLUE).to_edge(DOWN, buff=0.45)
        self.go(s, 3, FadeIn(rs), rt=0.6)
        self.close(s)

        # 7 · An exact prefix
        s = "order"; self.title(7, "An exact prefix")
        h = T("An exact prefix, byte for byte", 28, INK).shift(UP * 2.5)
        bl = VGroup(*[Rectangle(width=0.55, height=0.45, stroke_color=BLUE, fill_color=BLUE, fill_opacity=0.3) for _ in range(12)]).arrange(RIGHT, buff=0.04).shift(UP * 1.4)
        self.go(s, 0, Write(h), FadeIn(bl), rt=0.7)
        self.mid(s, 0, 0.6, bl[2].animate.set_fill(RED, 0.8), *[b.animate.set_stroke(RED) for b in bl[3:]], rt=0.6)
        ml = T("one early change: all misses", 22, RED).next_to(bl, DOWN, buff=0.2)
        self.mid(s, 0, 0.75, FadeIn(ml), rt=0.4)
        ts = VGroup(code([('system prompt: "Now: 14:02:37 ..."', RED)], size=22), T("the prefix never matches: full price, and caching \"on\"", 22, RED)).arrange(DOWN, buff=0.15).shift(DOWN * 0.3)
        self.go(s, 1, FadeIn(ts), rt=0.6)
        ck = T("The cook: change the base recipe, and the prep is useless", 22, GOLD).next_to(ts, DOWN, buff=0.3)
        self.go(s, 2, FadeIn(ck), rt=0.5)
        od = VGroup(*[node(x, c, w=2.2, h=0.6, size=22) for x, c in [("tools", BLUE), ("system", BLUE), ("messages", GOLD)]]).arrange(RIGHT, buff=0.4).to_edge(DOWN, buff=0.9)
        oa = VGroup(arr(od[0], od[1]), arr(od[1], od[2]))
        ol = T("stable content first, changing content last", 22, GREEN).next_to(od, DOWN, buff=0.15)
        self.go(s, 3, FadeIn(od), Create(oa), FadeIn(ol), rt=0.8)
        self.close(s)

        # 8 · Changes that break it quietly
        s = "silent"; self.title(8, "Changes that break it quietly")
        rows = numbered([("Claude: a new output format or schema", GOLD), ("OpenAI: edited tools, schemas or reasoning effort", GREEN), ("old history, shortened or rewritten", RED)], size=24, buff=0.3).shift(UP * 1.4)
        self.go(s, 0, FadeIn(rows[0]), rt=0.4)
        self.mid(s, 0, 0.35, FadeIn(rows[1]), rt=0.4)
        self.mid(s, 0, 0.7, FadeIn(rows[2]), rt=0.4)
        w = VGroup(code([("cache_read_input_tokens", BLUE)], size=24), T("still 0? the prefix changes, or the prompt is too short", 22, RED)).arrange(DOWN, buff=0.15).shift(DOWN * 0.6)
        self.go(s, 1, FadeIn(w), rt=0.6)
        oa = T("OpenAI: automatic caching from 1,024 tokens; newest models bill writes too", 22, GREEN).to_edge(DOWN, buff=0.6)
        self.go(s, 2, FadeIn(oa), rt=0.5)
        self.wait(3)
        self.close(s)

        # 9 · Check before you promise
        s = "guard"; self.title(9, "Check before you promise")
        h = VGroup(T("prep: keeps all evening", 24, GOLD), T("a cache entry: minutes, unless another call reads it", 24, RED)).arrange(DOWN, buff=0.12).shift(UP * 2.2)
        self.go(s, 0, FadeIn(h), rt=0.6)
        ck = numbered([("the same prefix every turn", GREEN), ("a prompt over 512 tokens", GREEN), ("the next turn within 5 minutes", GREEN)], size=24, buff=0.25).shift(LEFT * 2.8 + DOWN * 0.1)
        pz = T("a 10-minute pause: write again", 22, RED).next_to(ck, DOWN, buff=0.25)
        self.go(s, 1, LaggedStart(*[FadeIn(x) for x in ck], lag_ratio=0.4), rt=1.2)
        self.mid(s, 1, 0.8, FadeIn(pz), rt=0.4)
        bars, labs = barchart([3.4, 1.05], ["plain: about $3,400", "cached: about $1,050"], [GOLD, GREEN], unit=0.7, w=1.2, buff=1.4, size=20)
        cl = T("10,000 chats a day", 22, DIM)
        ch = VGroup(bars, labs)
        ch.shift(RIGHT * 3.6 + DOWN * 1.6 - bars.get_bottom()[1] * UP)
        cl.next_to(ch, UP, buff=0.2).shift(UP * 0.1)
        cl.set_y(bars[0].get_top()[1] + 0.35)
        self.go(s, 2, FadeIn(cl), LaggedStart(*[GrowFromEdge(b, DOWN) for b in bars], lag_ratio=0.3), FadeIn(labs), rt=0.9)
        nx = T("output: now the biggest part; next lever: shorter answers", 22, VIOLET).to_edge(DOWN, buff=0.35)
        self.go(s, 3, FadeIn(nx), rt=0.5)
        self.close(s)

        # 10 · The moral
        s = "moral"; self.title(10, "The moral")
        a = T("Stable content first, changing content last.", 32, BLUE).shift(UP * 0.7)
        b = VGroup(T("Check that cache reads rise above zero", 28, GREEN), code([("cache_read_input_tokens > 0", GREEN)], size=24)).arrange(DOWN, buff=0.25).shift(DOWN * 0.8)
        self.go(s, 0, Write(a), rt=0.6)
        self.go(s, 1, FadeIn(b), rt=0.5)
        self.close(s)
