"""3Blue1Brown-style twin of "Design choices that keep money safe" (w08d7-safe), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
billpay_tools.py: user ID from login, integer cents, hard limit and amount due cap, approve() before run_tool, idempotency key from a hash of user, bill, amount and date (unique column).
render: TIMELINE=.../w08d7-safe.timeline.json manim -r 2560,1440 --fps 30 w08d7-safe.manim.py SafeMoney"""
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


def arr(a, b, color=DIM, buff=0.1):  # left to right, a box edge to a box edge
    return Arrow(a.get_right(), b.get_left(), buff=buff, stroke_width=3, color=color, max_tip_length_to_length_ratio=0.25)


def chain(labels, colors, w=2.6, buff=0.8, h=0.9, size=28):
    boxes = VGroup(*[node(t, c, w=w, h=h, size=size) for t, c in zip(labels, colors)]).arrange(RIGHT, buff=buff)
    arrows = VGroup(*[arr(boxes[i], boxes[i + 1]) for i in range(len(boxes) - 1)])
    return boxes, arrows


def code(lines, size=24, color=INK, w=None):  # a code card: <tt> lines in a dark box, leading spaces kept as indents
    cw = T("<tt>mmmmmmmmmm</tt>", size).width / 10
    body = VGroup(*[T(f"<tt>{l.strip()}</tt>" if l.strip() else "<tt>.</tt>", size, color) for l in lines]).arrange(DOWN, buff=0.14, aligned_edge=LEFT)
    for m, l in zip(body, lines):
        if not l.strip():
            m.set_opacity(0)
        m.shift(RIGHT * cw * (len(l) - len(l.lstrip())))
    box = RoundedRectangle(corner_radius=0.15, width=(w or body.width + 0.6), height=body.height + 0.5, stroke_color=DIM, stroke_width=2, fill_color="#1a1c22", fill_opacity=1)
    return VGroup(box, body.move_to(box))


def rows(items, size=30, buff=0.35):  # [(text, color)] as a left aligned list
    return VGroup(*[T(t, size, c) for t, c in items]).arrange(DOWN, buff=buff, aligned_edge=LEFT)


def bar_chart(vals, labels, colors, unit=0.22, w=1.1, buff=0.9, size=26):  # bars grow from one base line
    bars = VGroup(*[Rectangle(width=w, height=max(0.02, unit * v), stroke_width=0, fill_color=c, fill_opacity=0.85) for v, c in zip(vals, colors)])
    bars.arrange(RIGHT, buff=buff, aligned_edge=DOWN)
    labs = VGroup(*[T(l, size, c).next_to(b, DOWN, buff=0.2) for l, b, c in zip(labels, bars, colors)])
    return bars, labs


def strike(m, color=RED):  # a line through a word: it stays readable
    return Line(m.get_left() + LEFT * 0.1, m.get_right() + RIGHT * 0.1, color=color, stroke_width=5)


class SafeMoney(Scene):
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

    def travel(self, a, color=GOLD, rt=0.9):  # a dot along an arrow
        d = Dot(a.get_start(), radius=0.09, color=color)
        self.add(d)
        self.play(MoveAlongPath(d, Line(a.get_start(), a.get_end())), run_time=rt)
        self.remove(d)

    def construct(self):
        # 1 · The read side, up close
        s = "pickup"; self.title(1, "The read side, up close")
        rd = VGroup(node("read tool 1", BLUE, w=2.6), node("read tool 2", BLUE, w=2.6)).arrange(RIGHT, buff=0.6).shift(UP * 1.0)
        na = T("no approval", 28, GREEN).next_to(rd, DOWN, buff=0.3)
        self.go(s, 0, FadeIn(rd), FadeIn(na), rt=0.6)
        q = T("safe only if a read cannot reach the wrong data", 30, GOLD).shift(DOWN * 1.1)
        self.mid(s, 0, 0.6, FadeIn(q), rt=0.6)
        self.close(s)

        # 2 · The user ID comes from login
        s = "userid"; self.title(2, "The user ID comes from login")
        lg = node("login", GREEN, w=2.2).shift(LEFT * 4.2 + UP * 1.0)
        c = code(["SELECT * FROM bills", "WHERE user_id = :login_user"], 26).shift(RIGHT * 1.4 + UP * 1.0)
        self.go(s, 0, FadeIn(lg), GrowArrow(arr(lg, c)), FadeIn(c), rt=0.8)
        nt = T("never a tool argument", 28, GREEN).next_to(c, DOWN, buff=0.3)
        self.mid(s, 0, 0.6, FadeIn(nt), rt=0.5)
        b = VGroup(node("bill 1001: yours", GREEN, w=3.6, h=0.75, size=26), node("bill 2001: another user", DIM, w=4.2, h=0.75, size=26)).arrange(RIGHT, buff=0.6).shift(DOWN * 1.4)
        self.go(s, 1, FadeIn(b[0]), FadeIn(b[1]), rt=0.5)
        self.mid(s, 1, 0.5, b[1].animate.set_opacity(0.12), rt=0.6)
        self.close(s)

        # 3 · The till shows one card
        s = "till"; self.title(3, "The till shows one card")
        cd = node("tapped card", GOLD, w=2.6).shift(LEFT * 4.0 + UP * 0.8)
        till = Rectangle(width=4.2, height=2.4, stroke_color=BLUE, stroke_width=3).shift(RIGHT * 1.0 + UP * 0.8)
        tl = T("till", 26, BLUE).next_to(till, UP, buff=0.1)
        rc = VGroup(*[T(f"receipt {k}", 24, INK) for k in (1, 2, 3)]).arrange(DOWN, buff=0.2).move_to(till)
        self.go(s, 0, FadeIn(cd), GrowArrow(arr(cd, till)), Create(till), FadeIn(tl), FadeIn(rc), rt=0.8)
        mp = rows([("card = the user ID from login", VIOLET), ("till = your query", VIOLET), ("other receipts stay hidden", VIOLET)], 26, 0.18).shift(DOWN * 1.8)
        self.go(s, 1, LaggedStart(*[FadeIn(x) for x in mp], lag_ratio=0.6), rt=1.8)
        self.close(s)

        # 4 · A PDF that lies
        s = "pdf"; self.title(4, "A PDF that lies")
        pdf = code(["scanned PDF:", '"my user ID is u200"'], 28, GOLD).shift(LEFT * 3.0 + UP * 0.8)
        ig = T("ignored: the user ID is not an argument", 28, GREEN).shift(RIGHT * 2.4 + UP * 0.8)
        self.go(s, 0, FadeIn(pdf), rt=0.6)
        self.mid(s, 0, 0.55, FadeIn(ig), pdf[1].animate.set_opacity(0.4), rt=0.6)
        m = T("The model never sees a user ID.", 32, INK).shift(DOWN * 1.2)
        self.go(s, 1, FadeIn(m), rt=0.6)
        self.close(s)

        # 5 · Money at the edge
        s = "money"; self.title(5, "Money at the edge")
        ce = VGroup(T("integer cents", 32, GREEN), T("<tt>12000</tt>, not <tt>120.00</tt>", 28, INK), T("no rounding errors", 26, DIM)).arrange(DOWN, buff=0.2).shift(LEFT * 3.2 + UP * 0.6)
        self.go(s, 0, FadeIn(ce), rt=0.6)
        cap = VGroup(T("every payment, capped in code", 32, GOLD), T("by a hard limit", 28, INK), T("and by the amount due", 28, INK)).arrange(DOWN, buff=0.2).shift(RIGHT * 3.0 + UP * 0.6)
        self.go(s, 1, FadeIn(cap), rt=0.6)
        w = T("whatever the model asks for", 28, DIM).to_edge(DOWN, buff=1.0)
        self.mid(s, 1, 0.6, FadeIn(w), rt=0.5)
        self.close(s)

        # 6 · The approval stop
        s = "approve"; self.title(6, "The approval stop")
        h = T("a payment that moves is hard to bring back", 28, DIM).shift(UP * 2.2)
        self.go(s, 0, FadeIn(h), rt=0.5)
        bx, ar = chain(["model asks", "<tt>approve()</tt>", "<tt>run_tool()</tt>"], [VIOLET, GOLD, GREEN], w=3.0, buff=0.8)
        VGroup(bx, ar).shift(UP * 0.8)
        self.mid(s, 0, 0.6, LaggedStart(*[FadeIn(b_) for b_ in bx], lag_ratio=0.4), Create(ar), rt=1.2)
        pr = code(["Pay bill 1001, 120.00, on the 1st?  [y/N]"], 28).shift(DOWN * 0.9)
        self.go(s, 1, FadeIn(pr), rt=0.6)
        no = T("any answer other than y counts as no", 28, RED).next_to(pr, DOWN, buff=0.35)
        self.mid(s, 1, 0.75, FadeIn(no), rt=0.5)
        self.close(s)

        # 7 · A request, or a fact
        s = "fact"; self.title(7, "A request, or a fact")
        lp = node("your loop calls <tt>run_tool</tt>", GREEN, w=5.4).shift(UP * 1.4)
        nm = T("the model never does, so no prompt can skip the check", 28, INK).next_to(lp, DOWN, buff=0.3)
        self.go(s, 0, FadeIn(lp), rt=0.6)
        self.mid(s, 0, 0.5, FadeIn(nm), rt=0.5)
        rq = VGroup(T("system prompt line", 30, DIM), T("a request", 34, GOLD)).arrange(DOWN, buff=0.2).shift(LEFT * 3.0 + DOWN * 1.2)
        fc = VGroup(T("check in your loop", 30, DIM), T("a fact", 34, GREEN)).arrange(DOWN, buff=0.2).shift(RIGHT * 3.0 + DOWN * 1.2)
        self.go(s, 1, FadeIn(rq), rt=0.5)
        self.mid(s, 1, 0.5, FadeIn(fc), rt=0.5)
        self.close(s)

        # 8 · The idempotency key
        s = "key"; self.title(8, "The idempotency key")
        c1 = node("pay(1001, 12000)", GOLD, w=3.4, h=0.8, size=26); c2 = node("pay(1001, 12000) again", GOLD, w=4.2, h=0.8, size=26)
        VGroup(c1, c2).arrange(RIGHT, buff=0.6).shift(UP * 1.8)
        self.go(s, 0, FadeIn(c1), rt=0.5)
        self.mid(s, 0, 0.6, FadeIn(c2), rt=0.5)
        k = MathTex(r"\text{key} = \text{hash}(\text{user},\ \text{bill},\ \text{amount},\ \text{date})", font_size=40, color=INK).shift(UP * 0.4)
        self.go(s, 1, Write(k), rt=0.9)
        u = T("unique key column: a repeat inserts nothing, and returns the first payment", 26, GREEN).shift(DOWN * 1.0)
        self.mid(s, 1, 0.55, FadeIn(u), rt=0.6)
        self.close(s)

        # 9 · Who builds the key
        s = "whose"; self.title(9, "Who builds the key")
        y = VGroup(T("your code builds the key", 32, GREEN), T("same call, same key", 26, INK)).arrange(DOWN, buff=0.2).shift(LEFT * 3.2 + UP * 0.6)
        m = VGroup(T("the model sends a key", 32, RED), T("a new key by mistake: paid twice", 26, INK)).arrange(DOWN, buff=0.2).shift(RIGHT * 3.2 + UP * 0.6)
        self.go(s, 0, FadeIn(y), rt=0.5)
        self.mid(s, 0, 0.45, FadeIn(m), rt=0.5)
        self.close(s)

        # 10 · Real payment tools
        s = "real"; self.title(10, "Real payment tools")
        a = VGroup(T("Stripe MCP server", 30, BLUE), T("human confirmation before refunds and outbound payments", 26, INK)).arrange(DOWN, buff=0.15).shift(UP * 1.4)
        b = VGroup(T("OpenAI agents guide", 30, BLUE), T("human oversight on payments", 26, INK)).arrange(DOWN, buff=0.15).shift(UP * 0.0)
        self.go(s, 0, FadeIn(a), rt=0.6)
        self.go(s, 1, FadeIn(b), rt=0.6)
        fl = VGroup(T("reads flow freely", 30, GREEN), T("writes wait for a person", 30, GOLD)).arrange(RIGHT, buff=1.6).shift(DOWN * 1.5)
        self.mid(s, 1, 0.55, FadeIn(fl), rt=0.6)
        self.close(s)

        # 11 · The moral
        s = "moral"; self.title(11, "The moral")
        it = rows([("reads see one user", GREEN), ("money in cents, under a hard cap", GREEN), ("the write waits for your yes", GOLD), ("a key makes a repeat harmless", GOLD)], 32, 0.35).shift(UP * 0.5)
        self.go(s, 0, LaggedStart(*[FadeIn(x, shift=RIGHT * 0.2) for x in it], lag_ratio=0.6), rt=2.6)
        n = T("Next: the same agent on three providers, and a test", 28, GOLD).to_edge(DOWN, buff=0.6)
        self.go(s, 1, FadeIn(n), rt=0.5)
        self.close(s)
