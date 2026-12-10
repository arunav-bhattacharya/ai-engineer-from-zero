"""3Blue1Brown-style twin of "The ticket classifier and its test" (w04d7-setup), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
render: TIMELINE=.../w04d7-setup.timeline.json manim -r 2560,1440 --fps 30 w04d7-setup.manim.py TicketClassifier"""
import json, os
from manim import *

TL = json.load(open(os.environ["TIMELINE"]))
SC = {s["id"]: s for s in TL["scenes"]}
BG, INK, DIM = "#0f1013", "#ece6da", "#6b6f7a"
BLUE, GREEN, RED, GOLD, VIOLET = "#58c4dd", "#83c167", "#fc6255", "#f0c674", "#b294f0"
config.background_color = BG

# Scripts write plain text with a little markup; tex() turns it into LaTeX, so "$142.50" stays a price, not math.
TEX_ESC = {"\\": r"\textbackslash{}", "&": r"\&", "%": r"\%", "$": r"\$", "#": r"\#", "_": r"\_",
           "{": r"\{", "}": r"\}", "~": r"\textasciitilde{}", "^": r"\textasciicircum{}", "|": r"\textbar{}"}
TEX_SUB = [("<b>", r"\textbf{"), ("</b>", "}"), ("<i>", r"\emph{"), ("</i>", "}"), ("<tt>", r"\texttt{"), ("</tt>", "}"),
           ("“", "``"), ("”", "''"), ("’", "'"), ("→", r"$\rightarrow$"), ("−", r"$-$"), ("←", r"$\leftarrow$"), ("⇒", r"$\Rightarrow$"), ("    ", r"\quad "), ("\x01", r"\textless{}"), ("\x02", r"\textgreater{}")]


def tex(s):
    s = s.replace("&lt;", "\x01").replace("&gt;", "\x02")  # angle brackets as text, after the escapes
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


def person(color, r=0.3):
    return VGroup(Circle(r, color=color, fill_opacity=0.3), RoundedRectangle(corner_radius=0.2, width=r * 2.8, height=r * 2.6, color=color, fill_opacity=0.15)).arrange(DOWN, buff=0.08)



def card(lines, color, size=28, w=None):  # a reply or a prompt as a card of text lines
    txt = VGroup(*[T(s, size, color) for s in lines]).arrange(DOWN, aligned_edge=LEFT, buff=0.18)
    box = RoundedRectangle(corner_radius=0.15, width=(w or txt.width + 0.7), height=txt.height + 0.6,
                           stroke_color=color, stroke_width=3, fill_color=color, fill_opacity=0.08)
    return VGroup(box, txt.move_to(box))


class TicketClassifier(Scene):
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

    def title(self, n, text):
        self.add(T(f"<b>{n}</b>    {text}", 28, DIM).to_corner(UL, buff=0.45))

    def travel(self, a, color=GOLD, rt=0.9):  # a dot along an arrow
        d = Dot(color=color, radius=0.1).move_to(a.get_start())
        self.add(d)
        self.play(MoveAlongPath(d, Line(a.get_start(), a.get_end())), run_time=rt)
        self.remove(d)

    def construct(self):
        # 1 · The question
        s = "ask"; self.title(1, "The question")
        zs = card(["zero-shot: 16 of 20"], BLUE, 34).shift(LEFT * 3 + DOWN * 0.3)
        fs = card(["few-shot: 17 of 20"], GOLD, 34).shift(RIGHT * 3 + DOWN * 0.3)
        self.go(s, 0, FadeIn(zs, shift=UP * 0.15), rt=0.7)
        self.play(FadeIn(fs, shift=UP * 0.15), run_time=0.7)
        q = T("So is few-shot better?", 48).to_edge(UP, buff=1.2)
        # drawn ahead of the short last line, so the scene is complete 1.6 s before it ends
        self.until(self.line(s, 1) - 0.2)
        self.play(Write(q), run_time=0.5)
        self.close(s)

        # 2 · Route one ticket
        s = "why"; self.title(2, "Route one ticket")
        tk = card(["a support ticket"], GOLD, 30).shift(LEFT * 4.2 + UP * 1.2)
        cl = node("classify.py", BLUE, w=2.8).shift(UP * 1.2)
        a = arrow(tk, cl)
        self.go(s, 0, FadeIn(tk), FadeIn(cl), GrowArrow(a), rt=0.9)
        t1 = T("``My payment failed, and the bill is due tomorrow.''", 30, GOLD).next_to(tk, DOWN, buff=0.35).align_to(tk, LEFT)
        self.go(s, 1, FadeIn(t1, shift=UP * 0.1))
        self.travel(a, GOLD, 0.8)
        js = card(['<tt>{"category": "payment_failed",</tt>', '<tt> "priority": "high", "reason": "..."}</tt>'], BLUE, 26).shift(RIGHT * 3.4 + DOWN * 0.7)
        self.go(s, 2, FadeIn(js, shift=LEFT * 0.2))
        ro = VGroup(T("rules only?", 32, INK), T("rules + examples?", 32, INK)).arrange(RIGHT, buff=1.0).shift(DOWN * 2.1 + LEFT * 2.2)
        self.go(s, 3, LaggedStart(*[FadeIn(m, shift=UP * 0.15) for m in ro], lag_ratio=0.6), rt=1.2)
        wish = T("The wish: a number that says which prompt is better", 32, VIOLET).to_edge(DOWN, buff=0.45)
        self.go(s, 4, FadeOut(ro), Write(wish), rt=1.1)
        self.close(s)

        # 3 · The obvious fix
        s = "fix"; self.title(3, "The obvious fix")
        f1 = T("Try a few tickets by hand. Keep the prompt that looks better.", 34, GOLD).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(f1), rt=1.1)
        ch = VGroup(card(["new examples"], RED, 32), card(["a new model"], RED, 32)).arrange(RIGHT, buff=1.0).shift(UP * 0.3)
        self.go(s, 1, LaggedStart(*[FadeIn(m, shift=UP * 0.15) for m in ch], lag_ratio=0.5), rt=1.0)
        sc = T("The score moves.", 40).shift(DOWN * 1.1)
        wh = T("Which change moved it?", 32, RED).next_to(sc, DOWN, buff=0.3)
        self.go(s, 2, FadeIn(sc), rt=0.6)
        self.play(FadeIn(wh), run_time=0.6)
        well = T("Two changes at once teach you nothing.", 32, DIM).to_edge(DOWN, buff=0.45)
        self.go(s, 3, FadeIn(well))
        self.close(s)

        # 4 · An A/B test
        s = "ab"; self.title(4, "An A/B test")
        tr = node("replayed traffic", GOLD, w=3.2).shift(LEFT * 3.8 + UP * 0.9)
        pa = node("retry policy A", BLUE, w=3.0).shift(RIGHT * 1.6 + UP * 1.9)
        pb = node("retry policy B", BLUE, w=3.0).shift(RIGHT * 1.6 + DOWN * 0.1)
        aa, ab = arrow(tr, pa), arrow(tr, pb)
        self.go(s, 0, FadeIn(tr), FadeIn(pa), FadeIn(pb), GrowArrow(aa), GrowArrow(ab), rt=1.0)
        maps = [("the traffic", "the 20 labeled tickets"), ("the policies", "the prompts: only the examples change"), ("the metrics", "the scores against the gold labels")]
        table = VGroup(*[VGroup(T(x, 30, GOLD), T("→", 30, DIM), T(y, 30)) for x, y in maps])
        w = max(r[0].width for r in table)
        for r in table:
            r[1].next_to(r[0], RIGHT, buff=0.35 + w - r[0].width); r[2].next_to(r[1], RIGHT, buff=0.35)
        table.arrange(DOWN, aligned_edge=LEFT, buff=0.3).to_edge(DOWN, buff=0.6)
        for k in range(3):
            self.go(s, 1 + k, FadeIn(table[k], shift=RIGHT * 0.2), rt=0.6)
        self.close(s)

        # 5 · Make a guess
        s = "tricky"; self.title(5, "Make a guess")
        q = T("Three tickets are tricky on purpose.", 44).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(q))
        rows = [("#7  autopay, but due today", "autopay / high", GREEN),
                ("#19  ``two times'', but a fee was doubled", "fees / medium", GREEN),
                ("#20  ``payment failed'', but a scam email", "fraud / high", RED)]
        tb = VGroup(*[VGroup(T(x, 30), T("→", 30, DIM), T(y, 30, c)) for x, y, c in rows])
        w = max(r[0].width for r in tb)
        for r in tb:
            r[1].next_to(r[0], RIGHT, buff=0.35 + w - r[0].width); r[2].next_to(r[1], RIGHT, buff=0.35)
        tb.arrange(DOWN, aligned_edge=LEFT, buff=0.42).shift(DOWN * 0.2)
        for k in range(2):
            self.go(s, 1 + k, FadeIn(tb[k][0]), rt=0.5)
            self.play(FadeIn(tb[k][1:], shift=RIGHT * 0.15), run_time=0.6)
        self.go(s, 3, FadeIn(tb[2][0]), rt=0.5)
        rule = T("Fraud and another category? Fraud wins.", 34, GOLD).to_edge(DOWN, buff=0.6)
        self.go(s, 4, FadeIn(tb[2][1:], shift=RIGHT * 0.15), rt=0.6)
        self.play(FadeIn(rule), run_time=0.6)
        self.close(s)

        # 6 · Name it
        s = "name"; self.title(6, "Name it")
        hd = T("Classifier", 60).shift(UP * 2.0)
        sub = T("puts each input into one label from a fixed set", 32, DIM).next_to(hd, DOWN, buff=0.3)
        self.go(s, 0, Write(hd), FadeIn(sub), rt=1.0)
        g = VGroup(T("gold label", 34, VIOLET), T("the answer a person decided is correct", 30)).arrange(DOWN, buff=0.15).shift(LEFT * 3.4 + DOWN * 0.6)
        ac = VGroup(T("accuracy", 34, VIOLET), T("the share that matches the gold label", 30)).arrange(DOWN, buff=0.15).shift(RIGHT * 3.4 + DOWN * 0.6)
        self.go(s, 1, FadeIn(g, shift=UP * 0.15))
        self.go(s, 2, FadeIn(ac, shift=UP * 0.15))
        self.close(s)

        # 7 · Where it breaks
        s = "limits"; self.title(7, "Where it breaks")
        hd = T("Where does the picture break?", 44).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(hd))
        r1 = T("run 1:  #19  fees / medium", 32, GREEN).shift(UP * 0.9 + LEFT * 2.8)
        r2 = T("run 2:  #19  duplicate charge", 32, RED).next_to(r1, DOWN, buff=0.3).align_to(r1, LEFT)
        self.go(s, 1, FadeIn(r1), rt=0.6)
        self.wait(0.6)
        self.play(FadeIn(r2), run_time=0.6)
        pts = T("20 tickets: 1 ticket = 5 points", 34, GOLD).shift(RIGHT * 3.0 + UP * 0.6)
        self.go(s, 2, FadeIn(pts, shift=UP * 0.15))
        ch = VGroup(T("run twice", 32, VIOLET), T("read the misses", 32, VIOLET), T("grow the test set", 32, VIOLET)).arrange(RIGHT, buff=1.0).to_edge(DOWN, buff=0.7)
        self.go(s, 3, LaggedStart(*[FadeIn(m, shift=UP * 0.15) for m in ch], lag_ratio=0.5), rt=1.4)
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        q = T("One ticket better. Is few-shot better?", 44).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(q))
        m1 = T("Not yet. One ticket is inside the noise.", 34, GOLD).shift(UP * 0.6)
        self.go(s, 1, FadeIn(m1, shift=UP * 0.2))
        m2 = T("Change one thing. Hold the rest still. Count fraud on its own.", 36, GREEN).next_to(m1, DOWN, buff=0.6)
        self.go(s, 2, Write(m2), rt=1.2)
        nx = T("Next: how the script scores each reply", 30, DIM).to_edge(DOWN, buff=0.5)
        self.go(s, 3, FadeIn(nx))
        self.close(s)
        self.until(TL["duration"])
