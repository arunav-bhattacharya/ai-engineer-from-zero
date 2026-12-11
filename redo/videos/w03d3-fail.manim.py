"""3Blue1Brown-style twin of "When a stream fails after HTTP 200" (w03d3-fail), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
A stream returns 200 first, then events; a failure arrives as an error event (overloaded_error, 529 on a normal call). The SDK
retries never start. In the Python SDK it comes up as a plain APIStatusError with status_code 200. The analogy is a phone call
that drops. Claude 4.6 and later reject a list that ends with an assistant turn.
render: TIMELINE=.../w03d3-fail.timeline.json manim -r 2560,1440 --fps 30 w03d3-fail.manim.py StreamFails"""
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
class StreamFails(Scene):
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
        # 1 · Is HTTP 200 safe?
        s = "ask"; self.title(1, "Is HTTP 200 safe?")
        yc = node("Your code", INK, w=2.4).shift(LEFT * 4.6 + UP * 1.0)
        cl = node("Claude", GOLD, w=2.2).shift(RIGHT * 2.0 + UP * 1.0)
        nc = T("A normal call: one answer, at one moment", 24, DIM).next_to(VGroup(yc, cl), UP, buff=0.3)
        self.go(s, 0, FadeIn(yc), FadeIn(cl), Create(arr(yc, cl)), FadeIn(nc), rt=0.8)
        ok = T("HTTP 200", 30, GREEN).next_to(cl, RIGHT, buff=0.5)
        q = T("Is the reply safe now? Pause, and make a guess.", 26, VIOLET).shift(DOWN * 1.2)
        self.go(s, 1, FadeIn(ok), rt=0.5)
        self.mid(s, 1, 0.55, FadeIn(q), rt=0.4)
        self.close(s)

        # 2 · A failure after 200
        s = "late"; self.title(2, "A failure after 200")
        h = T("200 first. Then the events.", 30, INK).shift(UP * 2.4)
        tl = Line(LEFT * 6.0, RIGHT * 6.0, color=DIM).shift(UP * 0.6)
        ok = VGroup(Dot(color=GREEN), T("HTTP 200", 22, GREEN)).arrange(UP, buff=0.15).move_to(LEFT * 5.4 + UP * 1.0)
        evs = VGroup(*[Rectangle(width=0.9, height=0.45, stroke_color=BLUE, fill_color=BLUE, fill_opacity=0.25) for _ in range(5)]).arrange(RIGHT, buff=0.2).next_to(ok, RIGHT, buff=0.4).align_to(tl, DOWN).shift(UP * 0.05)
        self.go(s, 0, Write(h), Create(tl), FadeIn(ok), rt=0.8)
        self.mid(s, 0, 0.5, LaggedStart(*[FadeIn(e) for e in evs], lag_ratio=0.2), rt=0.9)
        tx = T("“Your late fee is”", 26, INK).shift(DOWN * 0.6 + LEFT * 2.0)
        er = VGroup(Rectangle(width=1.6, height=0.45, stroke_color=RED, fill_color=RED, fill_opacity=0.35), T("event: error", 20, RED)).arrange(ORIGIN).next_to(evs, RIGHT, buff=0.2)
        ml = T("A failure can arrive later, mid-reply", 24, RED).next_to(er, DOWN, buff=0.3)
        self.go(s, 1, FadeIn(tx), FadeIn(er), FadeIn(ml), rt=0.6)
        ov = VGroup(T("<tt>overloaded_error</tt>", 26, RED), T("a normal call: 529", 22, DIM)).arrange(DOWN, buff=0.15).shift(DOWN * 2.0 + RIGHT * 2.0)
        self.go(s, 2, FadeIn(ov), rt=0.5)
        self.close(s)

        # 3 · Two things already true
        s = "already"; self.title(3, "Two things already true")
        h = T("By then, two things are already true", 30, INK).shift(UP * 2.4)
        self.go(s, 0, Write(h), rt=0.8)
        a = card("The HTTP layer said: success", ["SDK retries: never start"], RED, w=5.2)
        b = card("The user", ["halfway through an answer"], GOLD, w=5.2)
        VGroup(a, b).arrange(RIGHT, buff=0.6).shift(DOWN * 0.1)
        self.go(s, 1, FadeIn(a), rt=0.5)
        self.go(s, 2, FadeIn(b), rt=0.5)
        self.close(s)

        # 4 · Which except runs?
        s = "except"; self.title(4, "Which except runs?")
        c1 = code(["except anthropic.OverloadedError:"], size=26).shift(UP * 1.9)
        q = T("Does it run? Pause, and make a guess.", 24, VIOLET).next_to(c1, DOWN, buff=0.25)
        self.go(s, 0, FadeIn(c1), rt=0.6)
        self.mid(s, 0, 0.6, FadeIn(q), rt=0.4)
        nr = T("never runs", 24, RED).next_to(c1, RIGHT, buff=0.3)
        pl = T("a plain <tt>APIStatusError</tt>", 26, GOLD).shift(UP * 0.2)
        self.go(s, 1, FadeOut(q), FadeIn(nr), Create(strike(c1[1])), FadeIn(pl), rt=0.6)
        sc = code([("e.status_code == 200", INK), ('e.body: "overloaded_error"', RED)], size=24).next_to(pl, DOWN, buff=0.3)
        self.go(s, 2, FadeIn(sc), rt=0.5)
        fx = code([("except anthropic.APIStatusError as e:", GREEN)], size=26).to_edge(DOWN, buff=0.45)
        self.go(s, 3, FadeIn(fx), rt=0.5)
        self.close(s)

        # 5 · The line drops
        s = "phone"; self.title(5, "The line drops")
        you = node("You", GOLD, w=2.0).shift(LEFT * 4.6 + UP * 1.0)
        ot = node("The other person", BLUE, w=3.4).shift(RIGHT * 3.6 + UP * 1.0)
        ln = DashedLine(you.get_right(), ot.get_left(), color=DIM)
        sf = T("“So the fee is...”", 24, INK).next_to(ln, UP, buff=0.2)
        cut = Cross(Square(0.4), stroke_color=RED, stroke_width=6).move_to(ln.get_center())
        self.go(s, 0, FadeIn(you), FadeIn(ot), Create(ln), FadeIn(sf), rt=0.6)
        self.mid(s, 0, 0.55, Create(cut), rt=0.4)
        cb = T("“Where were we? The fee...”: both of you remember", 24, GREEN).shift(DOWN * 0.2)
        self.go(s, 1, FadeOut(cut), FadeIn(cb), rt=0.5)
        br = T("The picture breaks: a stream has no built-in resume", 26, RED).shift(DOWN * 1.2)
        self.go(s, 2, FadeIn(br), rt=0.5)
        op = VGroup(T("restart the call", 24, INK), T("or ask it to continue from the text that you saved", 24, GOLD)).arrange(DOWN, buff=0.12).to_edge(DOWN, buff=0.4)
        self.go(s, 3, FadeIn(op), rt=0.5)
        self.close(s)

        # 6 · What did the user see?
        s = "choose"; self.title(6, "What did the user see?")
        h = T("It depends on what the user already saw", 30, INK).shift(UP * 2.4)
        self.go(s, 0, Write(h), rt=0.8)
        rows = numbered([("nothing shown: retry the call", GREEN), ("some text: clear and restart, or keep it, marked: cut off", GOLD),
                         ("keep it: ask Claude to continue", BLUE)], size=26).shift(UP * 0.6)
        self.go(s, 1, FadeIn(rows[0], shift=RIGHT * 0.2), rt=0.5)
        self.go(s, 2, FadeIn(rows[1], shift=RIGHT * 0.2), rt=0.5)
        um = code(['user: "...ended with [the text so far].', '       Continue from where you left off."'], size=22).shift(DOWN * 1.6)
        self.go(s, 3, FadeIn(rows[2], shift=RIGHT * 0.2), rt=0.5)
        self.mid(s, 3, 0.45, FadeIn(um), rt=0.5)
        self.close(s)

        # 7 · Our broken stream
        s = "example"; self.title(7, "Our broken stream")
        sc = RoundedRectangle(corner_radius=0.15, width=7.0, height=2.4, stroke_color=DIM, fill_color=INK, fill_opacity=0.04).shift(UP * 0.9)
        t1 = T("Late fees can be removed when...", 26, INK).move_to(sc).align_to(sc, LEFT).shift(RIGHT * 0.4 + UP * 0.6)
        n33 = T("33 characters on screen", 22, DIM).next_to(sc, UP, buff=0.15)
        self.go(s, 0, FadeIn(sc), FadeIn(t1), FadeIn(n33), rt=0.6)
        t2 = T("You can ask support for a refund of...", 26, RED).next_to(t1, DOWN, buff=0.3, aligned_edge=LEFT)
        sr = T("A silent retry: a second, different answer", 24, RED).next_to(sc, DOWN, buff=0.3)
        self.go(s, 1, FadeIn(t2), FadeIn(sr), rt=0.6)
        mk = T("[cut off]", 24, GOLD).next_to(t1, RIGHT, buff=0.2)
        sf = VGroup(T("Mark it cut off. Keep it out of the history.", 22, GREEN), T("Then restart, or continue from the saved text.", 22, GREEN)).arrange(DOWN, buff=0.1).to_edge(DOWN, buff=0.4)
        self.go(s, 2, FadeOut(t2), FadeOut(sr), FadeIn(mk), rt=0.5)
        self.mid(s, 2, 0.3, FadeIn(sf), rt=0.5)
        self.close(s)

        # 8 · Rules for any recovery
        s = "rules"; self.title(8, "Rules for any recovery")
        h = T("A few rules hold for any recovery", 30, INK).shift(UP * 2.4)
        self.go(s, 0, Write(h), rt=0.7)
        rows = numbered([("No prefill to continue: Claude 4.6 and later reject it", RED),
                         ("Tool use and thinking blocks: restart them from the beginning", GOLD),
                         ("Save to the history only after the final event", GREEN)], size=24).shift(UP * 0.4)
        self.go(s, 1, FadeIn(rows[0], shift=RIGHT * 0.2), rt=0.5)
        self.go(s, 2, FadeIn(rows[1], shift=RIGHT * 0.2), rt=0.5)
        fe = VGroup(T("Claude: <tt>message_stop</tt>", 24, GREEN), T("OpenAI: <tt>response.completed</tt>", 24, GREEN)).arrange(RIGHT, buff=0.8).shift(DOWN * 1.6)
        self.go(s, 3, FadeIn(rows[2], shift=RIGHT * 0.2), rt=0.5)
        self.mid(s, 3, 0.55, FadeIn(fe), rt=0.4)
        self.close(s)

        # 9 · The moral
        s = "moral"; self.title(9, "The moral")
        a = T("For a stream, 200 is not success.", 34, INK).shift(UP * 0.8)
        b = T("Save the reply only after the final event.", 30, GOLD).shift(DOWN * 0.5)
        self.go(s, 0, Write(a), rt=0.7)
        self.go(s, 1, FadeIn(b), rt=0.5)
        self.close(s)
