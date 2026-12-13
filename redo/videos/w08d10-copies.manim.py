"""Manim version of "One fact, four copies, one forget" (w08d10-copies).
Every animation starts at its line from the timeline in $TIMELINE (the estimate, or the voiced timeline).
A time inside a line comes from the word position of a phrase in that line, as in the House 3D frames."""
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
           ("“", "``"), ("”", "''"), ("’", "'"), ("→", r"$\rightarrow$"), ("←", r"$\leftarrow$"), ("⇒", r"$\Rightarrow$"),
           ("×", r"$\times$"), ("·", r"$\cdot$"), ("    ", r"\quad ")]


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


def recolor(n, color):
    """Animate a node to a new colour: the box stroke and fill."""
    return n[0].animate.set_stroke(color).set_fill(color, opacity=0.12)


def link(a, b, color=INK, both=False, buff=0.1):
    """An arrow between the nearest sides of two nodes. Two nodes that overlap in x by more than half a unit get a
    vertical arrow inside the overlap, so the arrow never crosses a box."""
    lo, hi = max(a.get_left()[0], b.get_left()[0]) + 0.25, min(a.get_right()[0], b.get_right()[0]) - 0.25
    if lo <= hi and abs(a.get_y() - b.get_y()) > 0.5:
        x, down = (lo + hi) / 2, a.get_y() > b.get_y()
        A = [x, (a.get_bottom() if down else a.get_top())[1], 0]; B = [x, (b.get_top() if down else b.get_bottom())[1], 0]
    else:
        A = a.get_right() if a.get_x() < b.get_x() - 0.5 else a.get_left() if a.get_x() > b.get_x() + 0.5 else (a.get_bottom() if a.get_y() > b.get_y() else a.get_top())
        B = b.get_left() if a.get_x() < b.get_x() - 0.5 else b.get_right() if a.get_x() > b.get_x() + 0.5 else (b.get_top() if a.get_y() > b.get_y() else b.get_bottom())
    k = DoubleArrow if both else Arrow
    return k(A, B, buff=buff, stroke_width=4, color=color, max_tip_length_to_length_ratio=0.12)


def words(t):
    return len(t.split())


class CopiesForget(Scene):
    def until(self, t):
        dt = t - self.renderer.time
        if dt > 1e-3:
            self.wait(dt)

    def line(self, sid, k):
        return SC[sid]["lines"][k]["start"]

    def at(self, sid, k, phrase):
        """The time of a phrase inside line k: its word position, scaled to the line span."""
        ln = SC[sid]["lines"][k]; i = ln["text"].index(phrase)
        return ln["start"] + (ln["end"] - ln["start"]) * words(ln["text"][:i]) / words(ln["text"])

    def go(self, t, *anims, rt=0.7):
        self.until(t)
        if anims:
            self.play(*anims, run_time=rt)

    def close(self, sid):
        self.until(SC[sid]["end"] - 0.55)
        if self.mobjects:
            self.play(*[FadeOut(m) for m in self.mobjects], run_time=0.45)
        self.until(SC[sid]["end"])

    def title(self, n, text):
        self.add(T(f"<b>{n}</b>    {text}", 28, DIM).to_corner(UL, buff=0.45))

    def quote(self, text, color=GOLD):
        return T(f"``{text}''", 32, color).to_edge(UP, buff=1.1)

    def copies(self):
        """The copies diagram, symmetric about the centre line: the assistant in the middle, the user and the model above,
        the raw chat and the summary down on the left, the answer cache and the facts table down on the right."""
        app = node("the assistant", BLUE, w=2.6).shift(UP * 0.2)
        user, model = node("user", INK, w=1.5).move_to([-3.2, 1.6, 0]), node("model", INK, w=1.6).move_to([3.2, 1.6, 0])
        chat, cache = node("raw chat", DIM, w=2.1).move_to([-2.6, -1.2, 0]), node("answer cache", DIM, w=2.6).move_to([2.6, -1.2, 0])
        summ, facts = node("summary", DIM, w=2.0).move_to([-5.0, -2.6, 0]), node("facts table", DIM, w=2.3).move_to([5.0, -2.6, 0])
        arrows = VGroup(link(user, app), link(app, model, both=True), link(app, chat), link(chat, summ), link(app, cache, both=True), link(cache, facts, both=True))
        return dict(app=app, user=user, model=model, chat=chat, cache=cache, sum=summ, facts=facts, arrows=arrows)

    def construct(self):
        # 1 · The question
        s = "ask"; self.title(1, "The question")
        us, ap, fa = node("user", INK, w=1.5), node("the assistant", BLUE, w=2.6), node("facts table", GOLD, w=2.3)
        VGroup(us, ap, fa).arrange(RIGHT, buff=1.0).shift(UP * 0.1)
        q = self.quote("My landlord is Maria Ortiz.")
        self.go(self.line(s, 0), FadeIn(us), FadeIn(ap), GrowArrow(link(us, ap)), FadeIn(q), rt=0.8)
        self.play(GrowArrow(link(ap, fa)), FadeIn(fa), run_time=0.6)
        q2 = self.quote("Please forget my landlord.")
        self.go(self.line(s, 1), FadeTransform(q, q2))
        x = Cross(fa, stroke_color=GREEN, stroke_width=5)
        d1 = T("one row deleted", 28, GREEN).next_to(fa, DOWN, buff=0.35)
        self.go(self.at(s, 1, "The code") + 0.6, Create(x), FadeIn(d1))
        q3 = self.quote("Done, I forgot it.", BLUE)
        self.go(self.at(s, 1, "and replies") + 0.4, FadeTransform(q2, q3))
        q4 = self.quote("Who is my landlord?")
        g = T("Does her name come back? Make a guess.", 32).to_edge(DOWN, buff=0.8)
        self.go(self.line(s, 2), FadeTransform(q3, q4))
        self.go(self.at(s, 2, "Does"), FadeIn(g, shift=UP * 0.2))
        self.close(s)

        # 2 · Moving out of a flat
        s = "flat"; self.title(2, "Moving out of a flat")
        you = node("you, moving out", INK, w=3.0).shift(UP * 0.1)
        bell, post = node("door bell", GOLD, w=2.2).move_to([-3.6, 1.7, 0]), node("post in the hall", RED, w=3.0).move_to([3.6, 1.7, 0])
        rota, keys = node("cleaning rota", RED, w=2.7).move_to([-3.6, -1.7, 0]), node("spare key list", RED, w=2.8).move_to([3.6, -1.7, 0])
        self.go(self.line(s, 0), FadeIn(you))
        self.go(self.line(s, 1), GrowArrow(link(you, bell)), FadeIn(bell))
        self.go(self.at(s, 1, "off") + 0.4, recolor(bell, GREEN))
        for n, ph in ((post, "on the post"), (rota, "on the cleaning"), (keys, "on the spare")):
            self.go(self.at(s, 2, ph), GrowArrow(link(you, n)), FadeIn(n), rt=0.5)
        r = T("A real move out clears each place.", 32, GREEN).to_edge(DOWN, buff=0.7)
        self.go(self.line(s, 3) + 0.3, recolor(post, GREEN), recolor(rota, GREEN), recolor(keys, GREEN), rt=0.8)
        self.play(FadeIn(r, shift=UP * 0.2), run_time=0.5)
        self.close(s)

        # 3 · Follow one sentence
        s = "follow"; self.title(3, "Follow one sentence")
        C = self.copies(); q = self.quote("My landlord is Maria Ortiz.")
        self.go(self.line(s, 0), FadeIn(C["user"]), FadeIn(C["app"]), FadeIn(C["model"]), GrowArrow(C["arrows"][0]), GrowArrow(C["arrows"][1]), FadeIn(q), rt=0.8)
        self.go(self.line(s, 1) + 0.3, GrowArrow(C["arrows"][2]), FadeIn(C["chat"]), rt=0.6)
        self.play(recolor(C["chat"], GOLD), run_time=0.4)
        self.go(self.at(s, 1, "Second") + 0.3, GrowArrow(C["arrows"][4]), FadeIn(C["cache"]), GrowArrow(C["arrows"][5]), FadeIn(C["facts"]), rt=0.7)
        self.play(recolor(C["facts"], GOLD), run_time=0.4)
        self.go(self.line(s, 2) + 0.6, GrowArrow(C["arrows"][3]), FadeIn(C["sum"]), rt=0.6)
        self.play(recolor(C["sum"], GOLD), run_time=0.4)
        self.go(self.at(s, 3, "keeps") + 0.6, recolor(C["cache"], GOLD))
        f = T("One sentence, four copies.", 32, VIOLET).to_edge(DOWN, buff=0.45)
        self.go(self.at(s, 3, "keeps") + 2.0, FadeIn(f, shift=UP * 0.2), rt=0.5)
        self.close(s)

        # 4 · The obvious forget
        s = "trap"; self.title(4, "The obvious forget")
        C = self.copies()
        for k in ("chat", "sum", "cache", "facts"):
            C[k][0].set_stroke(GOLD).set_fill(GOLD, opacity=0.12)
        q = self.quote("Please forget my landlord.")
        self.go(self.line(s, 0), *[FadeIn(C[k]) for k in ("app", "user", "model", "chat", "sum", "cache", "facts")], FadeIn(C["arrows"]), FadeIn(q), rt=0.8)
        self.go(self.line(s, 0) + 2.0, recolor(C["facts"], GREEN))
        q2 = self.quote("Who is my landlord?")
        self.go(self.line(s, 1), FadeTransform(q, q2))
        q3 = self.quote("Maria Ortiz.", RED)
        self.go(self.at(s, 1, "and it answers"), FadeTransform(q2, q3), recolor(C["cache"], RED))
        self.go(self.line(s, 2) + 0.4, recolor(C["sum"], RED), recolor(C["chat"], RED))
        r = T("A copy of a fact is the fact.", 32, GOLD).to_edge(DOWN, buff=0.45)
        self.go(self.at(s, 3, "A copy"), FadeIn(r, shift=UP * 0.2))
        self.close(s)

        # 5 · Source or derived
        s = "kinds"; self.title(5, "Source or derived")
        h1, h2 = T("<b>Source</b>: what the user gave", 32, VIOLET), T("<b>Derived</b>: made from a source", 32, GOLD)
        h1.move_to([-3.4, 1.6, 0]); h2.move_to([3.4, 1.6, 0])
        f1, c1 = node("facts table", VIOLET, w=2.6).move_to([-3.4, 0.3, 0]), node("raw chat", VIOLET, w=2.6).move_to([-3.4, -1.1, 0])
        k2, s2 = node("answer cache", GOLD, w=2.8).move_to([3.4, 0.3, 0]), node("summary", GOLD, w=2.8).move_to([3.4, -1.1, 0])
        self.go(self.line(s, 0))
        self.go(self.line(s, 1) + 0.2, FadeIn(h1), FadeIn(f1), FadeIn(c1), rt=0.7)
        self.go(self.line(s, 2) + 0.2, FadeIn(h2), rt=0.5)
        self.go(self.at(s, 2, "The summary"), FadeIn(s2), GrowArrow(link(c1, s2, color=DIM)), rt=0.6)
        self.go(self.at(s, 2, "and the cached"), FadeIn(k2), GrowArrow(link(f1, k2, color=DIM)), rt=0.6)
        r = T("The kind tells you how to forget each copy.", 32).to_edge(DOWN, buff=0.7)
        self.go(self.line(s, 3), FadeIn(r, shift=UP * 0.2))
        self.close(s)

        # 6 · Forget every copy
        s = "forget"; self.title(6, "Forget every copy")
        hd = T("<tt>forget()</tt>: five things in one call", 34, GOLD).to_edge(UP, buff=1.1)
        steps = [("1", "delete the fact row"), ("2", "write a tombstone: a hash of the value"), ("3", "raw chat: a marker in place of her name"),
                 ("4", "drop every cached answer from the fact"), ("5", "build the summary again, from the clean chat")]
        rows = VGroup(*[VGroup(T(a, 30, GOLD), T(b, 30)).arrange(RIGHT, buff=0.4) for a, b in steps]).arrange(DOWN, aligned_edge=LEFT, buff=0.3).shift(DOWN * 0.3)
        br = Brace(rows[:4], LEFT, color=VIOLET); bt = T("one transaction", 26, VIOLET).next_to(br, LEFT, buff=0.2)
        self.go(self.line(s, 0), FadeIn(hd))
        self.go(self.line(s, 1) + 0.2, FadeIn(rows[0]))
        self.go(self.at(s, 1, "and writes"), FadeIn(rows[1]))
        self.go(self.at(s, 1, "It puts"), FadeIn(rows[2]))
        self.go(self.line(s, 2) + 0.2, FadeIn(rows[3]))
        self.go(self.at(s, 2, "These first"), GrowFromCenter(br), FadeIn(bt))
        self.go(self.line(s, 3) + 0.2, FadeIn(rows[4]))
        self.close(s)

        # 7 · Rebuild, never patch
        s = "patch"; self.title(7, "Rebuild, never patch")
        ch, mo, su = node("raw chat", INK, w=2.2), node("model", BLUE, w=1.8), node("summary", INK, w=2.2)
        VGroup(ch, mo, su).arrange(RIGHT, buff=1.2).shift(UP * 1.2)
        self.go(self.line(s, 0), FadeIn(ch), GrowArrow(link(ch, mo)), FadeIn(mo), GrowArrow(link(mo, su)), FadeIn(su), rt=0.8)
        v1, v2 = T("``Ms Ortiz''", 32, RED), T("``the landlord Maria''", 32, RED)
        VGroup(v1, v2).arrange(RIGHT, buff=1.2).next_to(su, DOWN, buff=0.6).set_x(0)
        self.go(self.at(s, 1, "Maria Ortiz can"), recolor(su, RED), FadeIn(v1))
        self.go(self.at(s, 1, "or the landlord"), FadeIn(v2), rt=0.5)
        m = T("An exact search misses both.", 30, RED).next_to(VGroup(v1, v2), DOWN, buff=0.4)
        self.go(self.line(s, 2) + 0.3, FadeIn(m))
        r = T("Rebuild derived data from a clean source. Never patch it.", 32, GREEN).to_edge(DOWN, buff=0.7)
        self.go(self.line(s, 3), FadeOut(v1), FadeOut(v2), FadeOut(m), recolor(ch, GREEN), FadeIn(r, shift=UP * 0.2), rt=0.6)
        self.go(self.line(s, 3) + 1.2, recolor(su, GREEN))
        self.close(s)

        # 8 · The tombstone
        s = "tomb"; self.title(8, "The tombstone")
        ag, us = node("support agent", INK, w=2.8).move_to([-3.4, 1.6, 0]), node("user", INK, w=1.5).move_to([3.4, 1.6, 0])
        ck = node("remember()", BLUE, w=2.6).shift(UP * 0.1)
        tb, fa = node("tombstone: a hash", GOLD, w=3.2).move_to([-3.4, -1.6, 0]), node("facts table", DIM, w=2.4).move_to([3.4, -1.6, 0])
        q = self.quote("landlord: Maria Ortiz")
        self.go(self.line(s, 0), FadeIn(ag), FadeIn(ck), FadeIn(tb), FadeIn(fa), GrowArrow(link(ag, ck)), GrowArrow(link(ck, tb, both=True)), rt=0.8)
        self.go(self.line(s, 0) + 1.0, FadeIn(q))
        no = T("refused", 30, RED).next_to(ag, DOWN, buff=0.3)
        self.go(self.at(s, 1, "finds"), recolor(tb, RED))
        self.go(self.at(s, 1, "and refuses"), FadeIn(no), recolor(tb, GOLD))
        hs = T("no name in clear text", 26, GREEN).next_to(tb, DOWN, buff=0.3)
        self.go(self.line(s, 2) + 0.3, FadeIn(hs))
        q2 = self.quote("Remember my landlord: Maria Ortiz.")
        self.go(self.line(s, 3), FadeIn(us), GrowArrow(link(us, ck)), FadeTransform(q, q2), rt=0.7)
        kp = T("kept", 30, GREEN).next_to(fa, DOWN, buff=0.3)
        self.go(self.at(s, 3, "the tombstone goes"), tb.animate.set_opacity(0.25), hs.animate.set_opacity(0.25), GrowArrow(link(ck, fa)), recolor(fa, GREEN), FadeIn(kp), rt=0.8)
        self.close(s)

        # 9 · The moral
        s = "moral"; self.title(9, "The moral")
        q = T("Does her name come back?", 34).to_edge(UP, buff=1.1)
        self.go(self.line(s, 0), FadeIn(q))
        a1 = T("<b>obvious forget</b>: yes, from the cache and the summary", 30, RED)
        a2 = T("<b>real forget</b>: no trace", 30, GREEN)
        VGroup(a1, a2).arrange(DOWN, buff=0.45).shift(UP * 0.5)
        self.go(self.line(s, 1) + 0.2, FadeIn(a1))
        self.go(self.line(s, 2) + 0.2, FadeIn(a2))
        r = T("scrub the sources, rebuild the derived data, leave a tombstone", 28, GREEN).next_to(a2, DOWN, buff=0.4)
        self.go(self.at(s, 2, "Scrub"), FadeIn(r))
        mo = T("Read every copy and the next prompt. The reply alone proves nothing.", 30, GOLD).to_edge(DOWN, buff=0.7)
        self.go(self.line(s, 3) + 0.2, FadeIn(mo, shift=UP * 0.2))
        self.close(s)
