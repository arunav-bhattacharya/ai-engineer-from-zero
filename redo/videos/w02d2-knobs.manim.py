"""3Blue1Brown-style twin of "Where temperature went in 2026" (w02d2-knobs), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
Facts (as of October 2026): API version 2026-10-21 rejects temperature, top_p, top_k with a 400; no setting replaces them (tone in the prompt; effort sets only how hard the model works); GPT-6 rejects temperature
and top_p unless reasoning effort is none; the newest Gemini ignores sampling values (its thinking level is a separate setting). anthropic SDK 2.x has no
temperature argument. April 2026: Cursor sent temperature to Claude Opus 4.7 on Amazon Bedrock, 400, fixed the same day.
render: TIMELINE=.../w02d2-knobs.timeline.json manim -r 2560,1440 --fps 30 w02d2-knobs.manim.py TemperatureKnobs"""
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

class TemperatureKnobs(Scene):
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
        # 1 · One client, two models
        s = "ask"; self.title(1, "One client, two models")
        cl = node("Your PayRiver client", BLUE, w=4.0).shift(LEFT * 3.6)
        ol = node("Ollama", GREEN, w=2.6).shift(RIGHT * 3.0 + UP * 1.2)
        hm = node("The newest hosted model", VIOLET, w=4.4).shift(RIGHT * 3.0 + DOWN * 1.2)
        a1 = Arrow(cl.get_right(), ol.get_left(), buff=0.1, color=DIM, stroke_width=3)
        a2 = Arrow(cl.get_right(), hm.get_left(), buff=0.1, color=DIM, stroke_width=3)
        tag = T("temperature: 0.2, on every request", 28, GOLD).next_to(cl, UP, buff=0.4)
        ok = T("works", 28, GREEN).next_to(ol, UP, buff=0.2)
        self.go(s, 0, FadeIn(cl), FadeIn(ol), GrowArrow(a1), rt=0.8)
        self.mid(s, 0, 0.45, FadeIn(tag), FadeIn(ok), rt=0.6)
        q = T("Same client, newest hosted model: what happens?", 32, INK).to_edge(DOWN, buff=1.0)
        g = T("Pause, and make a guess.", 30, VIOLET).next_to(q, DOWN, buff=0.25)
        self.go(s, 1, FadeIn(hm), GrowArrow(a2), rt=0.7)
        self.mid(s, 1, 0.3, Write(q), rt=0.8)
        self.mid(s, 1, 0.7, FadeIn(g), rt=0.5)
        self.close(s)

        # 2 · The big three
        s = "three"; self.title(2, "The big three")
        h = T("The vendors fixed sampling. On Claude, nothing takes its place", 30, INK).shift(UP * 2.4)
        self.go(s, 0, Write(h), rt=1.0)
        asof = T("As of October 2026", 24, DIM).next_to(h, DOWN, buff=0.2)
        c1 = card("Claude 5.5", ["temperature, top_p, top_k: 400", "no setting changes randomness"], GOLD, w=4.1, size=24)
        c2 = card("GPT-6", ["temperature, top_p: 400", "unless reasoning effort is none", "only some models allow none"], GREEN, w=4.1, size=24)
        c3 = card("Newest Gemini", ["sampling values: ignored", "thinking level: a separate setting"], BLUE, w=4.1, size=24)
        cs = VGroup(c1, c2, c3).arrange(RIGHT, buff=0.25, aligned_edge=UP).shift(DOWN * 0.6)
        self.go(s, 1, FadeIn(asof), FadeIn(c1, shift=UP * 0.2), rt=0.7)
        self.go(s, 2, FadeIn(c2, shift=UP * 0.2), rt=0.7)
        self.go(s, 3, FadeIn(c3, shift=UP * 0.2), rt=0.7)
        self.close(s)

        # 3 · The client library
        s = "sdk"; self.title(3, "The client library")
        old = node("Old code", INK, w=2.6).shift(LEFT * 4.6 + UP * 1.2)
        sdk = node("anthropic Python SDK 2.x", BLUE, w=4.4).shift(UP * 1.2)
        cla = node("Claude", GOLD, w=2.4).shift(RIGHT * 4.6 + UP * 1.2)
        a1, a2 = arr(old, sdk), arr(sdk, cla)
        x = Cross(a2, stroke_color=RED, stroke_width=5).scale(0.5)
        n1 = T("No temperature argument at all", 30, RED).shift(DOWN * 0.1)
        n2 = T("fails before it sends anything", 28, RED).next_to(n1, DOWN, buff=0.2)
        self.go(s, 0, FadeIn(old), FadeIn(sdk), FadeIn(cla), Create(a1), Create(a2), rt=0.9)
        self.mid(s, 0, 0.35, Write(n1), rt=0.8)
        self.mid(s, 0, 0.7, FadeIn(n2), Create(x), rt=0.6)
        ef = VGroup(*[node(l, GREEN, w=1.6, h=0.6, size=22) for l in ["low", "medium", "high", "max"]]).arrange(RIGHT, buff=0.2)
        eff = VGroup(T("Effort, how hard it works:", 28, GREEN), ef).arrange(RIGHT, buff=0.3).shift(DOWN * 1.6)
        self.go(s, 1, FadeIn(eff, shift=UP * 0.2), rt=0.7)
        note = T("Anthropic: temperature 0 never guaranteed identical outputs", 28, GOLD).to_edge(DOWN, buff=0.45)
        self.go(s, 2, Write(note), rt=1.0)
        self.close(s)

        # 4 · A real failure
        s = "cursor"; self.title(4, "A real failure")
        h = T("April 2026: real code hits the wall", 34, INK).shift(UP * 2.4)
        cu = node("Cursor", BLUE, w=2.4).shift(LEFT * 4.6 + UP * 0.6)
        bd = node("Amazon Bedrock", GOLD, w=3.2).shift(UP * 0.6)
        op = node("Claude Opus 4.7", VIOLET, w=3.4).shift(RIGHT * 4.4 + UP * 0.6)
        a1, a2 = arr(cu, bd), arr(bd, op)
        snd = T("sends: temperature", 26, GOLD).next_to(a1, UP, buff=0.25)
        self.go(s, 0, Write(h), FadeIn(cu), FadeIn(bd), FadeIn(op), Create(a1), Create(a2), rt=1.0)
        self.mid(s, 0, 0.6, FadeIn(snd), rt=0.5)
        err = T("400: temperature is deprecated for this model", 30, RED).shift(DOWN * 0.9)
        ev = T("every request failed", 26, RED).next_to(err, DOWN, buff=0.2)
        self.go(s, 1, Write(err), a2.animate.set_color(RED), rt=0.8)
        self.mid(s, 1, 0.5, FadeIn(ev), rt=0.5)
        fx = T("fixed the same day: the parameter removed", 30, GREEN).to_edge(DOWN, buff=0.5)
        self.go(s, 2, FadeIn(fx), FadeOut(snd), a2.animate.set_color(GREEN), rt=0.7)
        self.close(s)

        # 5 · A universal remote
        s = "remote"; self.title(5, "A universal remote")
        h = T("Every command carries one extra code: set the volume", 30, INK).shift(UP * 2.4)
        rm = node("A universal remote", BLUE, w=3.6).shift(LEFT * 4.0 + UP * 0.6)
        tv1 = node("Old television", GREEN, w=3.2).shift(RIGHT * 2.6 + UP * 1.4)
        tv2 = node("New television", VIOLET, w=3.2).shift(RIGHT * 2.6 + DOWN * 0.2)
        b1 = Arrow(rm.get_right(), tv1.get_left(), buff=0.1, color=DIM, stroke_width=3)
        b2 = Arrow(rm.get_right(), tv2.get_left(), buff=0.1, color=DIM, stroke_width=3)
        self.go(s, 0, Write(h), FadeIn(rm), rt=0.9)
        acc = T("accepted", 26, GREEN).next_to(tv1, RIGHT, buff=0.25)
        rej = T("whole command rejected", 26, RED).next_to(tv2, DOWN, buff=0.2)
        self.go(s, 1, FadeIn(tv1), GrowArrow(b1), FadeIn(acc), rt=0.7)
        self.mid(s, 1, 0.35, FadeIn(tv2), GrowArrow(b2), rt=0.6)
        self.mid(s, 1, 0.55, b2.animate.set_color(RED), FadeIn(rej), rt=0.6)
        pairs = [("the remote", "your shared client"), ("the extra code", "temperature"),
                 ("the new television", "the newest hosted model"), ("the rejected command", "the 400 error")]
        rows = VGroup(*[VGroup(T(a, 26, GOLD), MathTex(r"\rightarrow", color=DIM), T(b, 26, BLUE)).arrange(RIGHT, buff=0.3) for a, b in pairs])
        rows.arrange_in_grid(rows=2, cols=2, buff=(0.8, 0.25), col_alignments="ll").to_edge(DOWN, buff=0.4)
        for i in range(4):
            self.mid(s, 2, 0.1 + 0.2 * i, FadeIn(rows[i], shift=RIGHT * 0.2), rt=0.5)
        self.close(s)

        # 6 · The common mistake
        s = "mistake"; self.title(6, "The common mistake")
        sh = node("shared client: temperature always on", RED, w=6.0).shift(UP * 2.0)
        self.go(s, 0, FadeIn(sh), rt=0.6)
        mo = T("months on Ollama: works", 28, GREEN).shift(UP * 0.9 + LEFT * 3.0)
        up = T("a model upgrade: every call a 400", 28, RED).shift(UP * 0.9 + RIGHT * 3.0)
        self.go(s, 1, FadeIn(mo), rt=0.5)
        self.mid(s, 1, 0.5, FadeIn(up), rt=0.5)
        rq = node("A request per provider", BLUE, w=4.2).shift(LEFT * 3.6 + DOWN * 0.7)
        lo = node("Ollama, local", GREEN, w=3.0).shift(RIGHT * 2.4 + DOWN * 0.1)
        ho = node("Hosted model", VIOLET, w=3.0).shift(RIGHT * 2.4 + DOWN * 1.5)
        l1 = Arrow(rq.get_right(), lo.get_left(), buff=0.1, color=DIM, stroke_width=3)
        l2 = Arrow(rq.get_right(), ho.get_left(), buff=0.1, color=DIM, stroke_width=3)
        t1 = T("sampling dials", 22, GREEN).next_to(lo, RIGHT, buff=0.2)
        t2 = T("the tone in the prompt", 22, VIOLET).next_to(ho, RIGHT, buff=0.2)
        self.go(s, 2, FadeIn(rq), FadeIn(lo), GrowArrow(l1), FadeIn(t1), rt=0.8)
        self.go(s, 3, FadeIn(ho), GrowArrow(l2), FadeIn(t2), rt=0.7)
        pf = T("a dial in the SDK is no proof the model accepts it", 28, GOLD).to_edge(DOWN, buff=0.45)
        self.mid(s, 3, 0.45, FadeIn(pf), rt=0.6)
        self.close(s)

        # 7 · The moral
        s = "moral"; self.title(7, "The moral")
        q = T("Old client, newest model: every call fails, until temperature goes", 30, INK).shift(UP * 2.4)
        self.go(s, 0, Write(q), rt=1.0)
        i1 = card("As an idea", ["temperature explains", "why answers vary"], VIOLET, w=5.0)
        i2 = card("As a dial", ["works on local and", "open-weight models"], GREEN, w=5.0)
        VGroup(i1, i2).arrange(RIGHT, buff=0.5).shift(UP * 0.3)
        self.go(s, 1, FadeIn(i1, shift=UP * 0.2), rt=0.6)
        self.mid(s, 1, 0.5, FadeIn(i2, shift=UP * 0.2), rt=0.6)
        h = T("Hosted: clear prompts, structured output, check the result in code", 28, GOLD).shift(DOWN * 1.5)
        self.go(s, 2, Write(h), rt=0.9)
        n = T("Next: Context window", 28, BLUE).to_edge(DOWN, buff=0.5)
        self.go(s, 3, FadeIn(n), rt=0.4)
        self.close(s)
