"""3Blue1Brown-style twin of "One payment, a crash and a retry" (w12d5-retry), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
The story: a payment goes through, the reply times out, and the app tries again; how many payments?
render: TIMELINE=.../w12d5-retry.timeline.json manim -r 2560,1440 --fps 30 w12d5-retry.manim.py OneKeyOnePayment"""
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


def tag(label, color, size=18):
    t = T(label, size, color)
    box = RoundedRectangle(corner_radius=0.1, width=t.width + 0.24, height=t.height + 0.16, stroke_color=color, stroke_width=2, fill_color=BG, fill_opacity=1)
    return VGroup(box, t.move_to(box))


def arrow(a, b, color=DIM, buff=0.08):
    return Arrow(a, b, buff=buff, stroke_width=3, color=color, max_tip_length_to_length_ratio=0.15)


def chain(labels, colors, w=2.6, buff=0.8, h=0.9, size=28):
    boxes = VGroup(*[node(t, c, w=w, h=h, size=size) for t, c in zip(labels, colors)]).arrange(RIGHT, buff=buff)
    arrows = VGroup(*[Arrow(boxes[i].get_right(), boxes[i + 1].get_left(), buff=0.06, stroke_width=3, color=DIM,
                            max_tip_length_to_length_ratio=0.3) for i in range(len(boxes) - 1)])
    return boxes, arrows


def rows(items, size=30, buff=0.4):
    """Numbered rows: [(n, text, color)], left aligned."""
    return VGroup(*[VGroup(T(f"<b>{n}</b>", size + 4, GOLD), T(t, size, c)).arrange(RIGHT, buff=0.4) for n, t, c in items]).arrange(DOWN, buff=buff, aligned_edge=LEFT)


class OneKeyOnePayment(Scene):
    def until(self, t):
        dt = t - self.renderer.time
        if dt > 1e-3:
            self.wait(dt)

    def line(self, sid, k):
        return SC[sid]["lines"][k]["start"]

    def go(self, sid, k, *anims, rt=0.8):
        t, lim = self.line(sid, k), SC[sid]["end"] - 1.65  # every line fully drawn by the scene end minus 1.6 s
        if anims:
            rt = min(rt, max(0.4, lim - t)); t = min(t, lim - rt)
        self.until(t)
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
        # 1 · Code pays, then a timeout
        s = "pickup"; self.title(1, "Code pays, then a timeout")
        ap = node("The app", BLUE, w=2.6).shift(LEFT * 4.2 + UP * 1.4)
        py = node("Payments", GREEN, w=2.8).shift(RIGHT * 4.2 + UP * 1.4)
        a1 = arrow(ap.get_right(), py.get_left())
        gt = T("the payment goes through", 24, GREEN).next_to(a1, UP, buff=0.4)
        to = T("the reply times out", 24, RED).next_to(a1, DOWN, buff=0.4)
        self.go(s, 0, FadeIn(ap), FadeIn(py), GrowArrow(a1), FadeIn(gt), rt=0.6)
        self.mid(s, 0, 0.6, FadeIn(to), rt=0.4)
        ag = T("the same request again", 28, GOLD).shift(DOWN * 0.6)
        q = T("how many payments?", 34, VIOLET).shift(DOWN * 1.8)
        self.go(s, 1, FadeIn(ag), rt=0.4)
        self.mid(s, 1, 0.45, Write(q), rt=0.5)
        self.close(s)

        # 2 · Two payments
        s = "pain"; self.title(2, "Two payments")
        p = VGroup(node("payment 1", GREEN, w=2.8, h=0.8, size=26), node("payment 2", RED, w=2.8, h=0.8, size=26)).arrange(RIGHT, buff=0.6).shift(UP * 1.5)
        nl = T("nothing links the calls: the second looks new", 28, RED).shift(UP * 0.3)
        self.go(s, 0, FadeIn(p[0]), rt=0.4)
        self.mid(s, 0, 0.4, FadeIn(p[1]), FadeIn(nl), rt=0.5)
        rh = T("retries do happen", 30, GOLD).shift(DOWN * 0.9)
        tp = node("Temporal: no limit on tries, by default", VIOLET, w=7.2, h=0.8, size=26).shift(DOWN * 2.0)
        self.go(s, 1, FadeIn(rh), rt=0.4)
        self.mid(s, 1, 0.35, FadeIn(tp), rt=0.5)
        self.close(s)

        # 3 · A cheque number
        s = "cheque"; self.title(3, "A cheque number")
        cq = VGroup(RoundedRectangle(corner_radius=0.1, width=4.4, height=1.8, stroke_color=INK, stroke_width=2),
                    T("Cheque no. 1001", 28, GOLD)).arrange(ORIGIN).shift(LEFT * 3.4 + UP * 1.2)
        self.go(s, 0, FadeIn(cq), rt=0.5)
        nt = T("never cleared twice, however many times it arrives", 26, GREEN).shift(RIGHT * 2.6 + UP * 1.2)
        self.mid(s, 0, 0.55, FadeIn(nt), rt=0.4)
        m = T("number = idempotency key", 34, VIOLET).shift(DOWN * 0.6)
        d = T("a stable label on a write: a repeat cannot create a second result", 26, INK).next_to(m, DOWN, buff=0.35)
        self.go(s, 1, Write(m), rt=0.6)
        self.mid(s, 1, 0.45, FadeIn(d), rt=0.4)
        self.close(s)

        # 4 · The rules of Stripe
        s = "rules"; self.title(4, "The rules of Stripe")
        r = rows([("1", "up to 255 characters", INK), ("2", "a V4 UUID, or another string with high entropy", INK), ("3", "no emails or other sensitive data in keys", GOLD),
                  ("4", "first response saved and replayed, even a 500 error", BLUE), ("5", "same key, new parameters: an error", RED)], size=27, buff=0.38).shift(UP * 0.1)
        self.go(s, 0, FadeIn(r[0], shift=RIGHT * 0.2), rt=0.4)
        self.mid(s, 0, 0.55, FadeIn(r[1], shift=RIGHT * 0.2), rt=0.4)
        self.go(s, 1, FadeIn(r[2], shift=RIGHT * 0.2), rt=0.4)
        self.mid(s, 1, 0.45, FadeIn(r[3], shift=RIGHT * 0.2), rt=0.4)
        self.go(s, 2, FadeIn(r[4], shift=RIGHT * 0.2), rt=0.4)
        self.close(s)

        # 5 · A new key on every call?
        s = "fresh"; self.title(5, "A new key on every call?")
        tl = node("tool: a new UUID per call", GOLD, w=5.2).shift(UP * 2.0)
        q = T("does a retry find the first payment?", 30, VIOLET).shift(UP * 0.8)
        self.go(s, 0, FadeIn(tl), rt=0.5)
        self.mid(s, 0, 0.65, FadeIn(q), rt=0.4)
        ks = VGroup(*[node(t, RED, w=3.6, h=0.7, size=22) for t in ("try 1: key 7f3a… · payment", "try 2: key c91e… · payment", "try 3: key 08bd… · payment")]).arrange(RIGHT, buff=0.3).shift(DOWN * 0.3)
        ol = T("No. A new key, a new payment: it only looks idempotent", 28, RED).shift(DOWN * 1.3)
        self.go(s, 1, FadeOut(q), LaggedStart(*[FadeIn(k) for k in ks], lag_ratio=0.3), rt=1.0)
        self.mid(s, 1, 0.55, FadeIn(ol), rt=0.4)
        bk = T("the break: the bank prints the numbers · you choose: make it once", 26, GREEN).to_edge(DOWN, buff=0.5)
        self.go(s, 2, FadeIn(bk), rt=0.5)
        self.close(s)

        # 6 · The business identity
        s = "identity"; self.title(6, "The business identity")
        k = node("key: bill_id:pay_date", VIOLET, w=5.2).shift(UP * 2.0)
        op = T("one payment per bill per day", 28, GOLD).next_to(k, DOWN, buff=0.25)
        self.go(s, 0, FadeIn(k), rt=0.5)
        self.mid(s, 0, 0.6, FadeIn(op), rt=0.4)
        sv = node("same values: the first payment, flagged as a repeat", GREEN, w=8.6, h=0.8, size=24).shift(DOWN * 0.3)
        da = node("other amount: an error · show it to the user", RED, w=8.6, h=0.8, size=24).shift(DOWN * 1.5)
        self.go(s, 1, FadeIn(sv), rt=0.4)
        self.mid(s, 1, 0.5, FadeIn(da), rt=0.4)
        self.close(s)

        # 7 · A crash and a retry
        s = "crash"; self.title(7, "A crash and a retry")
        b, ar = chain(["approved", "execute(): written", "crash before the reply"], [GREEN, BLUE, RED], w=3.6, buff=0.6, h=0.8, size=24)
        VGroup(b, ar).shift(UP * 1.9)
        ky = T("key: bill 1001 + its pay date", 24, VIOLET).next_to(b[1], DOWN, buff=0.2)
        self.go(s, 0, FadeIn(b[0]), rt=0.4)
        self.mid(s, 0, 0.3, GrowArrow(ar[0]), FadeIn(b[1]), FadeIn(ky), rt=0.5)
        self.mid(s, 0, 0.7, GrowArrow(ar[1]), FadeIn(b[2]), rt=0.5)
        rs = node("after the restart: execute() again", GOLD, w=6.4, h=0.8, size=26).shift(DOWN * 0.2)
        km = T("key found, values match → the first payment, a repeat flag", 26, GREEN).shift(DOWN * 1.3)
        on = T("one payment, not two", 36, GREEN).shift(DOWN * 2.4)
        self.go(s, 1, FadeIn(rs), rt=0.4)
        self.mid(s, 1, 0.35, FadeIn(km), rt=0.4)
        self.mid(s, 1, 0.75, Write(on), rt=0.5)
        self.close(s)

        # 8 · Inside Temporal
        s = "temporal"; self.title(8, "Inside Temporal")
        wf = RoundedRectangle(corner_radius=0.3, width=6.0, height=2.0, color=VIOLET, stroke_width=2).shift(UP * 1.4)
        wl = T("Temporal workflow", 24, VIOLET).next_to(wf, UP, buff=0.12)
        ac = node("Activity: execute()", BLUE, w=4.0, h=0.8, size=26).move_to(wf)
        self.go(s, 0, Create(wf), FadeIn(wl), FadeIn(ac), rt=0.6)
        bi = T("the docs: always make business Activities idempotent", 26, GOLD).shift(DOWN * 0.3)
        self.mid(s, 0, 0.55, FadeIn(bi), rt=0.4)
        ex = T("their example: a worker pays, crashes, no report", 26, RED).shift(DOWN * 1.2)
        kk = node("key: run ID + Activity ID · the same on every retry", GREEN, w=8.6, h=0.8, size=24).shift(DOWN * 2.3)
        self.go(s, 1, FadeIn(ex), rt=0.4)
        self.mid(s, 1, 0.5, FadeIn(kk), rt=0.5)
        self.close(s)

        # 9 · The moral
        s = "moral"; self.title(9, "The moral")
        h = T("how many payments? One.", 36, GREEN).shift(UP * 2.2)
        mo = T("make the key once, from what makes the payment unique", 28, VIOLET).shift(UP * 1.1)
        self.go(s, 0, Write(h), rt=0.6)
        self.mid(s, 0, 0.5, FadeIn(mo), rt=0.4)
        k1 = node("key 1: bill + date", GOLD, w=4.6, h=0.8, size=26).shift(LEFT * 3.0 + DOWN * 0.3)
        k2 = node("key 2: run ID + Activity ID", BLUE, w=5.2, h=0.8, size=26).shift(RIGHT * 3.0 + DOWN * 0.3)
        ev = T("every retry finds the first payment", 30, GREEN).shift(DOWN * 1.7)
        self.go(s, 1, FadeIn(k1), FadeIn(k2), rt=0.5)
        self.mid(s, 1, 0.55, FadeIn(ev), rt=0.4)
        self.close(s)
