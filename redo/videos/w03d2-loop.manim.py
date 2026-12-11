"""3Blue1Brown-style twin of "Building the list, and why the model stopped" (w03d2-loop), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
The analogy is a parcel with a note from the driver: the note is the stop reason. Claude 4.6 and later reject a list that
ends with an assistant turn (prefill). OpenAI: max_output_tokens gives status incomplete; reserve at least 25,000 tokens.
render: TIMELINE=.../w03d2-loop.timeline.json manim -r 2560,1440 --fps 30 w03d2-loop.manim.py ListAndStop"""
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
def msg(role, text, size=22, w=5.6):
    c = {"user": GOLD, "assistant": BLUE, "system": VIOLET}[role]
    box = RoundedRectangle(corner_radius=0.12, width=w, height=0.55, stroke_color=c, stroke_width=2.5, fill_color=c, fill_opacity=0.12)
    lab = VGroup(T(f"<tt>{role}</tt>", size - 2, c), T(text, size, INK)).arrange(RIGHT, buff=0.3)
    lab.move_to(box).align_to(box, LEFT).shift(RIGHT * 0.2)
    return VGroup(box, lab)


class ListAndStop(Scene):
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
        # 1 · A list that you own
        s = "ask"; self.title(1, "A list that you own")
        lst = VGroup(msg("user", "What is my due date?"), msg("assistant", "Your bill is due on the 20th.")).arrange(DOWN, buff=0.12).shift(LEFT * 2.6 + UP * 0.8)
        ll = T("messages: the list", 24, INK).next_to(lst, UP, buff=0.2)
        yc = T("Your code owns the list", 24, GREEN).next_to(lst, DOWN, buff=0.25)
        md = node("The model", BLUE, w=2.4).shift(RIGHT * 4.2 + UP * 0.8)
        self.go(s, 0, FadeIn(lst), FadeIn(ll), FadeIn(md), Create(arr(lst, md)), rt=0.8)
        self.mid(s, 0, 0.55, FadeIn(yc), rt=0.4)
        cut = msg("assistant", '“Your bill is due on the 2”').next_to(yc, DOWN, buff=0.35)
        cl = T("cut off, yet it looks fine", 22, RED).next_to(cut, RIGHT, buff=0.3)
        q = T("How does your code know? Pause, and make a guess.", 26, VIOLET).to_edge(DOWN, buff=0.4)
        self.go(s, 1, FadeIn(cut), FadeIn(cl), rt=0.6)
        self.mid(s, 1, 0.55, FadeIn(q), rt=0.4)
        self.close(s)

        # 2 · Append, call, append
        s = "steps"; self.title(2, "Append, call, append")
        h = T("Each turn runs the same three steps", 30, INK).shift(UP * 2.4)
        st = numbered([("append the user message", GOLD), ("call with the whole list", INK), ("append the reply", BLUE)], size=26).shift(LEFT * 3.4 + UP * 0.4)
        self.go(s, 0, Write(h), rt=0.7)
        lst = VGroup(msg("user", "Can I pay late?", w=5.0)).shift(RIGHT * 3.0 + UP * 1.2)
        self.go(s, 1, FadeIn(st[0]), rt=0.4)
        self.mid(s, 1, 0.1, FadeIn(lst[0]), rt=0.4)
        self.mid(s, 1, 0.4, FadeIn(st[1]), Indicate(lst, color=INK), rt=0.6)
        r1 = msg("assistant", "Yes, with a late fee.", w=5.0).next_to(lst, DOWN, buff=0.12)
        self.mid(s, 1, 0.7, FadeIn(st[2]), FadeIn(r1, shift=DOWN * 0.15), rt=0.5)
        u2 = msg("user", "How much is the fee?", w=5.0).next_to(r1, DOWN, buff=0.12)
        r2 = msg("assistant", "It is 25 dollars.", w=5.0).next_to(u2, DOWN, buff=0.12)
        g = T("the list grows by two each turn", 24, GREEN).to_edge(DOWN, buff=0.6)
        self.go(s, 2, FadeIn(u2, shift=DOWN * 0.15), rt=0.4)
        self.mid(s, 2, 0.3, FadeIn(r2, shift=DOWN * 0.15), FadeIn(g), rt=0.5)
        self.close(s)

        # 3 · Rules that keep the list valid
        s = "rules"; self.title(3, "Rules that keep the list valid")
        r = T("Start with user. Alternate. End with user.", 30, INK).shift(UP * 2.4)
        lst = VGroup(msg("user", "Hi"), msg("assistant", "Hello"), msg("user", "What is the fee?")).arrange(DOWN, buff=0.12).shift(LEFT * 2.8 + UP * 0.6)
        self.go(s, 0, Write(r), FadeIn(lst), rt=0.9)
        nx = T("the model writes the next assistant turn", 22, BLUE).next_to(lst, DOWN, buff=0.25)
        self.go(s, 1, FadeIn(nx), Indicate(lst[2], color=GOLD), rt=0.6)
        pf = msg("assistant", '“Sure, the fee is...”').shift(RIGHT * 3.4 + UP * 0.6)
        pl = T("Prefill: you write the start of the reply", 22, GOLD).next_to(pf, UP, buff=0.2)
        self.go(s, 2, FadeIn(pf), FadeIn(pl), rt=0.6)
        er = T("Claude 4.6 and later: error 400", 28, RED).next_to(pf, DOWN, buff=0.4)
        self.go(s, 3, FadeIn(er), Create(strike(pf)), rt=0.6)
        self.close(s)

        # 4 · When a call fails
        s = "fail"; self.title(4, "When a call fails")
        lst = VGroup(msg("user", "Hi"), msg("assistant", "Hello"), msg("user", "What is the fee?")).arrange(DOWN, buff=0.12).shift(LEFT * 3.0 + UP * 1.0)
        fl = T("the call fails", 24, RED).next_to(lst[2], RIGHT, buff=0.3)
        q = T("Keep it? Pause, and make a guess.", 24, VIOLET).next_to(fl, DOWN, buff=0.2).align_to(fl, LEFT)
        self.go(s, 0, FadeIn(lst), FadeIn(fl), rt=0.6)
        self.mid(s, 0, 0.5, FadeIn(q), rt=0.4)
        rm = T("A question that never got an answer: remove it", 24, GOLD).next_to(lst, DOWN, buff=0.35).align_to(lst, LEFT)
        self.go(s, 1, FadeOut(q), lst[2].animate.set_opacity(0.25), FadeIn(rm), rt=0.6)
        ao = VGroup(T("Keep the history append only:", 22, INK), T("edit earlier turns, and Claude can reject the next call", 22, INK)).arrange(DOWN, buff=0.1).shift(DOWN * 1.1)
        self.go(s, 2, FadeIn(ao), rt=0.5)
        hp = VGroup(T("llm.py stores only the text of each reply; thinking blocks are dropped:", 22, GREEN), T("one list for every provider", 22, GREEN)).arrange(DOWN, buff=0.1).shift(DOWN * 2.1)
        self.go(s, 3, FadeIn(hp), rt=0.5)
        self.close(s)

        # 5 · A note from the driver
        s = "parcel"; self.title(5, "A note from the driver")
        box = VGroup(Square(1.3, stroke_color=GOLD, fill_color=GOLD, fill_opacity=0.2), Line(UP * 0.65, DOWN * 0.65, color=GOLD)).shift(LEFT * 5.2 + UP * 1.2)
        note = VGroup(Rectangle(width=1.0, height=0.7, stroke_color=INK, fill_color=INK, fill_opacity=0.1), T("note", 20, INK)).arrange(ORIGIN).next_to(box, RIGHT, buff=0.2).shift(UP * 0.3)
        self.go(s, 0, FadeIn(box), FadeIn(note), rt=0.6)
        notes = ["Delivered in full", "Truck full: part stayed behind", "Stopped at the address you named", "Waiting for your signature", "Refused at the door"]
        reasons = ["end_turn", "max_tokens", "stop_sequence", "tool_use", "refusal"]
        cols = [GREEN, RED, BLUE, VIOLET, GOLD]
        nl = VGroup(*[T(n, 22, cols[i]) for i, n in enumerate(notes)]).arrange(DOWN, buff=0.2, aligned_edge=LEFT).shift(LEFT * 1.4 + DOWN * 0.6)
        rl = VGroup(*[T(f"<tt>{r}</tt>", 22, cols[i]) for i, r in enumerate(reasons)])
        ars = VGroup()
        for i in range(5):
            rl[i].next_to(nl[i], RIGHT, buff=0.3).set_x(3.6, direction=LEFT)
            ars.add(MathTex(r"\rightarrow", color=DIM).move_to([3.1, nl[i].get_y(), 0]))
        for i in range(5):
            self.mid(s, 1, 0.05 + 0.18 * i, FadeIn(nl[i], shift=RIGHT * 0.15), rt=0.35)
        mp = T("the note = stop_reason", 24, INK).next_to(note, RIGHT, buff=0.5)
        self.go(s, 2, FadeIn(mp), rt=0.4)
        for i in range(5):
            self.mid(s, 2, 0.25 + 0.14 * i, FadeIn(ars[i]), FadeIn(rl[i]), rt=0.35)
        br = T("The picture breaks on cost: a refused parcel is free; a refusal still costs the call", 22, RED).to_edge(DOWN, buff=0.3)
        self.go(s, 3, FadeIn(br), rt=0.5)
        self.close(s)

        # 6 · The stop reason
        s = "reasons"; self.title(6, "The stop reason")
        h = T("stop_reason: why the model stopped writing", 30, INK).shift(UP * 2.4)
        self.go(s, 0, Write(h), rt=0.8)
        rows = [("end_turn", "finished normally: the one that you want", GREEN), ("max_tokens", "hit your cap: the text is cut off", RED),
                ("stop_sequence", "wrote one of your stop strings", BLUE), ("tool_use", "wants your code to run a tool", VIOLET),
                ("refusal", "declined, and you still pay for the call", GOLD)]
        g = VGroup(*[VGroup(T(f"<tt>{a}</tt>", 26, c), T(b, 24, INK)).arrange(RIGHT, buff=0.5) for a, b, c in rows])
        for r in g:
            r[1].set_x(-1.0, direction=LEFT); r[0].set_x(-5.6, direction=LEFT)
        g.arrange(DOWN, buff=0.35, aligned_edge=LEFT).shift(DOWN * 0.2)
        for r in g:
            r[1].set_x(-1.6, direction=LEFT); r[0].set_x(-5.8, direction=LEFT)
        self.go(s, 1, FadeIn(g[0], shift=RIGHT * 0.2), rt=0.4)
        self.go(s, 2, FadeIn(g[1], shift=RIGHT * 0.2), rt=0.4)
        self.go(s, 3, FadeIn(g[2], shift=RIGHT * 0.2), rt=0.4)
        self.mid(s, 3, 0.5, FadeIn(g[3], shift=RIGHT * 0.2), rt=0.4)
        self.go(s, 4, FadeIn(g[4], shift=RIGHT * 0.2), rt=0.4)
        self.close(s)

        # 7 · Models that think
        s = "think"; self.title(7, "Models that think")
        cap = VGroup(Rectangle(width=5.0, height=0.6, stroke_width=0, fill_color=VIOLET, fill_opacity=0.75), Rectangle(width=3.0, height=0.6, stroke_width=0, fill_color=GREEN, fill_opacity=0.75)).arrange(RIGHT, buff=0).shift(UP * 1.6)
        cl = VGroup(T("hidden thinking", 22, VIOLET).next_to(cap[0], DOWN, buff=0.12), T("visible text", 22, GREEN).next_to(cap[1], DOWN, buff=0.12))
        ml = T("max_tokens covers both", 24, INK).next_to(cap, UP, buff=0.2)
        self.go(s, 0, FadeIn(cap), FadeIn(cl), FadeIn(ml), rt=0.7)
        bi = VGroup(T("thinking counts as billed output:", 22, RED), T("a small cap can run out before the answer starts", 22, RED)).arrange(DOWN, buff=0.1).shift(UP * 0.2)
        self.go(s, 1, FadeIn(bi), cap[1].animate.set_opacity(0.15), rt=0.6)
        oa = card("OpenAI: the same trap", ["max_output_tokens: status incomplete", "sometimes before any visible text: you pay, no answer"], GOLD, w=6.4, size=22, hsize=26).shift(DOWN * 1.2)
        self.go(s, 2, FadeIn(oa), rt=0.6)
        rs = T("reserve at least 25,000 tokens; read output_text, never by position", 22, GREEN).to_edge(DOWN, buff=0.35)
        self.go(s, 3, FadeIn(rs), rt=0.5)
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        a = T("Append, call, append.", 36, INK).shift(UP * 1.0)
        self.go(s, 0, Write(a), rt=0.7)
        b = T("Then read the stop reason, before you trust the text.", 30, GOLD).shift(DOWN * 0.4)
        self.go(s, 1, FadeIn(b), rt=0.5)
        self.close(s)
