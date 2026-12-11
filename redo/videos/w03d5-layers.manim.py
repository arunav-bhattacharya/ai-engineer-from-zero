"""3Blue1Brown-style twin of "Retry at one layer, with a budget" (w03d5-layers), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
Three layers of three tries: 27 calls; five layers: 243. The analogy is a dinner booking: you = the Temporal policy, the
assistant = your loop, the concierge = the SDK, the restaurant = the provider. Full jitter: a random wait from 0 to the backoff.
Retry budget: about 10% extra traffic. A broken stream after 200 never reaches the SDK retry logic.
render: TIMELINE=.../w03d5-layers.timeline.json manim -r 2560,1440 --fps 30 w03d5-layers.manim.py RetryLayers"""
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
class RetryLayers(Scene):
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
        # 1 · Three layers, three tries each
        s = "ask"; self.title(1, "Three layers, three tries each")
        lay = VGroup()
        for i, (n, c) in enumerate([("Temporal policy: 3 tries", VIOLET), ("your loop: 3 tries", GOLD), ("SDK: 3 tries", BLUE)]):
            r = RoundedRectangle(corner_radius=0.2, width=7.0 - 1.6 * i, height=3.6 - 0.9 * i, stroke_color=c, fill_color=c, fill_opacity=0.06)
            lay.add(VGroup(r, T(n, 22, c).move_to(r.get_top() + DOWN * 0.3)))
        lay.shift(LEFT * 2.4 + DOWN * 0.3)
        for i in range(1, 3):
            lay[i].move_to(lay[0][0].get_center() + DOWN * 0.3 * i)
        pr = node("The provider: an outage", RED, w=3.8, size=22).shift(RIGHT * 4.6 + DOWN * 0.3)
        ur = T("One user request", 24, INK).next_to(lay, UP, buff=0.2)
        self.go(s, 0, FadeIn(ur), FadeIn(lay[0]), rt=0.5)
        self.mid(s, 0, 0.3, FadeIn(lay[1]), rt=0.5)
        self.mid(s, 0, 0.6, FadeIn(lay[2]), rt=0.5)
        q = T("An outage: how many calls? Pause, and make a guess.", 24, VIOLET).to_edge(DOWN, buff=0.4)
        self.go(s, 1, FadeIn(pr), Create(arr(lay, pr)), rt=0.6)
        self.mid(s, 1, 0.5, FadeIn(q), rt=0.4)
        self.close(s)

        # 2 · Retries multiply
        s = "multiply"; self.title(2, "Retries multiply")
        e = MathTex(r"3 \times 3 \times 3 = 27", font_size=72, color=GOLD).shift(UP * 1.4)
        el = T("Each layer multiplies the one inside it", 26, INK).next_to(e, DOWN, buff=0.3)
        self.go(s, 0, Write(e), FadeIn(el), rt=0.9)
        e2 = MathTex(r"3^5 = 243", font_size=56, color=RED).shift(DOWN * 0.6)
        e2l = T("5 layers of 3 tries", 24, RED).next_to(e2, DOWN, buff=0.2)
        self.go(s, 1, Write(e2), FadeIn(e2l), rt=0.7)
        ow = T("OpenAI warns about this overlap: failed calls still count against your limits", 24, GREEN).to_edge(DOWN, buff=0.5)
        self.go(s, 2, FadeIn(ow), rt=0.5)
        self.close(s)

        # 3 · A dinner booking
        s = "table"; self.title(3, "A dinner booking")
        ch = VGroup(*[node(x, c, w=2.7, h=0.8, size=24) for x, c in [("You", VIOLET), ("The assistant", GOLD), ("The concierge", BLUE), ("The restaurant", RED)]]).arrange(RIGHT, buff=0.55).shift(UP * 1.2)
        ars = VGroup(*[arr(ch[i], ch[i + 1]) for i in range(3)])
        self.go(s, 0, LaggedStart(*[FadeIn(x) for x in ch], lag_ratio=0.3), Create(ars), rt=1.2)
        tl = VGroup(T("ask 3 times", 20, VIOLET).next_to(ars[0], DOWN, buff=0.5), T("asks 3 times", 20, GOLD).next_to(ars[1], DOWN, buff=0.5), T("3 tries", 20, BLUE).next_to(ars[2], DOWN, buff=0.5))
        bs = T("the line is busy", 22, RED).next_to(ch[3], DOWN, buff=0.25)
        self.go(s, 1, FadeIn(bs), FadeIn(tl[2]), rt=0.4)
        self.mid(s, 1, 0.4, FadeIn(tl[1]), rt=0.4)
        self.mid(s, 1, 0.7, FadeIn(tl[0]), rt=0.4)
        cr = T("calls to the restaurant: 27", 28, RED).shift(DOWN * 0.6)
        self.go(s, 2, FadeIn(cr), rt=0.5)
        mp = maprows([("you", "the Temporal policy"), ("the assistant", "your loop"), ("the concierge", "the SDK"), ("the restaurant", "the provider")], size=22, cols=2, buff=0.8).to_edge(DOWN, buff=0.4)
        for i in range(4):
            self.mid(s, 3, 0.1 + 0.2 * i, FadeIn(mp[i], shift=UP * 0.15), rt=0.4)
        self.close(s)

        # 4 · One layer only
        s = "one"; self.title(4, "One layer only")
        h = T("Retry at one layer only. Turn the others off.", 30, INK).shift(UP * 2.2)
        ls = VGroup(*[node(x, c, w=3.6, h=0.75, size=22) for x, c in [("Temporal policy: off", DIM), ("Your one retry layer", GREEN), ("SDK retries: off", DIM)]]).arrange(DOWN, buff=0.25).shift(DOWN * 0.1)
        self.go(s, 0, Write(h), LaggedStart(*[FadeIn(x) for x in ls], lag_ratio=0.25), rt=1.0)
        m = T("One person makes the calls. Everyone else waits.", 26, GOLD).to_edge(DOWN, buff=0.6)
        self.go(s, 1, FadeIn(m), rt=0.5)
        self.close(s)

        # 5 · Backoff with full jitter
        s = "backoff"; self.title(5, "Backoff with full jitter")
        r1 = T("<tt>retry-after</tt>: when the server sends it, use it", 26, GREEN).shift(UP * 2.3)
        self.go(s, 0, FadeIn(r1), rt=0.5)
        ax = Axes(x_range=[0, 5, 1], y_range=[0, 16, 4], x_length=6.0, y_length=3.0, tips=False, axis_config={"color": DIM, "include_ticks": False}).shift(DOWN * 0.6 + LEFT * 1.0)
        bars = VGroup(*[Rectangle(width=0.7, height=ax.c2p(0, 2 ** i)[1] - ax.c2p(0, 0)[1], stroke_color=GOLD, fill_color=GOLD, fill_opacity=0.2).move_to(ax.c2p(i + 0.6, 0), aligned_edge=DOWN) for i in range(4)])
        bl = T("Otherwise: the backoff doubles after each failure", 22, GOLD).next_to(ax, UP, buff=0.2)
        self.go(s, 1, Create(ax), LaggedStart(*[GrowFromEdge(b, DOWN) for b in bars], lag_ratio=0.25), FadeIn(bl), rt=1.0)
        import random
        random.seed(3)
        jit = VGroup(*[Dot(bars[i].get_bottom() + UP * bars[i].height * random.uniform(0.1, 0.95), color=VIOLET, radius=0.09) for i in range(4)])
        jl = VGroup(T("Full jitter:", 22, VIOLET), T("a random wait", 22, VIOLET), T("from 0 to the backoff", 22, VIOLET)).arrange(DOWN, buff=0.1, aligned_edge=LEFT).next_to(ax, RIGHT, buff=0.4)
        self.go(s, 2, FadeIn(jit), FadeIn(jl), rt=0.6)
        self.close(s)

        # 6 · Caps, a budget and a fallback
        s = "caps"; self.title(6, "Caps, a budget and a fallback")
        a = card("Caps", ["cap the attempts", "cap the total wait"], GOLD, w=3.8, size=22, hsize=26)
        b = card("Retry budget", ["retries: at most about 10% extra"], VIOLET, w=3.8, size=22, hsize=26)
        c = card("A fallback", ["a second model or provider", "same prompt, same schema", "or fail fast, with a clear message"], GREEN, w=3.8, size=22, hsize=26)
        VGroup(a, b, c).arrange(RIGHT, buff=0.3, aligned_edge=UP).shift(UP * 0.2)
        self.go(s, 0, FadeIn(a), rt=0.5)
        self.go(s, 1, FadeIn(b), rt=0.5)
        self.go(s, 2, FadeIn(c), rt=0.5)
        self.close(s)

        # 7 · The case that slips past
        s = "stream"; self.title(7, "The case that slips past")
        h = T("Remember the Streaming lesson", 26, DIM).shift(UP * 2.4)
        tl = Line(LEFT * 5.0, RIGHT * 5.0, color=DIM).shift(UP * 1.0)
        ok = T("HTTP 200", 22, GREEN).next_to(tl.get_left(), UP, buff=0.15).shift(RIGHT * 0.6)
        ev = VGroup(*[Rectangle(width=0.8, height=0.4, stroke_color=BLUE, fill_color=BLUE, fill_opacity=0.25) for _ in range(4)]).arrange(RIGHT, buff=0.15).next_to(ok, RIGHT, buff=0.4).align_to(tl, DOWN).shift(UP * 0.05)
        br = VGroup(Rectangle(width=1.4, height=0.4, stroke_color=RED, fill_color=RED, fill_opacity=0.35), T("breaks", 20, RED)).arrange(ORIGIN).next_to(ev, RIGHT, buff=0.15)
        self.go(s, 0, FadeIn(h), Create(tl), FadeIn(ok), FadeIn(ev), FadeIn(br), rt=0.9)
        nr = T("never reaches the retry logic of the SDK", 26, RED).shift(DOWN * 0.4)
        yd = T("your own code decides, from what the user already saw", 26, GOLD).next_to(nr, DOWN, buff=0.3)
        self.go(s, 1, FadeIn(nr), rt=0.4)
        self.mid(s, 1, 0.5, FadeIn(yd), rt=0.4)
        self.close(s)

        # 8 · Reading retry.py
        s = "script"; self.title(8, "Reading retry.py")
        c = code(["client = anthropic.Anthropic(max_retries=0)", "for attempt in range(1, MAX_TRIES + 1):", "    try: ... return the text",
                  ("    except anthropic.RateLimitError as e:", INK), ("        if is_spend_cap(e): raise", RED),
                  ("    except RETRYABLE as e: time.sleep(wait_time(attempt, e))", GOLD), ("    except anthropic.APIStatusError as e: print(e.request_id); raise", VIOLET),
                  ('return chat(messages, provider="ollama")', GREEN)], size=22).shift(UP * 0.1)
        for r in c[1][1:]:
            r.set_opacity(0.15)
        self.go(s, 0, FadeIn(c), rt=0.6)
        self.mid(s, 0, 0.4, c[1][1].animate.set_opacity(1), c[1][2].animate.set_opacity(1), c[1][3].animate.set_opacity(1), rt=0.5)
        self.go(s, 1, c[1][4].animate.set_opacity(1), rt=0.4)
        self.go(s, 2, c[1][5].animate.set_opacity(1), rt=0.4)
        self.go(s, 3, c[1][6].animate.set_opacity(1), rt=0.4)
        self.go(s, 4, c[1][7].animate.set_opacity(1), rt=0.4)
        self.close(s)

        # 9 · The moral
        s = "moral"; self.title(9, "The moral")
        a = T("One person calls, and waits longer each time.", 30, INK).shift(UP * 1.6)
        self.go(s, 0, Write(a), rt=0.7)
        rows = VGroup(T("One retry layer", 28, GREEN), T("Backoff with jitter", 28, VIOLET), T("A budget, and a fallback", 28, GOLD)).arrange(RIGHT, buff=0.8).shift(DOWN * 0.2)
        self.go(s, 1, LaggedStart(*[FadeIn(r) for r in rows], lag_ratio=0.3), rt=0.9)
        self.close(s)
