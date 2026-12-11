"""3Blue1Brown-style twin of "One Claude stream, event by event" (w03d3-wire), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
Server-sent events: one HTTP response kept open, many small JSON events. The analogy is a freight train: engine = message_start,
sign cars = content_block_start/stop, cargo = deltas, totals car = message_delta, last car = message_stop; a ping is the
empty car that only says the track is alive.
render: TIMELINE=.../w03d3-wire.timeline.json manim -r 2560,1440 --fps 30 w03d3-wire.manim.py StreamWire"""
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
def ev(name, extra="", color=BLUE, size=22):
    return VGroup(T(f"<tt>{name}</tt>", size, color), T(extra, size - 2, DIM)).arrange(RIGHT, buff=0.25)


class StreamWire(Scene):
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
        # 1 · What comes over the wire?
        s = "ask"; self.title(1, "What comes over the wire?")
        wd = T("Your bill is due on the 20th.", 32, INK).shift(UP * 1.4)
        self.go(s, 0, AddTextLetterByLetter(wd), rt=1.6)
        a = T("one long text?", 28, BLUE).shift(LEFT * 3.0 + DOWN * 0.2)
        b = T("many small messages?", 28, GOLD).shift(RIGHT * 3.0 + DOWN * 0.2)
        q = T("What comes over the wire? Pause, and make a guess.", 26, VIOLET).to_edge(DOWN, buff=0.5)
        self.go(s, 1, FadeIn(a), FadeIn(b), rt=0.5)
        self.mid(s, 1, 0.5, FadeIn(q), rt=0.4)
        self.close(s)

        # 2 · Server-sent events
        s = "sse"; self.title(2, "Server-sent events")
        h = T("Server-sent events (SSE): both providers", 30, INK).shift(UP * 2.4)
        sv = node("Claude", GOLD, w=2.2).shift(LEFT * 4.8 + UP * 0.9)
        yc = node("Your code", INK, w=2.4).shift(RIGHT * 4.8 + UP * 0.9)
        pipe = Line(sv.get_right(), yc.get_left(), color=DIM, stroke_width=10)
        self.go(s, 0, Write(h), FadeIn(sv), FadeIn(yc), rt=0.8)
        pl = T("one HTTP response, kept open", 22, DIM).next_to(pipe, UP, buff=0.2)
        dots = VGroup(*[Dot(radius=0.09, color=BLUE) for _ in range(6)]).arrange(RIGHT, buff=0.7).move_to(pipe)
        self.go(s, 1, Create(pipe), FadeIn(pl), rt=0.5)
        self.mid(s, 1, 0.4, LaggedStart(*[FadeIn(d, shift=RIGHT * 0.3) for d in dots], lag_ratio=0.15), rt=1.0)
        w = code([("event: content_block_delta", BLUE), ('data: {"delta": {"text": "Your bill"}}', INK)], size=24).shift(DOWN * 1.0)
        self.go(s, 2, FadeIn(w), rt=0.5)
        qk = T("Quarkus SSE: the same protocol", 24, GREEN).to_edge(DOWN, buff=0.5)
        self.go(s, 3, FadeIn(qk), rt=0.4)
        self.close(s)

        # 3 · A freight train
        s = "train"; self.title(3, "A freight train")
        def car(lbl, c, w=1.35):
            b = RoundedRectangle(corner_radius=0.08, width=w, height=0.75, stroke_color=c, fill_color=c, fill_opacity=0.2)
            return VGroup(b, T(lbl, 19, c).move_to(b))
        spec = [("engine", GOLD), ("sign", VIOLET), ("cargo", BLUE), ("cargo", BLUE), ("sign", VIOLET), ("totals", GREEN), ("last", RED)]
        tr = VGroup(*[car(a, c) for a, c in spec]).arrange(RIGHT, buff=0.12).shift(UP * 1.2)
        st = T("Car by car, past your station", 24, DIM).next_to(tr, UP, buff=0.3)
        self.go(s, 0, FadeIn(st), rt=0.4)
        self.mid(s, 0, 0.2, LaggedStart(*[FadeIn(c, shift=LEFT * 0.4) for c in tr], lag_ratio=0.15), rt=1.6)
        lbl = VGroup(T("empty cargo list", 18, DIM).next_to(tr[0], DOWN, buff=0.15), T("opens a group", 18, DIM).next_to(tr[1], DOWN, buff=0.15),
                     T("pieces", 18, DIM).next_to(VGroup(tr[2], tr[3]), DOWN, buff=0.15), T("closes it", 18, DIM).next_to(tr[4], DOWN, buff=0.15))
        self.go(s, 1, LaggedStart(*[FadeIn(x) for x in lbl], lag_ratio=0.4), rt=2.0)
        mp = maprows([("engine", "message_start"), ("sign cars", "content_block_start / stop"), ("cargo", "the deltas"),
                      ("totals car", "message_delta"), ("last car", "message_stop")], size=22, cols=2, buff=0.8).shift(DOWN * 1.0)
        for i in range(5):
            self.mid(s, 2, 0.1 + 0.17 * i, FadeIn(mp[i], shift=UP * 0.15), rt=0.4)
        br = T("The picture breaks: a stream sends an empty car, a <tt>ping</tt>, only to say alive", 22, RED).to_edge(DOWN, buff=0.35)
        self.go(s, 3, FadeIn(br), rt=0.5)
        self.close(s)

        # 4 · One short reply, event by event
        s = "order"; self.title(4, "One short reply, event by event")
        rows = [ev("message_start", "content: []", GOLD), ev("content_block_start", "thinking", VIOLET), ev("thinking_delta", "", VIOLET),
                ev("content_block_stop", "", VIOLET), ev("content_block_start", "text", BLUE), ev("text_delta", '"Your bill"', BLUE),
                ev("text_delta", '" is due"', BLUE), ev("text_delta", '" on the 20th."', BLUE), ev("content_block_stop", "", BLUE),
                ev("message_delta", "stop_reason, usage", GREEN), ev("message_stop", "", RED)]
        g = VGroup(*rows).arrange(DOWN, buff=0.1, aligned_edge=LEFT).shift(LEFT * 3.0 + DOWN * 0.2)
        h = T("One short reply, as the real events", 26, INK).shift(UP * 2.6)
        self.go(s, 0, Write(h), rt=0.7)
        self.go(s, 1, FadeIn(g[0], shift=RIGHT * 0.15), rt=0.4)
        self.go(s, 2, LaggedStart(*[FadeIn(r, shift=RIGHT * 0.15) for r in g[1:4]], lag_ratio=0.4), rt=1.2)
        ns = T("no text at all", 20, VIOLET).next_to(g[2], RIGHT, buff=1.2)
        self.mid(s, 2, 0.55, FadeIn(ns), rt=0.4)
        pieces = ["Your bill", "Your bill is due", "Your bill is due on the 20th."]
        sc = VGroup(*[T(p, 28, INK) for p in pieces])
        for p in sc:
            p.move_to(RIGHT * 3.6 + UP * 0.4).align_to(RIGHT * 1.6, LEFT)
        self.go(s, 3, FadeIn(g[4]), rt=0.3)
        for i in range(3):
            self.mid(s, 3, 0.15 + 0.22 * i, FadeIn(g[5 + i], shift=RIGHT * 0.15), (FadeIn(sc[0]) if i == 0 else Transform(sc[0], sc[i])), rt=0.4)
        self.go(s, 4, FadeIn(g[8]), FadeIn(g[9], shift=RIGHT * 0.15), rt=0.5)
        self.mid(s, 4, 0.6, FadeIn(g[10], shift=RIGHT * 0.15), rt=0.4)
        tt = T("time to first token includes the thinking", 24, GOLD).shift(RIGHT * 3.4 + DOWN * 1.4)
        self.go(s, 5, Indicate(g[1:4], color=VIOLET), FadeIn(tt), rt=0.8)
        self.close(s)

        # 5 · Four kinds of delta
        s = "deltas"; self.title(5, "Four kinds of delta")
        h = T("Each delta: one small piece, with a type", 30, INK).shift(UP * 2.4)
        self.go(s, 0, Write(h), rt=0.8)
        rows = VGroup(T("<tt>text_delta</tt>: the visible answer", 26, BLUE),
                      T("<tt>input_json_delta</tt>: a tool input; join, then parse at block stop", 26, GOLD),
                      T("<tt>thinking_delta</tt>, <tt>signature_delta</tt>: thinking blocks", 26, VIOLET)).arrange(DOWN, buff=0.4, aligned_edge=LEFT).shift(UP * 0.3)
        self.go(s, 1, FadeIn(rows[0], shift=RIGHT * 0.2), rt=0.4)
        pj = toks(['!\\texttt{\\{"amou}', '!\\texttt{nt": 4}', '!\\texttt{2\\}}'], GOLD, size=22, h=0.55).shift(DOWN * 1.4)
        pl = T("partial JSON: wait for block stop", 22, GOLD).next_to(pj, RIGHT, buff=0.4)
        self.go(s, 2, FadeIn(rows[1], shift=RIGHT * 0.2), rt=0.4)
        self.mid(s, 2, 0.45, FadeIn(pj), FadeIn(pl), rt=0.5)
        sg = T("signature: Claude can check that nobody changed the thinking", 22, VIOLET).to_edge(DOWN, buff=0.45)
        self.go(s, 3, FadeIn(rows[2], shift=RIGHT * 0.2), rt=0.4)
        self.mid(s, 3, 0.5, FadeIn(sg), rt=0.4)
        self.close(s)

        # 6 · Pings, errors, new types
        s = "extras"; self.title(6, "Pings, errors, new types")
        p = card("ping", ["the connection is alive"], DIM, w=3.6)
        e = card("error", ["a failure, any time"], RED, w=3.6)
        VGroup(p, e).arrange(RIGHT, buff=0.8).shift(UP * 1.3)
        self.go(s, 0, FadeIn(p), FadeIn(e), rt=0.6)
        n = VGroup(T("a new type: skip it", 26, GOLD), T("never crash on it", 26, GREEN)).arrange(RIGHT, buff=0.8).shift(DOWN * 0.4)
        self.go(s, 1, FadeIn(n), rt=0.5)
        u = T("<tt>message_delta</tt> carries the usage so far: keep the last one", 24, BLUE).shift(DOWN * 1.8)
        self.go(s, 2, FadeIn(u), rt=0.5)
        self.close(s)

        # 7 · The loop in Python
        s = "loops"; self.title(7, "The loop in Python")
        h = T("In Python, you rarely touch the raw events", 28, INK).shift(UP * 2.5)
        self.go(s, 0, Write(h), rt=0.7)
        c = code(["with client.messages.stream(...) as s:", "    for text in s.text_stream:", "        print(text, end=\"\", flush=True)",
                  ("final = s.get_final_message()", GREEN)], size=24).shift(LEFT * 2.0 + UP * 0.6)
        c[1][3].set_opacity(0)
        ps = T("plain strings: no pings, no thinking", 22, BLUE).next_to(c, RIGHT, buff=0.3).shift(UP * 0.3)
        self.go(s, 1, FadeIn(c), FadeIn(ps), rt=0.6)
        fu = T("usage and stop_reason", 22, GREEN).next_to(ps, DOWN, buff=0.4).align_to(ps, LEFT)
        self.go(s, 2, c[1][3].animate.set_opacity(1), FadeIn(fu), rt=0.5)
        o = VGroup(T("OpenAI Responses: <tt>stream=True</tt>, print the delta of each output text event", 22, INK),
                   T("Ollama: a chunk can carry an empty delta; the counts arrive in a last chunk", 22, VIOLET)).arrange(DOWN, buff=0.15).to_edge(DOWN, buff=0.4)
        self.go(s, 3, FadeIn(o[0]), rt=0.4)
        self.mid(s, 3, 0.5, FadeIn(o[1]), rt=0.4)
        self.close(s)

        # 8 · One forgotten flush
        s = "flush"; self.title(8, "One forgotten flush")
        c = code(['print(text, end="", flush=True)'], size=30).shift(UP * 2.0)
        self.go(s, 0, FadeIn(c), rt=0.5)
        chain_ = VGroup(*[node(x, cl, w=2.4, h=0.75, size=22) for x, cl in [("The model", GOLD), ("Your code", INK), ("A buffer", RED), ("The screen", BLUE)]]).arrange(RIGHT, buff=0.6).shift(DOWN * 0.1)
        ars = VGroup(*[arr(chain_[i], chain_[i + 1]) for i in range(3)])
        bl = T("without it: a blank screen again", 24, RED).next_to(chain_, DOWN, buff=0.35)
        self.go(s, 1, FadeIn(chain_), Create(ars), FadeIn(bl), rt=0.8)
        ev_ = T("Every layer must pass each piece on at once. One forgotten flush is enough.", 24, GOLD).to_edge(DOWN, buff=0.5)
        self.go(s, 2, FadeIn(ev_), Indicate(chain_[2], color=RED), rt=0.7)
        self.close(s)

        # 9 · The moral
        s = "moral"; self.title(9, "The moral")
        a = T("Events arrive in order.", 34, INK).shift(UP * 1.4)
        self.go(s, 0, Write(a), rt=0.6)
        rows = numbered([("Print the text as it comes", BLUE), ("Skip the types that you do not know", GOLD), ("Read the usage at the end", GREEN)], size=28).shift(DOWN * 0.6)
        for i in range(3):
            self.mid(s, 1, 0.05 + 0.25 * i, FadeIn(rows[i], shift=RIGHT * 0.2), rt=0.4)
        self.close(s)
