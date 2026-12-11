"""3Blue1Brown-style twin of "The copy-paste trap: three lines that broke" (w03d1-trap), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
Facts: API version 2026-10-21; the anthropic 2.x SDK sends it by default; temperature, top_p and top_k are gone (TypeError in
the SDK, 400 from the raw API); requests sample at temperature 1.0. GPT-6 rejects temperature unless reasoning effort is none.
The near-tie token odds in "myth" are illustrative, as in the House 3D video.
render: TIMELINE=.../w03d1-trap.timeline.json manim -r 2560,1440 --fps 30 w03d1-trap.manim.py CopyPasteTrap"""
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
class CopyPasteTrap(Scene):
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
        L1, L2, L3 = "temperature=0.7,", 'client = Anthropic(api_key="sk-ant-...")', "reply = resp.content[0].text"

        # 1 · Three lines from an old tutorial
        s = "ask"; self.title(1, "Three lines from an old tutorial")
        tu = T("A 2025 tutorial", 24, DIM).shift(UP * 2.4 + LEFT * 2.6)
        c = code([L2, "resp = client.messages.create(", "    model=..., " + L1, "    messages=...)", L3], size=24).shift(LEFT * 2.6 + UP * 0.6)
        tu.next_to(c, UP, buff=0.2)
        self.go(s, 0, FadeIn(tu), FadeIn(c), rt=0.8)
        ef = VGroup(T("One stops the run", 24, RED), T("One puts your money at risk", 24, GOLD), T("One crashes on some calls", 24, VIOLET)).arrange(DOWN, buff=0.3, aligned_edge=LEFT).shift(RIGHT * 4.0 + UP * 0.6)
        q = T("Which line does which? Pause, and make a guess.", 26, VIOLET).to_edge(DOWN, buff=0.5)
        for i in range(3):
            self.mid(s, 1, 0.2 + 0.15 * i, FadeIn(ef[i], shift=LEFT * 0.2), rt=0.4)
        self.mid(s, 1, 0.75, FadeIn(q), rt=0.4)
        self.close(s)

        # 2 · An old guide book
        s = "guide"; self.title(2, "An old guide book")
        bk = VGroup(Rectangle(width=1.3, height=1.7, stroke_color=GOLD, fill_color=GOLD, fill_opacity=0.18), T("Guide", 22, GOLD)).arrange(ORIGIN).shift(LEFT * 4.6 + UP * 0.8)
        road = Line(LEFT * 3.5, RIGHT * 3.0, color=DIM, stroke_width=8).shift(UP * 0.8)
        cor = T("Correct on the day that someone wrote it", 22, DIM).next_to(bk, DOWN, buff=0.25)
        self.go(s, 0, FadeIn(bk), Create(road), FadeIn(cor), rt=0.8)
        gate = VGroup(Rectangle(width=0.25, height=1.4, stroke_width=0, fill_color=RED, fill_opacity=0.9), T("Closed road", 22, RED)).arrange(DOWN, buff=0.15).move_to(RIGHT * 3.4 + UP * 0.6)
        nr = T("The city changes a rule: no cars in the old town", 24, INK).next_to(road, UP, buff=0.45)
        self.go(s, 1, FadeIn(nr), FadeIn(gate), rt=0.6)
        mp = maprows([("the guide book", "the tutorial"), ("the new rule", "a new API version"), ("the closed road", "the error")], size=22, buff=0.45).shift(DOWN * 1.2)
        for i in range(3):
            self.mid(s, 2, 0.2 + 0.22 * i, FadeIn(mp[i], shift=UP * 0.15), rt=0.45)
        br = T("The picture breaks: here the SDK stops you at your own door", 24, RED).to_edge(DOWN, buff=0.45)
        self.go(s, 3, FadeIn(br), rt=0.5)
        self.close(s)

        # 3 · Number one: temperature
        s = "one"; self.title(3, "Number one: temperature")
        c = code([("    " + L1, RED)], size=30).shift(UP * 2.0)
        te = T("TypeError before anything is sent", 26, RED).next_to(c, DOWN, buff=0.25)
        self.go(s, 0, FadeIn(c), rt=0.5)
        self.mid(s, 0, 0.5, FadeIn(te), rt=0.4)
        v = VGroup(T("A new API version: 2026-10-21", 26, GOLD), T("a date string the client sends; the server picks the rules", 22, DIM)).arrange(DOWN, buff=0.12).shift(DOWN * 0.1)
        self.go(s, 1, FadeIn(v), rt=0.6)
        sd = T("the anthropic 2.x SDK: sent by default", 24, INK).shift(DOWN * 1.2)
        gone = VGroup(*[T(f"<tt>{x}</tt>", 24, RED) for x in ["temperature", "top_p", "top_k"]]).arrange(RIGHT, buff=0.6).next_to(sd, DOWN, buff=0.25)
        sts = VGroup(*[strike(g) for g in gone])
        self.go(s, 2, FadeIn(sd), FadeIn(gone), rt=0.5)
        self.mid(s, 2, 0.6, Create(sts), rt=0.5)
        r4 = T("the SDK refuses them; the raw API returns error 400, even at default values", 22, RED).to_edge(DOWN, buff=0.75)
        self.go(s, 3, FadeIn(r4), rt=0.5)
        t1 = T("every request: temperature 1.0", 24, GOLD).to_edge(DOWN, buff=0.3)
        self.go(s, 4, FadeIn(t1), rt=0.4)
        self.close(s)

        # 4 · How to steer Claude now
        s = "steer"; self.title(4, "How to steer Claude now")
        q = T("Delete the line. Then how do you steer?", 30, INK).shift(UP * 2.4)
        self.go(s, 0, Write(q), rt=0.7)
        a = card("Tone and length", ["say them in the prompt"], GREEN, w=4.4)
        b = card("effort", ["how hard it thinks: low ... max"], BLUE, w=4.4)
        VGroup(a, b).arrange(RIGHT, buff=0.6).shift(UP * 0.7)
        self.go(s, 1, FadeIn(a), rt=0.5)
        self.go(s, 2, FadeIn(b), rt=0.5)
        o = VGroup(T("OpenAI GPT-6: temperature only with reasoning effort none", 24, GOLD),
                   T("Ollama: still takes temperature; the helper sends it only there", 24, VIOLET)).arrange(DOWN, buff=0.2).shift(DOWN * 1.4)
        self.go(s, 3, FadeIn(o[0]), rt=0.5)
        self.mid(s, 3, 0.55, FadeIn(o[1]), rt=0.4)
        self.close(s)

        # 5 · The temperature 0 myth
        s = "myth"; self.title(5, "The temperature 0 myth")
        q = T("``temperature 0 gives the same answer every time''", 28, INK).shift(UP * 2.4)
        self.go(s, 0, Write(q), rt=0.9)
        no = T("A myth: never fully repeatable on hosted models", 26, RED).next_to(q, DOWN, buff=0.3)
        self.go(s, 1, FadeIn(no), rt=0.5)
        bt = VGroup(*[Rectangle(width=0.7, height=0.5, stroke_color=c, fill_color=c, fill_opacity=0.3) for c in [GOLD, DIM, DIM, DIM, DIM, DIM]]).arrange_in_grid(2, 3, buff=0.1).shift(LEFT * 3.6 + DOWN * 0.6)
        bl = T("your request, in a batch with others", 22, DIM).next_to(bt, DOWN, buff=0.2)
        b1 = Rectangle(width=0.8, height=2.0, stroke_width=0, fill_color=BLUE, fill_opacity=0.85)
        b2 = Rectangle(width=0.8, height=1.95, stroke_width=0, fill_color=VIOLET, fill_opacity=0.85)
        bb = VGroup(b1, b2).arrange(RIGHT, buff=0.5, aligned_edge=DOWN).shift(RIGHT * 2.6 + DOWN * 1.0)
        tl = VGroup(T("token A", 20, BLUE).next_to(b1, DOWN, buff=0.12), T("token B", 20, VIOLET).next_to(b2, DOWN, buff=0.12))
        il = T("a near tie (illustrative)", 20, DIM).next_to(bb, UP, buff=0.2)
        self.go(s, 2, FadeIn(bt), FadeIn(bl), FadeIn(bb), FadeIn(tl), FadeIn(il), rt=0.7)
        self.mid(s, 2, 0.55, b1.animate.stretch_to_fit_height(1.9).align_to(b2, DOWN), b2.animate.stretch_to_fit_height(2.05).align_to(b1, DOWN), rt=0.6)
        self.close(s)

        # 6 · Number two: the key
        s = "two"; self.title(6, "Number two: the key")
        c = code([(L2, GOLD)], size=28).shift(UP * 2.0)
        w = T("This line works. The danger comes later.", 26, INK).next_to(c, DOWN, buff=0.3)
        self.go(s, 0, FadeIn(c), FadeIn(w), rt=0.6)
        g = VGroup(*[Circle(0.18, color=DIM, fill_color=DIM, fill_opacity=0.4) for _ in range(5)]).arrange(RIGHT, buff=0.5).shift(DOWN * 0.4)
        gl = VGroup(*[Line(g[i].get_right(), g[i + 1].get_left(), color=DIM) for i in range(4)])
        g[1].set_fill(RED, 0.9).set_stroke(RED)
        gt = T("one commit: the key lives in git history", 24, RED).next_to(g, DOWN, buff=0.25)
        sp = T("anyone with the repo can spend your money", 22, GOLD).next_to(gt, DOWN, buff=0.15)
        self.go(s, 1, FadeIn(g), Create(gl), FadeIn(gt), rt=0.7)
        self.mid(s, 1, 0.55, FadeIn(sp), rt=0.4)
        fx = code([("client = Anthropic()   # reads ANTHROPIC_API_KEY", GREEN)], size=24).to_edge(DOWN, buff=0.45)
        self.go(s, 2, FadeIn(fx), rt=0.5)
        self.close(s)

        # 7 · Number three: content[0]
        s = "three"; self.title(7, "Number three: content[0]")
        c = code([(L3, VIOLET)], size=28).shift(UP * 2.0)
        q = T("It works on some calls. Why only some? Pause, and make a guess.", 24, VIOLET).next_to(c, DOWN, buff=0.3)
        self.go(s, 0, FadeIn(c), rt=0.5)
        self.mid(s, 0, 0.45, FadeIn(q), rt=0.4)
        bl = toks(["content[0]: thinking", "content[1]: text"], VIOLET, size=24, h=0.65).shift(DOWN * 0.3)
        bl[1][0].set_color(GREEN)
        self.go(s, 1, FadeOut(q), FadeIn(bl), rt=0.6)
        nt = T("item 0 is the thinking block: it has no text", 24, RED).next_to(bl, DOWN, buff=0.3)
        self.go(s, 2, FadeIn(nt), Indicate(bl[0], color=RED), rt=0.6)
        fx = code([('"".join(b.text for b in resp.content if b.type == "text")', GREEN)], size=24).to_edge(DOWN, buff=0.45)
        self.go(s, 3, FadeIn(fx), rt=0.5)
        self.close(s)

        # 8 · Check the result
        s = "check"; self.title(8, "Check the result")
        c = code(["print(resp.stop_reason, resp.usage)"], size=26).shift(UP * 2.0)
        self.go(s, 0, FadeIn(c), rt=0.6)
        rows = VGroup(T("end_turn: the model finished normally", 24, GREEN), T("usage: the token counts that you pay for", 24, GOLD),
                      T("request ID: unique to this call; quote it in a support ticket", 24, BLUE)).arrange(DOWN, buff=0.2, aligned_edge=LEFT).shift(UP * 0.4)
        for i in range(3):
            self.mid(s, 1, 0.1 + 0.28 * i, FadeIn(rows[i], shift=RIGHT * 0.2), rt=0.4)
        cap = VGroup(Rectangle(width=4.0, height=0.5, stroke_width=0, fill_color=VIOLET, fill_opacity=0.7), Rectangle(width=3.0, height=0.5, stroke_width=0, fill_color=GREEN, fill_opacity=0.7)).arrange(RIGHT, buff=0).shift(DOWN * 1.3)
        cl = VGroup(T("hidden thinking", 20, VIOLET).next_to(cap[0], DOWN, buff=0.1), T("visible answer", 20, GREEN).next_to(cap[1], DOWN, buff=0.1))
        ml = T("max_tokens: one cap", 22, INK).next_to(cap, UP, buff=0.15)
        self.go(s, 2, FadeIn(cap), FadeIn(cl), FadeIn(ml), rt=0.6)
        e = T("stop_reason max_tokens, empty text: raise max_tokens, and try again", 22, RED).to_edge(DOWN, buff=0.35)
        self.go(s, 3, FadeIn(e), cap[0].animate.stretch_to_fit_width(7.0).align_to(cap, LEFT), cap[1].animate.set_opacity(0), rt=0.7)
        self.close(s)

        # 9 · The moral
        s = "moral"; self.title(9, "The moral")
        q = T("The tutorial was right once. Then the rules changed under it.", 28, INK).shift(UP * 2.3)
        self.go(s, 0, Write(q), rt=0.9)
        rows = numbered([("No temperature", RED), ("No key in the code", GOLD), ("Text blocks picked by their type", VIOLET)], size=28).shift(UP * 0.2)
        hl = T("the shared helper already does all three", 24, GREEN).next_to(rows, DOWN, buff=0.35)
        for i in range(3):
            self.mid(s, 1, 0.05 + 0.2 * i, FadeIn(rows[i], shift=RIGHT * 0.2), rt=0.4)
        self.mid(s, 1, 0.65, FadeIn(hl), rt=0.4)
        m = T("A tutorial carries a date, even when it shows none", 28, GOLD).to_edge(DOWN, buff=0.6)
        self.go(s, 2, FadeIn(m), rt=0.5)
        self.close(s)
