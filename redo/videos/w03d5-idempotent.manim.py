"""3Blue1Brown-style twin of "Retry without doing it twice" (w03d5-idempotent), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
Idempotency key on the side effect; the analogy is a helpline and an order number. No idempotency-key header in Claude Messages
or OpenAI Responses. Temporal: split label and open_case into two Activities; key = workflow id + step name; SDK max_retries=0;
400/401/403 and a spend-cap 429 are non-retryable. The dispute notes are fake.
render: TIMELINE=.../w03d5-idempotent.timeline.json manim -r 2560,1440 --fps 30 w03d5-idempotent.manim.py RetryOnce"""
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
class RetryOnce(Scene):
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
        # 1 · When does a retry cost twice?
        s = "ask"; self.title(1, "When does a retry cost twice?")
        tx = node("Text in, text out", BLUE, w=3.6).shift(UP * 1.2)
        rc = T("a retry costs tokens, and nothing else", 24, DIM).next_to(tx, DOWN, buff=0.3)
        self.go(s, 0, FadeIn(tx), FadeIn(rc), rt=0.6)
        q = T("When can a retry cost you twice? Pause, and make a guess.", 26, VIOLET).shift(DOWN * 1.2)
        self.go(s, 1, Write(q), rt=0.8)
        self.close(s)

        # 2 · The payments fix
        s = "effect"; self.title(2, "The payments fix")
        st = node("Your step", INK, w=2.6).shift(LEFT * 4.6 + UP * 1.0)
        fx = VGroup(T("a card charge", 24, RED), T("an email", 24, RED)).arrange(DOWN, buff=0.15).next_to(st, RIGHT, buff=0.6)
        self.go(s, 0, FadeIn(st), FadeIn(fx), rt=0.6)
        sf = T("A retry is safe only if a second run is harmless", 26, GOLD).shift(UP * 2.4)
        self.go(s, 1, FadeIn(sf), rt=0.5)
        rv = node("The receiver: stored keys", GREEN, w=4.4, size=24).shift(RIGHT * 3.6 + DOWN * 0.4)
        k = code([("Idempotency-Key: wf-8812:open_case", VIOLET)], size=22).shift(LEFT * 3.0 + DOWN * 0.4)
        self.go(s, 2, FadeIn(k), FadeIn(rv), Create(arr(k, rv)), rt=0.7)
        ag = VGroup(T("same key again: the first result", 24, GREEN), T("no second action", 24, GREEN)).arrange(DOWN, buff=0.12).next_to(rv, DOWN, buff=0.3)
        self.go(s, 3, FadeIn(ag), rt=0.5)
        self.close(s)

        # 3 · Back to the helpline
        s = "helpline"; self.title(3, "Back to the helpline")
        you = node("You", GOLD, w=1.8).shift(LEFT * 4.8 + UP * 1.0)
        ag = node("The agent", BLUE, w=2.4).shift(RIGHT * 1.0 + UP * 1.0)
        od = card("Orders", ["#4471: cancelled"], INK, w=2.6, size=22, hsize=24).shift(RIGHT * 4.6 + UP * 1.0)
        ln = DashedLine(you.get_right(), ag.get_left(), color=DIM)
        cut = Cross(Square(0.35), stroke_color=RED, stroke_width=6).move_to(ln.get_center())
        q = T("the line drops: did the cancel go through?", 24, RED).next_to(VGroup(you, ag), DOWN, buff=0.35)
        self.go(s, 0, FadeIn(you), FadeIn(ag), FadeIn(od), Create(ln), rt=0.6)
        self.mid(s, 0, 0.4, Create(cut), FadeIn(q), rt=0.5)
        ad = T("“Order 4471?” ... “Already done.”", 26, GREEN).shift(DOWN * 0.9)
        self.go(s, 1, FadeOut(cut), FadeIn(ad), Indicate(od, color=GREEN), rt=0.7)
        mp = maprows([("order number", "idempotency key"), ("the agent", "the receiver"), ("the second call", "the retry")], size=22, buff=0.5).to_edge(DOWN, buff=0.6)
        for i in range(3):
            self.mid(s, 2, 0.15 + 0.25 * i, FadeIn(mp[i], shift=UP * 0.15), rt=0.4)
        self.close(s)

        # 4 · Where the picture breaks
        s = "facts"; self.title(4, "Where the picture breaks")
        h = T("The picture breaks: a model answers differently", 28, RED).shift(UP * 2.4)
        self.go(s, 0, Write(h), rt=0.8)
        a = card("Two tries, two answers", ["store the accepted reply", "never generate it again"], GOLD, w=4.0, size=22, hsize=26)
        b = card("A timeout is not a failure", ["the model can finish anyway", "you still get the bill"], RED, w=4.0, size=22, hsize=26)
        c = card("No idempotency-key header", ["in Messages or Responses", "the key goes on your side effect"], VIOLET, w=4.0, size=22, hsize=26)
        VGroup(a, b, c).arrange(RIGHT, buff=0.3, aligned_edge=UP).shift(DOWN * 0.2)
        self.go(s, 1, FadeIn(a), rt=0.5)
        self.go(s, 2, FadeIn(b), rt=0.5)
        self.go(s, 3, FadeIn(c), rt=0.5)
        self.close(s)

        # 5 · One Activity does both
        s = "trap"; self.title(5, "One Activity does both")
        dn = node("Dispute notes (fake)", GOLD, w=3.6, size=24).shift(LEFT * 4.6 + UP * 1.4)
        ac = VGroup(RoundedRectangle(corner_radius=0.15, width=5.2, height=1.6, stroke_color=RED, fill_color=RED, fill_opacity=0.08),
                    VGroup(node("label", BLUE, w=1.8, h=0.7, size=22), node("open case", GREEN, w=2.2, h=0.7, size=22)).arrange(RIGHT, buff=0.5)).arrange(ORIGIN).shift(RIGHT * 1.8 + UP * 1.4)
        al = T("one Activity", 22, RED).next_to(ac, UP, buff=0.12)
        nw = T("A nightly workflow", 22, DIM).next_to(dn, UP, buff=0.15)
        self.go(s, 0, FadeIn(nw), FadeIn(dn), FadeIn(ac), FadeIn(al), Create(arr(dn, ac)), rt=0.9)
        tp = T("Temporal saves each result, and retries a failed Activity", 24, INK).shift(DOWN * 0.3)
        self.go(s, 1, FadeIn(tp), rt=0.5)
        tm = VGroup(T("the case call times out", 24, RED), T("Temporal retries the whole step", 24, RED), T("the model runs again: another bill, maybe another label", 24, GOLD)).arrange(DOWN, buff=0.15).shift(DOWN * 1.8)
        self.go(s, 2, FadeIn(tm[0]), Indicate(ac[1][1], color=RED), rt=0.6)
        self.mid(s, 2, 0.35, FadeIn(tm[1]), rt=0.4)
        self.mid(s, 2, 0.65, FadeIn(tm[2]), Indicate(ac[1][0], color=GOLD), rt=0.5)
        self.close(s)

        # 6 · Two Activities and a key
        s = "split"; self.title(6, "Two Activities and a key")
        a1 = card("Activity: label", ["changes nothing: a retry is safe"], BLUE, w=4.6, size=22, hsize=26).shift(LEFT * 3.2 + UP * 1.2)
        self.go(s, 0, FadeIn(a1), rt=0.5)
        a2 = card("Activity: open_case", ["the only step that changes the world"], GREEN, w=4.6, size=22, hsize=26).shift(RIGHT * 3.2 + UP * 1.2)
        rp = T("the workflow records each result once: a replay never calls the model again", 22, INK).shift(DOWN * 0.3)
        self.go(s, 1, FadeIn(a2), Create(arr(a1, a2)), rt=0.6)
        self.mid(s, 1, 0.5, FadeIn(rp), rt=0.4)
        k = code([("key = workflow_id + \":open_case\"", VIOLET)], size=26).shift(DOWN * 1.6)
        kl = T("the same across retries: fixed for this run", 22, VIOLET).next_to(k, DOWN, buff=0.15)
        self.go(s, 2, FadeIn(k), FadeIn(kl), rt=0.6)
        self.close(s)

        # 7 · Let Temporal own the retries
        s = "policy"; self.title(7, "Let Temporal own the retries")
        c = code(["client = Anthropic(max_retries=0)"], size=28).shift(UP * 2.0)
        ow = T("Temporal owns the retries now", 24, GREEN).next_to(c, DOWN, buff=0.2)
        self.go(s, 0, FadeIn(c), FadeIn(ow), rt=0.6)
        nr = VGroup(*[node(x, RED, w=(2.8 if len(x) > 3 else 1.8), h=0.65, size=22) for x in ["400", "401", "403", "spend-cap 429"]])
        nr.arrange(RIGHT, buff=0.3).shift(UP * 0.0)
        nl = T("never recovers: non-retryable", 24, RED).next_to(nr, DOWN, buff=0.2)
        self.go(s, 1, LaggedStart(*[FadeIn(x) for x in nr], lag_ratio=0.2), FadeIn(nl), rt=0.8)
        df = T("the default Temporal retry policy: no limit", 26, GOLD).shift(DOWN * 1.5)
        self.go(s, 2, FadeIn(df), rt=0.5)
        sc = VGroup(T("a spend-cap 429 inside it retries until access resumes,", 22, RED), T("at the start of next month", 22, RED)).arrange(DOWN, buff=0.1).to_edge(DOWN, buff=0.4)
        self.go(s, 3, FadeIn(sc), rt=0.5)
        self.close(s)

        # 8 · A bad night
        s = "night"; self.title(8, "A bad night")
        lb = node("label: recorded", BLUE, w=3.2, size=24).shift(LEFT * 4.2 + UP * 1.4)
        oc = node("open_case", GREEN, w=2.6, size=24).shift(RIGHT * 0.2 + UP * 1.4)
        cs = node("The case system", INK, w=3.2, size=24).shift(RIGHT * 4.4 + UP * 1.4)
        self.go(s, 0, FadeIn(lb), FadeIn(oc), Create(arr(lb, oc)), FadeIn(cs), rt=0.7)
        to = T("times out; the case system created the case anyway", 22, RED).next_to(VGroup(oc, cs), DOWN, buff=0.3)
        q = T("How many cases? Make a guess.", 26, VIOLET).shift(DOWN * 0.6)
        self.go(s, 1, Create(arr(oc, cs)), FadeIn(to), rt=0.6)
        self.mid(s, 1, 0.6, FadeIn(q), rt=0.4)
        one = T("One: the same key returns the case that it already made", 26, GREEN).shift(DOWN * 0.6)
        self.go(s, 2, FadeOut(q), FadeIn(one), rt=0.5)
        f = VGroup(T("One label.", 30, BLUE), T("One case.", 30, GREEN), T("One model bill.", 30, GOLD)).arrange(RIGHT, buff=0.7).shift(DOWN * 2.0)
        self.go(s, 3, LaggedStart(*[FadeIn(x) for x in f], lag_ratio=0.3), rt=0.8)
        self.close(s)

        # 9 · The moral
        s = "moral"; self.title(9, "The moral")
        a = T("Retry the model call freely.", 32, BLUE).shift(UP * 0.7)
        b = T("Give every side effect a key, so it happens once.", 30, GREEN).shift(DOWN * 0.5)
        self.go(s, 0, Write(a), rt=0.6)
        self.go(s, 1, FadeIn(b), rt=0.5)
        self.close(s)
