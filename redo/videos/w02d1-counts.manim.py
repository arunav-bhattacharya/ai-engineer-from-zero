"""3Blue1Brown-style twin of "Token counts, and what they cost" (w02d1-counts), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
Numbers: a 2026 preprint (not peer reviewed), Indian languages on an older OpenAI tokenizer: about 8x the tokens of English;
newer multilingual tokenizers remove about 3/4 of the extra. Anthropic: Opus 4.7 and later, about 30% more tokens;
Simon Willison: 1.46x. Example prices $1 / $5 per million: 2,000 in = $0.002, 300 out = $0.0015, $0.0035 per request, $350 a day at 100,000.
render: TIMELINE=.../w02d1-counts.timeline.json manim -r 2560,1440 --fps 30 w02d1-counts.manim.py TokenCounts"""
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

class TokenCounts(Scene):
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
        # 1 · One reply, two languages
        s = "ask"; self.title(1, "One reply, two languages")
        bot = node("PayRiver bot", BLUE, w=3.0)
        en = node("Customer, English", GOLD, w=3.6).shift(LEFT * 4.2 + UP * 1.0)
        bn = node("Customer, Bengali", GOLD, w=3.6).shift(LEFT * 4.2 + DOWN * 1.4)
        bot.shift(RIGHT * 1.4 + DOWN * 0.2)
        model = node("The model", VIOLET, w=2.6).shift(RIGHT * 5.0 + DOWN * 0.2)
        a3 = arr(bot, model)
        a1 = Arrow(bot.get_left(), en.get_right(), buff=0.1, color=DIM, stroke_width=3)
        a2 = Arrow(bot.get_left(), bn.get_right(), buff=0.1, color=DIM, stroke_width=3)
        self.go(s, 0, FadeIn(bot), FadeIn(model), Create(a3), rt=0.8)
        msg = T("``Your bill is due on Friday.''", 30, INK).next_to(en, UP, buff=0.35)
        self.mid(s, 0, 0.35, FadeIn(en), GrowArrow(a1), Write(msg), rt=0.9)
        self.mid(s, 0, 0.7, FadeIn(bn), GrowArrow(a2), rt=0.7)
        q = T("Same meaning. Same model. Same cost?", 36, INK).to_edge(DOWN, buff=1.2)
        self.go(s, 1, Write(q), rt=0.9)
        g = T("Pause, and make a guess.", 32, VIOLET).next_to(q, DOWN, buff=0.3)
        self.mid(s, 1, 0.5, FadeIn(g), rt=0.5)
        self.close(s)

        # 2 · A few long pieces, many short ones
        s = "split"; self.title(2, "A few long pieces, many short ones")
        e = toks(["Your", " bill", " is due", " on", " Friday."], GOLD, size=30, h=0.7)
        b = toks([""] * 12, RED, h=0.7, pad=0.0, buff=0.08)
        el = T("English: 5 long pieces", 28, GOLD); bl = T("Bengali: 12 short pieces", 28, RED)
        VGroup(el, e).arrange(DOWN, buff=0.25, aligned_edge=LEFT).shift(UP * 2.0 + LEFT * 2.0)
        VGroup(bl, b).arrange(DOWN, buff=0.25, aligned_edge=LEFT).next_to(VGroup(el, e), DOWN, buff=0.5, aligned_edge=LEFT)
        ex = T("pieces drawn as an example", 22, DIM).next_to(b, RIGHT, buff=0.4)
        self.go(s, 0, FadeIn(el), LaggedStart(*[FadeIn(x, shift=DOWN * 0.2) for x in e], lag_ratio=0.2), rt=1.2)
        self.play(FadeIn(bl), LaggedStart(*[FadeIn(x, shift=DOWN * 0.2) for x in b], lag_ratio=0.1), FadeIn(ex), run_time=1.4)
        why = T("Tokenizers learn from mostly English text", 30, INK).shift(DOWN * 0.95)
        self.go(s, 1, Write(why), rt=0.9)
        src = T("2026 preprint, not yet peer reviewed: Indian languages, older OpenAI tokenizer", 24, DIM).shift(DOWN * 1.6)
        self.go(s, 2, FadeIn(src), rt=0.6)
        eq = MathTex(r"100 \text{ English tokens} \;\rightarrow\; \approx 800", font_size=40, color=RED).shift(DOWN * 2.3)
        x8 = T("8 times the tokens of English", 28, RED).next_to(eq, DOWN, buff=0.2)
        self.mid(s, 2, 0.6, FadeIn(x8), rt=0.5)
        self.go(s, 3, FadeOut(x8), Write(eq), rt=0.9)
        nw = T("newer multilingual tokenizers: about 3/4 of the extra cost gone", 26, GREEN).next_to(eq, DOWN, buff=0.25)
        self.mid(s, 3, 0.5, FadeIn(nw), rt=0.6)
        m = T("Hindi or Bengali users? Measure first.", 32, GOLD).to_edge(DOWN, buff=0.3)
        self.go(s, 4, FadeOut(src), Write(m), rt=0.8)
        self.close(s)

        # 3 · A token is a token?
        s = "family"; self.title(3, "A token is a token?")
        q = T("Count once, use it everywhere?", 36, INK).shift(UP * 2.3)
        self.go(s, 0, Write(q), rt=0.8)
        txt = node("The same text", INK, w=3.2).shift(LEFT * 4.3 + UP * 0.3)
        old = node("Older Claude tokenizer", BLUE, w=4.2).shift(RIGHT * 0.6 + UP * 1.0)
        nw = node("Opus 4.7 and later", VIOLET, w=4.2).shift(RIGHT * 0.6 + DOWN * 0.5)
        ao = Arrow(txt.get_right(), old.get_left(), buff=0.1, color=DIM, stroke_width=3)
        an = Arrow(txt.get_right(), nw.get_left(), buff=0.1, color=DIM, stroke_width=3)
        d = T("Each family counts differently, and so can two versions", 28, GOLD).next_to(q, DOWN, buff=0.3)
        self.go(s, 1, FadeIn(txt), FadeIn(old), FadeIn(nw), Create(ao), Create(an), FadeIn(d), rt=1.0)
        bo, bn_ = barchart([1.0, 1.46], ["", ""], [BLUE, VIOLET], unit=1.0, w=0.8, buff=0.25)
        VGroup(bo, bn_).next_to(old, RIGHT, buff=0.7).shift(DOWN * 0.6)
        lo = MathTex(r"1.00", font_size=30, color=BLUE).next_to(bo[0], UP, buff=0.1)
        bo[1].stretch_to_fit_height(1.30, about_edge=DOWN)
        ln = MathTex(r"1.30", font_size=30, color=VIOLET)
        ln.next_to(bo[1], UP, buff=0.1)
        p30 = T("about 30% more tokens (Anthropic)", 24, VIOLET).to_edge(DOWN, buff=1.6)
        self.go(s, 2, GrowFromEdge(bo[0], DOWN), GrowFromEdge(bo[1], DOWN), FadeIn(lo), FadeIn(ln), FadeIn(p30), rt=1.0)
        sw = T("one long text: 1.46 times (Simon Willison), at the same list price", 24, VIOLET).next_to(p30, DOWN, buff=0.2)
        ln2 = MathTex(r"1.46", font_size=30, color=VIOLET)
        self.go(s, 3, bo[1].animate.stretch_to_fit_height(1.46, about_edge=DOWN), FadeIn(sw), rt=0.8)
        ln2.next_to(bo[1], UP, buff=0.1)
        self.play(Transform(ln, ln2), run_time=0.4)
        bill = T("same price per token, more tokens: a bigger bill", 30, RED).to_edge(DOWN, buff=0.45)
        self.go(s, 4, Write(bill), rt=0.8)
        self.close(s)

        # 4 · A taxi meter
        s = "meter"; self.title(4, "A taxi meter")
        h = T("A taxi meter: a fixed price for each tick", 34, INK).shift(UP * 2.3)
        self.go(s, 0, Write(h), rt=0.8)
        road = Line(LEFT * 5.5, RIGHT * 5.5, color=DIM, stroke_width=4).shift(UP * 0.9)
        t_old = VGroup(*[Line(UP * 0.18, DOWN * 0.18, color=BLUE, stroke_width=4).move_to(road.point_from_proportion(i / 8)) for i in range(9)])
        t_new = VGroup(*[Line(UP * 0.18, DOWN * 0.18, color=RED, stroke_width=4).move_to(road.point_from_proportion(i / 12)).shift(DOWN * 0.7) for i in range(13)])
        road2 = road.copy().shift(DOWN * 0.7)
        self.mid(s, 0, 0.4, Create(road), LaggedStart(*[Create(x) for x in t_old], lag_ratio=0.15), rt=1.4)
        f1 = T("new meter: same trip, more ticks", 26, RED).next_to(road2, DOWN, buff=0.25)
        f0 = T("old meter", 26, BLUE).next_to(road, UP, buff=0.2)
        self.add(f0)
        self.go(s, 1, Create(road2), LaggedStart(*[Create(x) for x in t_new], lag_ratio=0.1), FadeIn(f1), rt=1.4)
        fare = T("Same trip, more ticks, same price per tick: a bigger fare", 28, GOLD).next_to(f1, DOWN, buff=0.3)
        self.mid(s, 1, 0.6, FadeIn(fare), rt=0.6)
        self.go(s, 2, *[FadeOut(m) for m in [road, road2, t_old, t_new, f0, f1, fare]], rt=0.5)
        pairs = [("the trip", "your text"), ("the meter", "the tokenizer"), ("a tick", "a token"), ("price per tick", "price per token")]
        rows = VGroup(*[VGroup(T(a, 30, GOLD), MathTex(r"\rightarrow", color=DIM), T(b, 30, BLUE)).arrange(RIGHT, buff=0.35) for a, b in pairs])
        rows.arrange(DOWN, buff=0.35, aligned_edge=LEFT).shift(DOWN * 0.3)
        for i in range(4):
            self.mid(s, 2, 0.12 + 0.22 * i, FadeIn(rows[i], shift=RIGHT * 0.2), rt=0.5)
        nm = T("new meter = newer tokenizer: more tokens for the same text", 28, RED).to_edge(DOWN, buff=0.45)
        self.go(s, 3, Write(nm), rt=0.9)
        self.close(s)

        # 5 · Count with the model you ship
        s = "count"; self.title(5, "Count with the model you ship")
        r = T("Rule of thumb, English: about 4 characters per token", 30, INK).shift(UP * 2.4)
        self.go(s, 0, Write(r), rt=0.9)
        r2 = MathTex(r"1 \text{ token} \approx \tfrac{3}{4} \text{ word}", font_size=40, color=INK).next_to(r, DOWN, buff=0.25)
        self.mid(s, 0, 0.6, FadeIn(r2), rt=0.5)
        b = T("For a budget or a limit: count with the model you ship", 30, GOLD).next_to(r2, DOWN, buff=0.35)
        self.go(s, 1, FadeIn(b), rt=0.6)
        c1 = card("Ollama", ["usage in each response"], GREEN, w=3.2, size=22, hsize=26)
        c2 = card("Claude", ["count tokens, free"], VIOLET, w=3.2, size=22, hsize=26)
        c3 = card("older OpenAI", ["tiktoken, offline"], BLUE, w=3.2, size=22, hsize=26)
        c4 = card("GPT-6", ["usage after each call"], RED, w=3.2, size=22, hsize=26)
        cs = VGroup(c1, c2, c3, c4).arrange(RIGHT, buff=0.25).shift(DOWN * 0.55)
        self.go(s, 2, FadeIn(c1, shift=UP * 0.2), rt=0.5)
        self.mid(s, 2, 0.5, FadeIn(c2, shift=UP * 0.2), rt=0.5)
        self.go(s, 3, FadeIn(c3, shift=UP * 0.2), rt=0.5)
        self.mid(s, 3, 0.45, FadeIn(c4, shift=UP * 0.2), rt=0.5)
        hid = T("hidden tokens: role markers, like the fixed charge of a fare", 26, GOLD).shift(DOWN * 2.2)
        self.go(s, 4, FadeIn(hid), rt=0.6)
        two = T("two tools, two counts: compare counts from one tool only", 26, RED).next_to(hid, DOWN, buff=0.3)
        self.go(s, 5, FadeIn(two), rt=0.6)
        self.close(s)

        # 6 · Tokens set four things
        s = "four"; self.title(6, "Tokens set four things")
        h = T("Tokens set four things", 40, INK).shift(UP * 2.4)
        self.go(s, 0, Write(h), rt=0.8)
        items = [card("Price", ["per million, in and out", "output: about 5 times input"], GOLD, w=5.6, size=24),
                 card("Context window", ["input + output"], BLUE, w=5.6, size=24),
                 card("max tokens", ["caps the output", "hidden thinking counts too"], VIOLET, w=5.6, size=24),
                 card("Speed", ["one token at a time"], GREEN, w=5.6, size=24)]
        g = VGroup(*items)
        for c in items:
            c[0].stretch_to_fit_height(1.6); c[1].move_to(c[0])
        g.arrange_in_grid(rows=2, cols=2, buff=(0.4, 0.35)).shift(DOWN * 0.5)
        for k in range(4):
            self.go(s, k + 1, FadeIn(items[k], shift=UP * 0.2), rt=0.6)
        self.close(s)

        # 7 · Make a guess
        s = "math"; self.title(7, "Make a guess")
        p = T("Example prices: $1 per million in, $5 per million out", 30, INK).shift(UP * 2.4)
        self.go(s, 0, Write(p), rt=0.9)
        i_ = node("2,000 tokens in", BLUE, w=3.6).shift(LEFT * 3.2 + UP * 1.0)
        o_ = node("300 tokens out", GOLD, w=3.6).shift(RIGHT * 3.2 + UP * 1.0)
        self.go(s, 1, FadeIn(i_), FadeIn(o_), rt=0.7)
        g = T("Which side costs more? Pause, and make a guess.", 30, VIOLET).shift(DOWN * 0.3)
        self.mid(s, 1, 0.55, FadeIn(g), rt=0.5)
        ei = MathTex(r"2000 \times \frac{\$1}{10^6} = \$0.002", font_size=38, color=BLUE).next_to(i_, DOWN, buff=0.4)
        eo = MathTex(r"300 \times \frac{\$5}{10^6} = \$0.0015", font_size=38, color=GOLD).next_to(o_, DOWN, buff=0.4)
        self.go(s, 2, FadeOut(g), Write(ei), rt=0.8)
        self.mid(s, 2, 0.3, Write(eo), rt=0.8)
        al = T("300 tokens, almost the cost of 2,000", 28, GOLD).shift(DOWN * 1.2)
        self.mid(s, 2, 0.7, FadeIn(al), rt=0.5)
        tot = MathTex(r"\$0.0035 \text{ per request}", r"\;\times\; 100{,}000 \text{ a day} = \$350 \text{ a day}", font_size=36, color=GREEN).shift(DOWN * 2.1)
        self.go(s, 3, Write(tot[0]), rt=0.6)
        self.mid(s, 3, 0.5, Write(tot[1]), rt=0.8)
        sp = T("long system prompt: paid on every call", 30, RED).to_edge(DOWN, buff=0.4)
        self.go(s, 4, FadeIn(sp), Indicate(i_, color=RED), rt=0.8)
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        q = T("Same reply, every language, every model: the same cost? No.", 32, INK).shift(UP * 2.3)
        self.go(s, 0, Write(q), rt=1.0)
        rows = numbered([("think in tokens, not words", GREEN), ("count with the model you ship", GREEN),
                         ("compare counts from one tool", GREEN)], size=30).shift(UP * 0.2)
        self.go(s, 1, LaggedStart(*[FadeIn(x, shift=RIGHT * 0.2) for x in rows], lag_ratio=0.5), rt=1.6)
        m = T("same price per tick, more ticks, a bigger fare", 32, GOLD).shift(DOWN * 1.7)
        self.go(s, 2, Write(m), rt=0.8)
        n = T("Next: some strange answers", 28, VIOLET).to_edge(DOWN, buff=0.5)
        self.go(s, 3, FadeIn(n), rt=0.5)
        self.close(s)
