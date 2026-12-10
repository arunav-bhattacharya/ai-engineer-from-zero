"""3Blue1Brown-style twin of "A 3-tool bill-pay agent, end to end" (w08d7-flow), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
render: TIMELINE=.../w08d7-flow.timeline.json manim -r 2560,1440 --fps 30 w08d7-flow.manim.py BillPayFlow"""
import json, os
from manim import *

TL = json.load(open(os.environ["TIMELINE"]))
SC = {s["id"]: s for s in TL["scenes"]}
BG, INK, DIM = "#0f1013", "#ece6da", "#6b6f7a"
BLUE, GREEN, RED, GOLD, VIOLET = "#58c4dd", "#83c167", "#fc6255", "#f0c674", "#b294f0"
config.background_color = BG

# Scripts write plain text with a little markup; tex() turns it into LaTeX, so "$84.20" stays a price, not math.
TEX_ESC = {"\\": r"\textbackslash{}", "&": r"\&", "%": r"\%", "$": r"\$", "#": r"\#", "_": r"\_",
           "{": r"\{", "}": r"\}", "~": r"\textasciitilde{}", "^": r"\textasciicircum{}"}
TEX_SUB = [("<b>", r"\textbf{"), ("</b>", "}"), ("<i>", r"\emph{"), ("</i>", "}"), ("<tt>", r"\texttt{"), ("</tt>", "}"),
           ("“", "``"), ("”", "''"), ("’", "'"), ("→", r"$\rightarrow$"), ("←", r"$\leftarrow$"), ("×", r"$\times$"),
           ("≈", r"$\approx$"), ("    ", r"\quad ")]


def tex(s):
    s = "".join(TEX_ESC.get(c, c) for c in s)
    for a, b in TEX_SUB:
        s = s.replace(a, b)
    return s


def T(s, size=36, color=INK):
    return Tex(tex(s), font_size=size, color=color)


def node(label, color, w=2.3, h=0.9, size=30):
    box = RoundedRectangle(corner_radius=0.18, width=w, height=h, stroke_color=color, stroke_width=3, fill_color=color, fill_opacity=0.12)
    return VGroup(box, T(label, size)).arrange(ORIGIN)


def arrow(a, b, color=INK, buff=0.12):
    return Arrow(a.get_right() if a.get_x() < b.get_x() else a.get_left(), b.get_left() if a.get_x() < b.get_x() else b.get_right(),
                 buff=buff, stroke_width=4, color=color, max_tip_length_to_length_ratio=0.12)


def down(a, b, color=INK, buff=0.12):
    return Arrow(a.get_bottom(), b.get_top(), buff=buff, stroke_width=4, color=color, max_tip_length_to_length_ratio=0.12)


class BillPayFlow(Scene):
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

    def close(self, sid):
        self.until(SC[sid]["end"] - 0.55)
        if self.mobjects:
            self.play(*[FadeOut(m) for m in self.mobjects], run_time=0.45)
        self.until(SC[sid]["end"])

    def fit(self, sid, need, lead=1.7):  # k for a scene's last steps (need s at k = 1), so they end by the scene end - lead (rule: 1.6 s)
        return max(0.3, min(1.0, (SC[sid]["end"] - lead - self.renderer.time) / need))

    def title(self, n, text):
        self.add(T(f"<b>{n}</b>    {text}", 28, DIM).to_corner(UL, buff=0.45))

    def travel(self, arrows, color=GOLD, rt=0.9):  # dots along arrows, all at once
        dots = [Dot(color=color, radius=0.1).move_to(a.get_start()) for a in arrows]
        self.add(*dots)
        self.play(*[MoveAlongPath(d, Line(a.get_start(), a.get_end())) for d, a in zip(dots, arrows)], run_time=rt)
        self.remove(*dots)

    def construct(self):
        # 1 · The question
        s = "ask"; self.title(1, "The question")
        tools = VGroup(node("find_bills", GREEN, w=3.0, size=28), node("get_payment_status", GREEN, w=3.6, size=28),
                       node("schedule_payment", GOLD, w=3.4, size=28)).arrange(RIGHT, buff=0.5).shift(UP * 1.2)
        reads = T("look things up", 28, GREEN).next_to(tools[:2], DOWN, buff=0.35)
        write = T("moves money", 28, GOLD).next_to(tools[2], DOWN, buff=0.35)
        self.go(s, 0, LaggedStart(*[FadeIn(b, shift=UP * 0.1) for b in tools], lag_ratio=0.3), rt=1.2)
        self.wait(1.0); self.play(FadeIn(reads), run_time=0.5)
        self.wait(1.4); self.play(FadeIn(write), tools[2][0].animate.set_stroke(RED), run_time=0.5)
        q1 = T("Pay twice?", 40, RED).shift(DOWN * 1.2)
        q2 = T("Pay with nobody's yes?", 40, RED).next_to(q1, DOWN, buff=0.35)
        self.go(s, 1, Write(q1), rt=0.7)
        self.wait(1.6); self.play(Write(q2), run_time=0.8)
        today = T("This lesson: build it, and find out.", 34, GOLD).to_edge(DOWN, buff=0.5)
        self.go(s, 2, FadeIn(today, shift=UP * 0.1), rt=0.6)
        self.close(s)

        # 2 · The returns desk
        s = "desk"; self.title(2, "The returns desk")
        hd = T("A new cashier at the returns desk", 36, GOLD).to_edge(UP, buff=1.1)
        rows = [("the cashier", "the model", BLUE), ("the card that the customer taps", "the user ID from login", VIOLET),
                ("the manager's key", "the approval stop", GOLD), ("the stamp on a refunded receipt", "the idempotency key", GREEN)]
        table = VGroup(*[VGroup(T(a, 32, INK), T("→", 32, DIM), T(b, 32, c)) for a, b, c in rows])
        w = max(r[0].width for r in table)
        for r in table:
            r[1].next_to(r[0], RIGHT, buff=0.4 + w - r[0].width); r[2].next_to(r[1], RIGHT, buff=0.4)
        table.arrange(DOWN, aligned_edge=LEFT, buff=0.38).next_to(hd, DOWN, buff=0.7)
        self.go(s, 0, Write(hd), rt=0.8)
        self.wait(2.2); self.play(FadeIn(table[0], shift=RIGHT * 0.15), run_time=0.5)
        till = T("The till shows only the receipts on that card.", 28, DIM).to_edge(DOWN, buff=1.2)
        self.go(s, 1, FadeIn(till), rt=0.5)
        self.wait(2.6); self.play(FadeIn(table[1], shift=RIGHT * 0.15), run_time=0.5)
        sign = T("A sign that says ``ask the manager'' opens nothing.", 28, RED).move_to(till)
        self.go(s, 2, FadeIn(table[2], shift=RIGHT * 0.15), FadeOut(till), rt=0.5)
        self.wait(3.2); self.play(FadeIn(sign), run_time=0.5)
        twice = T("A receipt handed in twice shows the first refund.", 28, GREEN).move_to(till)
        self.go(s, 3, FadeOut(sign), rt=0.4)
        self.wait(2.0); self.play(FadeIn(table[3], shift=RIGHT * 0.15), FadeIn(twice), run_time=0.5)
        self.close(s)

        # 3 · The read side
        s = "read"; self.title(3, "The read side")
        you, loop, model = node("you", DIM, w=1.8), node("your loop", GREEN, w=2.4), node("the model", BLUE, w=2.4)
        top = VGroup(you, loop, model).arrange(RIGHT, buff=1.1).shift(UP * 1.6)
        a1, a2 = arrow(you, loop, DIM), arrow(loop, model, DIM)
        rd = node("find_bills", GREEN, w=2.8).next_to(loop, DOWN, buff=1.2)
        a3 = down(loop, rd, GREEN)
        say = T("“Pay my power bill in full on its due date.”", 32, GOLD).to_edge(UP, buff=1.0)
        self.go(s, 0, FadeIn(top), GrowArrow(a1), GrowArrow(a2), Write(say), rt=1.0)
        self.wait(0.6); self.travel([a1], GOLD, 0.7); self.travel([a2], GOLD, 0.7)
        call = T("model: <tt>find_bills('power')</tt>", 30, VIOLET).next_to(rd, RIGHT, buff=0.6)
        free = T("a read: no approval", 30, GREEN).next_to(call, DOWN, buff=0.25, aligned_edge=LEFT)
        self.go(s, 1, FadeIn(rd), GrowArrow(a3), FadeIn(call), rt=0.7)
        self.travel([a3], GOLD, 0.7)
        self.wait(1.4); self.play(FadeIn(free), run_time=0.5)
        res = T("BILL-1001 · City Power · $84.20", 30, GREEN).next_to(rd, DOWN, buff=0.5)
        where = Tex(r"\texttt{WHERE user\_id = 'u-100'}, from login", font_size=28, color=GOLD).next_to(res, DOWN, buff=0.25)
        self.go(s, 2, FadeIn(res, shift=DOWN * 0.1), rt=0.5)
        self.wait(2.8); self.play(FadeIn(where), run_time=0.5)
        never = T("BILL-2001 of u-200: never found. The model never sees a user ID.", 28, RED).to_edge(DOWN, buff=0.45)
        self.go(s, 3, FadeIn(never), rt=0.6)
        self.close(s)

        # 4 · The approval stop
        s = "stop"; self.title(4, "The approval stop")
        loop2, stop, wt, tb = node("your loop", GREEN, w=2.1), node("approval stop", RED, w=2.5), node("schedule_payment", GOLD, w=3.0), node("payments", VIOLET, w=2.0)
        chain = VGroup(loop2, stop, wt, tb).arrange(RIGHT, buff=1.05).shift(UP * 0.2)
        ar = [arrow(chain[i], chain[i + 1], DIM) for i in range(3)]
        req = T("model: <tt>schedule_payment(BILL-1001, 84.20, due date)</tt>", 30, VIOLET).to_edge(UP, buff=1.1)
        self.go(s, 0, FadeIn(chain), *[GrowArrow(a) for a in ar], FadeIn(req), rt=0.9)
        self.wait(1.0); self.travel([ar[0]], GOLD, 0.7)
        ask = T("APPROVAL NEEDED · approve? [y/N]", 32, RED).next_to(chain, DOWN, buff=0.8)
        self.go(s, 1, FadeIn(ask, shift=UP * 0.1), Indicate(stop, color=RED), rt=0.8)
        yes = T("y", 44, GOLD).next_to(ask, DOWN, buff=0.35)
        self.go(s, 2, FadeIn(yes), rt=0.4)
        self.wait(0.6); self.play(stop[0].animate.set_stroke(GREEN).set_fill(GREEN, 0.12), run_time=0.4)
        self.travel([ar[1]], GOLD, 0.6); self.travel([ar[2]], VIOLET, 0.6)
        done = T("PAY-7F3A21 · SCHEDULED · 1 row", 32, GREEN).to_edge(DOWN, buff=0.5)
        self.wait(0.4); self.play(FadeIn(done), run_time=0.5)
        self.close(s)

        # 5 · Make a guess
        s = "twice"; self.title(5, "Make a guess")
        again = T("The same call, sent again", 34, GOLD).to_edge(UP, buff=1.1)
        oops = T("approved again, by mistake", 30, RED).next_to(again, DOWN, buff=0.3)
        self.go(s, 0, Write(again), rt=0.8)
        self.wait(3.6); self.play(FadeIn(oops), run_time=0.5)
        how = T("How many payments?", 44, INK).shift(UP * 0.4)
        mark = T("?", 72, GOLD).next_to(how, DOWN, buff=0.4)
        self.go(s, 1, Write(how), rt=0.7)
        self.play(Write(mark), run_time=0.5)
        one = T("1", 72, GREEN).move_to(mark)
        key = Tex(r"key = hash(user, bill, amount, date)", font_size=32, color=VIOLET).next_to(one, DOWN, buff=0.5)
        self.go(s, 2, Transform(mark, one), rt=0.5)
        self.wait(1.2); self.play(FadeIn(key), run_time=0.5)
        uniq = T("The key column is unique: the 2nd insert does nothing.", 30, INK).to_edge(DOWN, buff=1.1)
        rep = T("<tt>repeat: true</tt>, the first payment", 30, GREEN).next_to(uniq, DOWN, buff=0.3)
        self.go(s, 3, FadeIn(uniq), rt=0.5)
        self.wait(3.4); self.play(FadeIn(rep), run_time=0.5)
        self.close(s)

        # 6 · Why not the prompt?
        s = "prompt"; self.title(6, "Why not the prompt?")
        sp = node("system prompt: “Always ask before you pay.”", GOLD, w=8.6, h=1.0, size=32).to_edge(UP, buff=1.2)
        self.go(s, 0, FadeIn(sp), rt=0.6)
        runs = VGroup(*[T(t, 30, GREEN if t == "asked" else RED) for t in ["asked", "asked", "asked", "asked", "paid"]]).arrange(RIGHT, buff=0.6).shift(UP * 0.2)
        most = T("most of the time: it asks", 30, GOLD).next_to(runs, UP, buff=0.35)
        miss = T("one miss = one payment that nobody approved", 32, RED).next_to(runs, DOWN, buff=0.4)
        self.go(s, 1, FadeIn(most), LaggedStart(*[FadeIn(r) for r in runs[:4]], lag_ratio=0.3), rt=1.2)
        self.wait(0.8); self.play(FadeIn(runs[4], scale=1.3), run_time=0.4)
        self.wait(0.6); self.play(FadeIn(miss), run_time=0.5)
        c1 = T("The model never runs a tool. Your loop does.", 34, INK).to_edge(DOWN, buff=1.3)
        c2 = T("Put the approval in code, before the write tool runs.", 34, GREEN).next_to(c1, DOWN, buff=0.3)
        self.go(s, 2, FadeIn(c1), rt=0.6)
        self.wait(3.0); self.play(Write(c2), run_time=1.0)
        self.close(s)

        # 7 · The moral
        s = "moral"; self.title(7, "The moral")
        q = T("What stops it?", 42).to_edge(UP, buff=1.2)
        a = T("Your code, not the model.", 38, GREEN).next_to(q, DOWN, buff=0.4)
        self.go(s, 0, Write(q), rt=0.7)
        self.wait(2.6); self.play(FadeIn(a, shift=UP * 0.1), run_time=0.5)
        m = VGroup(T("Two read tools run freely.", 32, GREEN), T("The write tool waits at a stop.", 32, GOLD),
                   T("A key makes a repeat harmless.", 32, VIOLET)).arrange(DOWN, buff=0.28).shift(DOWN * 0.6)
        self.go(s, 1, FadeIn(m[0]), rt=0.4)
        self.wait(1.8); self.play(FadeIn(m[1]), run_time=0.4)
        self.wait(1.8); self.play(FadeIn(m[2]), run_time=0.4)
        ck = T("Check the data, not the chat.", 34, GOLD).to_edge(DOWN, buff=1.0)
        nx = T("Next: the read side, up close", 28, DIM).to_edge(DOWN, buff=0.4)
        self.go(s, 2, Write(ck), rt=0.8)
        k = self.fit(s, 3.5)
        self.wait(3.0 * k); self.play(FadeIn(nx), run_time=0.5 * k)
        self.close(s)
        self.until(TL["duration"])
