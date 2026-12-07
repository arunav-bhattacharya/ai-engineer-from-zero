"""3Blue1Brown-style twin of "Cost and latency, counted in tokens" (w01d7-cost), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
render: TIMELINE=.../w01d7-cost.timeline.json manim -r 2560,1440 --fps 30 w01d7-cost.manim.py Cost"""
import json, os
from manim import *

TL = json.load(open(os.environ["TIMELINE"]))
SC = {s["id"]: s for s in TL["scenes"]}
BG, INK, DIM = "#0f1013", "#ece6da", "#6b6f7a"
BLUE, GREEN, RED, GOLD, VIOLET = "#58c4dd", "#83c167", "#fc6255", "#f0c674", "#b294f0"
config.background_color = BG

# Scripts write plain text with a little markup; tex() turns it into LaTeX, so "$5,000" stays a price, not math.
TEX_ESC = {"\\": r"\textbackslash{}", "&": r"\&", "%": r"\%", "$": r"\$", "#": r"\#", "_": r"\_",
           "{": r"\{", "}": r"\}", "~": r"\textasciitilde{}", "^": r"\textasciicircum{}"}
TEX_SUB = [("<b>", r"\textbf{"), ("</b>", "}"), ("<i>", r"\emph{"), ("</i>", "}"), ("<tt>", r"\texttt{"), ("</tt>", "}"),
           ("“", "``"), ("”", "''"), ("’", "'"), ("→", r"$\rightarrow$"), ("←", r"$\leftarrow$"), ("⇒", r"$\Rightarrow$"), ("    ", r"\quad ")]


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


def varrow(a, b, color=INK, buff=0.12):  # top to bottom, or bottom to top
    down = a.get_y() > b.get_y()
    return Arrow(a.get_bottom() if down else a.get_top(), b.get_top() if down else b.get_bottom(), buff=buff, stroke_width=4, color=color,
                 max_tip_length_to_length_ratio=0.15)


def person(color, r=0.3):
    return VGroup(Circle(r, color=color, fill_opacity=0.3), RoundedRectangle(corner_radius=0.2, width=r * 2.8, height=r * 2.6, color=color, fill_opacity=0.15)).arrange(DOWN, buff=0.08)


class Cost(Scene):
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


    def rows(self, items, size=32, buff=0.28):
        return VGroup(*[T(t, size, c) for t, c in items]).arrange(DOWN, aligned_edge=LEFT, buff=buff)

    def line3(self):  # Customer -> FAQ bot -> Hosted model
        c, b, m = node("Customer", BLUE), node("FAQ bot", GOLD), node("Hosted model", VIOLET, w=2.8)
        g = VGroup(c, b, m).arrange(RIGHT, buff=1.6)
        return c, b, m, arrow(c, b), arrow(b, m), g

    def bar(self, w, color, h=0.5):
        return Rectangle(width=max(w, 0.02), height=h, stroke_color=color, stroke_width=3, fill_color=color, fill_opacity=0.45)

    def construct(self):
        # 1 · The question
        s = "ask"; self.title(1, "The question")
        c, b, m, a1, a2, g = self.line3(); g.shift(DOWN * 0.3)
        self.go(s, 0, FadeIn(g), GrowArrow(a1), GrowArrow(a2))
        one = T("one call: less than a cent", 34, GREEN).next_to(g, DOWN, buff=0.8)
        self.go(s, 1, Write(one))
        self.travel(a1, rt=0.5); self.travel(a2, rt=0.5)
        q = T("So why does finance call you about the bill?", 40, GOLD).to_edge(UP, buff=1.3)
        self.go(s, 2, Write(q))
        self.close(s)

        # 2 · A bill per token
        s = "bill"; self.title(2, "A bill per token")
        f = T("cost = tokens in × input price + tokens out × output price", 34, INK).to_edge(UP, buff=1.3)
        self.go(s, 0, Write(f))
        pr = T("Claude Sonnet 5.5, example prices:  $2 per million in  ·  $10 per million out", 30, VIOLET).next_to(f, DOWN, buff=0.5)
        self.go(s, 1, FadeIn(pr))
        calc = self.rows([("in:   2,000 × $2 / 1,000,000 = $0.004", INK), ("out:  300 × $10 / 1,000,000 = $0.003", INK),
                          ("one call = $0.007", GREEN)], 34).next_to(pr, DOWN, buff=0.6)
        self.go(s, 2, LaggedStart(*[FadeIn(r, shift=RIGHT * 0.2) for r in calc], lag_ratio=0.5), rt=2.0)
        day = T("× 100,000 calls a day = $700 a day", 38, RED).next_to(calc, DOWN, buff=0.5)
        self.go(s, 3, Write(day))
        wish = T("The wish: a bill that you can predict, and cut.", 32, GOLD).to_edge(DOWN, buff=0.5)
        self.go(s, 4, Write(wish))
        self.close(s)

        # 3 · Make a guess
        s = "guess"; self.title(3, "Make a guess")
        lp, lr = T("prompt", 32, GOLD), T("reply", 32, GREEN)
        bp, br = self.bar(6.0, GOLD), self.bar(0.9, GREEN)
        unit = T("in tokens", 30, DIM)
        VGroup(lp, lr).arrange(DOWN, aligned_edge=RIGHT, buff=0.7).move_to(LEFT * 4.6 + UP * 0.6)
        bp.next_to(lp, RIGHT, buff=0.4, aligned_edge=ORIGIN).align_to(LEFT * 3.6, LEFT); br.move_to(bp).align_to(bp, LEFT).match_y(lr)
        np_, nr = T("2,000", 30).next_to(bp, RIGHT, buff=0.3), T("300", 30).next_to(br, RIGHT, buff=0.3)
        unit.next_to(bp, UP, buff=0.5).align_to(bp, LEFT)
        self.go(s, 0, FadeIn(lp), FadeIn(lr), GrowFromEdge(bp, LEFT), GrowFromEdge(br, LEFT), FadeIn(np_), FadeIn(nr), FadeIn(unit), rt=1.2)
        q = T("Which part costs more? Make a guess.", 38, VIOLET).to_edge(UP, buff=1.3)
        self.go(s, 1, Write(q))
        bp2, br2 = self.bar(6.0, GOLD).move_to(bp).align_to(bp, LEFT), self.bar(4.5, GREEN).move_to(br).align_to(br, LEFT)
        np2, nr2 = T("$0.004", 30).next_to(bp2, RIGHT, buff=0.3), T("$0.003", 30).next_to(br2, RIGHT, buff=0.3)
        unit2 = T("in dollars", 30, DIM).move_to(unit).align_to(unit, LEFT)
        self.go(s, 2, FadeOut(q), Transform(bp, bp2), Transform(br, br2), Transform(np_, np2), Transform(nr, nr2), Transform(unit, unit2), rt=1.2)
        even = T("almost even", 32, GOLD).next_to(VGroup(bp, br), DOWN, buff=0.6)
        self.play(FadeIn(even), run_time=0.5)
        w = T("Well. A token is not just a token.", 36, INK).to_edge(UP, buff=1.3)
        self.go(s, 3, Write(w))
        five = T("each output token costs about 5× an input token", 34, RED).to_edge(DOWN, buff=0.7)
        self.go(s, 4, Write(five))
        self.close(s)

        # 4 · A print shop
        s = "shop"; self.title(4, "A print shop")
        you, shop, out = node("You", BLUE), node("Print shop", GOLD, w=2.6), node("Printed pages", GREEN, w=2.8)
        g = VGroup(you, shop, out).arrange(RIGHT, buff=1.5).to_edge(UP, buff=1.4)
        a1, a2 = arrow(you, shop), arrow(shop, out)
        self.go(s, 0, FadeIn(g), GrowArrow(a1), GrowArrow(a2))
        cost = self.rows([("reading a page: one price", INK), ("printing a page: 5 times more", RED)], 32).next_to(g, DOWN, buff=0.6)
        self.go(s, 1, FadeIn(cost[0]))
        self.travel(a1, rt=0.6); self.travel(a2, GREEN, rt=0.6)
        self.play(FadeIn(cost[1]), run_time=0.5)
        mp = T("Map it, part by part.", 32, DIM).next_to(cost, DOWN, buff=0.5)
        self.go(s, 2, FadeIn(mp))
        m1 = T("pages that you hand over  →  input tokens", 32, VIOLET).next_to(mp, DOWN, buff=0.35)
        self.go(s, 3, FadeIn(m1, shift=RIGHT * 0.2), you.animate.set_color(VIOLET))
        m2 = T("printed pages  →  output tokens", 32, VIOLET).next_to(m1, DOWN, buff=0.3)
        self.go(s, 4, FadeIn(m2, shift=RIGHT * 0.2))
        brk = self.rows([("The shop keeps your order.", INK), ("A model forgets it: the whole history goes again, and you pay again.", RED)], 30)
        brk.next_to(cost, DOWN, buff=0.6)
        self.go(s, 5, FadeOut(mp), FadeOut(m1), FadeOut(m2), FadeIn(brk[0]))
        self.play(FadeIn(brk[1]), run_time=0.6)
        cache = T("Prompt caching: the same start costs less.", 34, GREEN).next_to(brk, DOWN, buff=0.6)
        self.go(s, 6, Write(cache))
        self.close(s)

        # 5 · The second bill
        s = "wait"; self.title(5, "The second bill")
        ax = NumberLine(x_range=[0, 7, 1], length=10.5, include_numbers=True, font_size=28, color=DIM).shift(DOWN * 0.8)
        sec = T("seconds", 26, DIM).next_to(ax, DOWN, buff=0.5)
        self.go(s, 0, Create(ax), FadeIn(sec))
        st = self.rows([("1 · read the whole prompt", VIOLET), ("2 · write one token per pass", GREEN)], 32).to_edge(UP, buff=1.3)
        self.go(s, 1, FadeIn(st))
        u = ax.get_unit_size()
        tt = self.bar(0.5 * u, VIOLET, 0.45).move_to(ax.n2p(0.25) + UP * 0.6)
        tl = T("first token: 0.5 s", 28, VIOLET).next_to(tt, UP, buff=0.9).align_to(tt, LEFT)
        self.go(s, 2, GrowFromEdge(tt, LEFT), FadeIn(tl))
        ob = self.bar(6 * u, GREEN, 0.45).move_to(ax.n2p(3.5) + UP * 0.6)
        ol = T("300 tokens at 50 a second: 6 s", 28, GREEN).next_to(ob, UP, buff=0.25)
        tot = T("about 6.5 s", 34, RED).next_to(ax, UP, buff=1.9).align_to(ob, RIGHT)
        self.go(s, 3, GrowFromEdge(ob, LEFT), FadeIn(ol), rt=1.4)
        self.play(FadeIn(tot), run_time=0.5)
        q = T("Cut the reply in half. How long now? Make a guess.", 34, VIOLET).to_edge(DOWN, buff=0.4)
        self.go(s, 4, Write(q))
        ob2 = self.bar(3 * u, GREEN, 0.45).move_to(ax.n2p(2.0) + UP * 0.6)
        ol2 = T("150 tokens: 3 s", 28, GREEN).next_to(ob2, UP, buff=0.25)
        tot2 = T("about 3.5 s", 34, GREEN).move_to(tot).align_to(ob2, RIGHT)
        note = T("example numbers, made up: the output length drives the wait", 30, DIM).to_edge(DOWN, buff=0.4)
        self.go(s, 5, Transform(ob, ob2), Transform(ol, ol2), Transform(tot, tot2), FadeOut(q), rt=1.2)
        self.play(FadeIn(note), run_time=0.5)
        self.close(s)

        # 6 · Two customers
        s = "stream"; self.title(6, "Two customers")
        n1, n2 = T("customer 1", 30, BLUE), T("customer 2", 30, BLUE)
        VGroup(n1, n2).arrange(DOWN, aligned_edge=RIGHT, buff=1.1).move_to(LEFT * 5.0 + UP * 0.6)
        x0 = -3.6; W = 8.4 / 6.5   # 6.5 s across 8.4 units
        self.go(s, 0, FadeIn(n1), FadeIn(n2))
        wait1 = self.bar(6.5 * W, DIM, 0.45).move_to([x0 + 6.5 * W / 2, n1.get_y(), 0])
        w1 = T("nothing yet ...", 28, DIM).move_to(wait1)
        self.go(s, 1, GrowFromEdge(wait1, LEFT), FadeIn(w1), rt=1.4)
        f2 = self.bar(0.5 * W, VIOLET, 0.45).move_to([x0 + 0.25 * W, n2.get_y(), 0])
        r2 = self.bar(6 * W, GREEN, 0.45).move_to([x0 + 0.5 * W + 3 * W, n2.get_y(), 0])
        w2 = T("words arrive as the model writes them", 28, INK).move_to(r2)
        self.go(s, 2, GrowFromEdge(f2, LEFT), rt=0.4)
        self.play(GrowFromEdge(r2, LEFT), FadeIn(w2), run_time=1.4)
        full = T("the whole reply", 28, INK).move_to(wait1)
        done = T("both finish at 6.5 s · only one felt slow", 32, GOLD).next_to(VGroup(n1, n2, r2), DOWN, buff=0.7)
        self.go(s, 3, wait1.animate.set_color(GREEN), Transform(w1, full), FadeIn(done))
        names = self.rows([("time to first token (TTFT): the wait before the first word", VIOLET),
                           ("streaming: each token goes out as the model writes it", VIOLET)], 30).to_edge(UP, buff=1.2)
        self.go(s, 4, FadeIn(names[0]))
        self.play(FadeIn(names[1]), run_time=0.6)
        bk = T("backend terms: time to first byte, and a chunked response", 30, GREEN).to_edge(DOWN, buff=0.5)
        self.go(s, 5, Write(bk))
        self.close(s)

        # 7 · Cut both bills
        s = "limits"; self.title(7, "Cut both bills")
        h = T("How do you cut both bills?", 38, INK).to_edge(UP, buff=1.3)
        self.go(s, 0, Write(h))
        cut = self.rows([("smaller model: cheap tiers $0.10 in, $0.50 out per million, about 20× less", GREEN),
                         ("fewer output tokens, and fewer calls", GREEN),
                         ("stable parts first: one changed token near the start breaks the cache after it", GOLD),
                         ("streaming: the same finish, a shorter feel", VIOLET)], 30, 0.45).next_to(h, DOWN, buff=0.6)
        for k in range(4):
            self.go(s, k + 1, FadeIn(cut[k], shift=RIGHT * 0.2))
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        q = T("Why does finance call?", 38, INK).to_edge(UP, buff=1.3)
        self.go(s, 0, Write(q))
        big = T("$0.007 × 100,000 = $700 a day", 40, RED).next_to(q, DOWN, buff=0.6)
        self.go(s, 1, Write(big))
        two = self.rows([("cost = tokens × price, and output costs more", VIOLET), ("latency = the first token, then the rest", VIOLET)], 34).next_to(big, DOWN, buff=0.6)
        self.go(s, 2, FadeIn(two[0]))
        self.play(FadeIn(two[1]), run_time=0.6)
        pr = T("Count the tokens, and you can predict both bills.", 36, GOLD).next_to(two, DOWN, buff=0.6)
        self.go(s, 3, Write(pr))
        nx = T("Next: a trace of every call.", 30, DIM).to_edge(DOWN, buff=0.5)
        self.go(s, 4, FadeIn(nx))
        self.close(s)
