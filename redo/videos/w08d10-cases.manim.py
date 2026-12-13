"""Manim version of "Which value is current, and whose" (w08d10-cases).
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


class CasesCurrent(Scene):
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

    def hub(self, centre, ul, ur, ll, lr):
        """A hub on the centre line with four spokes: an upper mirror pair and a lower mirror pair."""
        centre.shift(UP * 0.1); ul.move_to([-3.6, 1.7, 0]); ur.move_to([3.6, 1.7, 0]); ll.move_to([-3.6, -1.7, 0]); lr.move_to([3.6, -1.7, 0])
        return centre, ul, ur, ll, lr

    def construct(self):
        # 1 · The question
        s = "ask"; self.title(1, "The question")
        fa, us, su, do, pr = self.hub(node("pay day", INK, w=2.0), node("user", INK, w=1.6), node("support: the 1st", GOLD, w=3.2),
                                      node("document: the 10th", RED, w=3.6), node("next prompt: ?", GOLD, w=3.0))
        q = self.quote("Pay day: the 1st.")
        self.go(self.line(s, 0), FadeIn(fa), FadeIn(us), GrowArrow(link(us, fa)), FadeIn(q), rt=0.8)
        v = T("the 15th", 30, GREEN).next_to(fa, DOWN, buff=0.3)
        q2 = self.quote("Move it to the 15th.")
        self.go(self.at(s, 0, "A week later"), FadeTransform(q, q2))
        self.play(FadeIn(v), run_time=0.4)
        self.go(self.line(s, 1) + 0.3, FadeIn(do), GrowArrow(link(do, fa, color=RED)), rt=0.6)
        self.go(self.at(s, 1, "And a support") + 0.3, FadeIn(su), GrowArrow(link(su, fa)), rt=0.6)
        g = T("Which pay day goes into the prompt? Make a guess.", 30).to_edge(DOWN, buff=0.45)
        self.go(self.line(s, 2), FadeIn(pr), GrowArrow(link(fa, pr)), rt=0.6)
        self.go(self.at(s, 2, "Make"), FadeIn(g, shift=UP * 0.2))
        self.close(s)

        # 2 · The contacts on your phone
        s = "phone"; self.title(2, "The contacts on your phone")
        yo, fr, ma, du, ca = self.hub(node("you, with your phone", INK, w=3.6), node("a friend", INK, w=2.0), node("many sources", GOLD, w=2.8),
                                      node("second card: old no.", RED, w=3.4), node("one card", INK, w=2.2))
        du.move_to([-3.9, -1.7, 0]); ca.move_to([3.9, -1.7, 0])
        self.go(self.line(s, 0), FadeIn(yo))
        q = self.quote("I have a new number.")
        self.go(self.line(s, 1), FadeIn(fr), GrowArrow(link(fr, yo)), FadeIn(q), rt=0.7)
        ed = node("one card: edited", GREEN, w=3.0).move_to(ca)
        self.go(self.at(s, 1, "You edit"), GrowArrow(link(yo, ca)), FadeIn(ca), rt=0.5)
        self.play(FadeTransform(ca, ed), run_time=0.5)
        self.go(self.line(s, 2) + 0.3, GrowArrow(link(yo, du, color=RED)), FadeIn(du), rt=0.6)
        n1 = T("your phone: one source", 28, GREEN).to_edge(DOWN, buff=0.45).shift(LEFT * 3.4)
        n2 = T("a memory store: many sources", 28, GOLD).to_edge(DOWN, buff=0.45).shift(RIGHT * 3.4)
        self.go(self.at(s, 3, "Your phone"), FadeIn(n1))
        self.go(self.at(s, 3, "A memory"), FadeIn(ma), GrowArrow(link(ma, yo)), FadeIn(n2), rt=0.6)
        self.close(s)

        # 3 · One current value
        s = "update"; self.title(3, "One current value")
        hd = T("Each key has one current value.", 34, GOLD).to_edge(UP, buff=1.1)
        r1 = VGroup(T("pay day", 32, GOLD), T("→", 32, DIM), T("the 1st", 32)).arrange(RIGHT, buff=0.35).shift(UP * 0.8)
        self.go(self.line(s, 0), FadeIn(hd), FadeIn(r1))
        new = T("the 15th", 32, GREEN).move_to(r1[2], aligned_edge=LEFT)
        self.go(self.at(s, 1, "replaces"), FadeTransform(r1[2], new))
        r2 = VGroup(T("pay day", 32, RED), T("→", 32, DIM), T("the 1st", 32, RED)).arrange(RIGHT, buff=0.35).next_to(r1, DOWN, buff=0.35, aligned_edge=LEFT)
        w = T("two rows for one key: the model picks one at random", 28, RED).next_to(r2, DOWN, buff=0.4).set_x(0)
        self.go(self.line(s, 2), FadeIn(r2), rt=0.5)
        self.go(self.at(s, 2, "and it picks"), FadeIn(w))
        rf = T("the user says it again: the store refreshes it, so it lives longer", 28, GREEN).to_edge(DOWN, buff=0.7)
        self.go(self.line(s, 3), FadeOut(r2), FadeOut(w), rt=0.4)
        self.go(self.at(s, 3, "the store refreshes"), FadeIn(rf, shift=UP * 0.2))
        self.close(s)

        # 4 · Who may set a fact
        s = "rank"; self.title(4, "Who may set a fact")
        ck, us, su, do, fa = self.hub(node("the rank check", BLUE, w=3.0), node("user: rank 2", GREEN, w=2.6), node("support: rank 1", GOLD, w=3.0),
                                      node("document: no rank", RED, w=3.4), node("facts table", INK, w=2.4))
        hd = T("Not every source may set a fact.", 32).to_edge(UP, buff=1.1)
        self.go(self.line(s, 0), FadeIn(hd), FadeIn(ck), FadeIn(fa), GrowArrow(link(ck, fa)), rt=0.7)
        self.go(self.line(s, 1) + 0.2, FadeIn(us), GrowArrow(link(us, ck)), rt=0.6)
        self.go(self.line(s, 1) + 1.2, recolor(fa, GREEN))
        e1 = T("fills an empty key only", 26, GOLD).next_to(su, DOWN, buff=0.3)
        self.go(self.line(s, 2) + 0.2, FadeIn(su), GrowArrow(link(su, ck)), rt=0.6)
        self.go(self.at(s, 2, "It may fill"), FadeIn(e1))
        e2 = T("text from a tool is data", 26, RED).next_to(do, DOWN, buff=0.3)
        self.go(self.line(s, 3) + 0.2, FadeIn(do), GrowArrow(link(do, ck, color=RED)), rt=0.6)
        self.go(self.at(s, 3, "Text from"), FadeIn(e2))
        self.close(s)

        # 5 · Time and live state
        s = "expiry"; self.title(5, "Time and live state")
        rows = [("no refresh for 180 days", "the note expires", GOLD), ("recall()", "leaves it out at once", GREEN), ("purge()", "deletes the row", GREEN),
                ("a balance", "refused: wrong the next day", RED), ("a tool", "reads the balance every time", GREEN)]
        R = VGroup(*[VGroup(T(a, 30, c), T("→", 30, DIM), T(b, 30)) for a, b, c in rows])
        wd = max(r[0].width for r in R)
        for r in R:
            r[1].next_to(r[0], RIGHT, buff=0.35 + wd - r[0].width); r[2].next_to(r[1], RIGHT, buff=0.35)
        R.arrange(DOWN, aligned_edge=LEFT, buff=0.35).move_to(ORIGIN)
        self.go(self.line(s, 0) + 0.3, FadeIn(R[0]))
        self.go(self.line(s, 1) + 0.2, FadeIn(R[1]))
        self.go(self.at(s, 1, "and purge"), FadeIn(R[2]))
        self.go(self.at(s, 2, "A balance"), FadeIn(R[3]))
        self.go(self.at(s, 3, "reads the balance"), FadeIn(R[4]))
        self.close(s)

        # 6 · A second user
        s = "users"; self.title(6, "A second user")
        ca, ua, ub, ra, rb = self.hub(node("cache key: the question", RED, w=4.2), node("user A", INK, w=1.8), node("user B", INK, w=1.8),
                                      node("rows of user A", DIM, w=3.0), node("rows of user B", DIM, w=3.0))
        ra.move_to([-4.4, -1.7, 0]); rb.move_to([4.4, -1.7, 0])
        self.go(self.line(s, 0), FadeIn(ca), FadeIn(ua), GrowArrow(link(ua, ca, both=True)), rt=0.7)
        q = self.quote("Who is my landlord?")
        self.go(self.line(s, 1), FadeIn(ub), GrowArrow(link(ub, ca, both=True)), FadeIn(q), rt=0.6)
        q2 = self.quote("Maria Ortiz.", RED)
        self.go(self.at(s, 1, "The cache finds"), FadeTransform(q, q2))
        fx = node("cache key: user id + question", GREEN, w=5.0).move_to(ca)
        q3 = self.quote("I have no note about that.", GREEN)
        self.go(self.line(s, 2) + 0.3, FadeTransform(ca, fx), FadeTransform(q2, q3), rt=0.7)
        self.go(self.line(s, 3), FadeIn(ra), FadeIn(rb), GrowArrow(link(fx, ra)), GrowArrow(link(fx, rb)), rt=0.6)
        gone = T("every row gone, tombstones too", 26, GREEN).next_to(ra, DOWN, buff=0.3)
        self.go(self.at(s, 3, "every row"), ra.animate.set_opacity(0.3), ua.animate.set_opacity(0.3), FadeIn(gone), rt=0.6)
        self.close(s)

        # 7 · The token budget
        s = "budget"; self.title(7, "The token budget")
        hd = T("The memory part of the prompt has a budget.", 32).to_edge(UP, buff=1.1)
        cell = 0.55
        frame = Rectangle(width=16 * cell, height=0.9, stroke_color=INK, stroke_width=3).shift(UP * 0.4)
        x0 = frame.get_left()[0]
        def part(n0, n, label, color):
            r = Rectangle(width=n * cell - 0.06, height=0.74, stroke_color=color, stroke_width=3, fill_color=color, fill_opacity=0.25)
            r.move_to([x0 + (n0 + n / 2) * cell, frame.get_y(), 0])
            return VGroup(r, T(label, 24).move_to(r))
        P = [part(0, 3, "notes", GREEN), part(3, 4, "summary", GOLD), part(7, 3, "newest", VIOLET), part(10, 4, "older", VIOLET)]
        self.go(self.line(s, 0), FadeIn(hd), Create(frame), rt=0.7)
        self.go(self.line(s, 1) + 0.3, FadeIn(P[0]))
        self.go(self.at(s, 1, "Then the summary") + 0.3, FadeIn(P[1]))
        self.go(self.line(s, 2) + 0.3, FadeIn(P[2]))
        self.go(self.at(s, 2, "one whole") + 0.3, FadeIn(P[3]))
        out = part(14, 4, "next", RED).set_opacity(0.6)
        ot = T("does not fit: it stays out, whole", 28, RED).next_to(frame, DOWN, buff=0.45)
        self.go(self.at(s, 2, "When a message"), FadeIn(out), FadeIn(ot), rt=0.6)
        self.play(FadeOut(out), run_time=0.6)
        w1 = T("whole: ``do not pay the rent''", 30, GREEN).to_edge(DOWN, buff=1.0).shift(LEFT * 3.3)
        w2 = T("cut: ``pay the rent''", 30, RED).to_edge(DOWN, buff=1.0).shift(RIGHT * 3.3)
        self.go(self.line(s, 3) + 0.3, FadeIn(w1))
        self.go(self.at(s, 3, "and the model reads"), FadeIn(w2))
        self.close(s)

        # 8 · Twelve cases
        s = "cases"; self.title(8, "Twelve cases")
        hd = T("Each rule gets a case.", 34, GOLD).to_edge(UP, buff=1.1)
        names = ["update-replaces", "update-refresh", "conflict-document", "conflict-support-note", "expiry-old-fact", "expiry-live-state",
                 "delete-summary", "delete-cache", "isolation-users", "isolation-forget-all", "tokens-budget", "tokens-fact-cap"]
        G12 = VGroup(*[VGroup(Square(0.32, stroke_color=DIM, stroke_width=3, fill_color=DIM, fill_opacity=0.2), T(n, 24)).arrange(RIGHT, buff=0.25) for n in names])
        G12.arrange_in_grid(rows=6, cols=2, buff=(1.2, 0.22), flow_order="dr", col_alignments="ll").shift(DOWN * 0.2)
        self.go(self.line(s, 0), FadeIn(hd), FadeIn(G12), rt=0.8)
        rd = T("each case reads the store and the next prompt", 28, VIOLET).to_edge(DOWN, buff=0.45)
        self.go(self.line(s, 1) + 0.3, FadeIn(rd))
        bad = (6, 7, 9)
        self.go(self.line(s, 2) + 0.8, *[G12[i][0].animate.set_fill(GREEN if i not in bad else RED, opacity=0.6).set_stroke(GREEN if i not in bad else RED) for i in range(12)], rt=0.7)
        self.go(self.line(s, 3) + 1.0, *[G12[i][0].animate.set_fill(GREEN, opacity=0.6).set_stroke(GREEN) for i in bad], rt=0.7)
        ow = T("Then add one case of your own.", 28, GOLD).to_edge(DOWN, buff=0.45)
        self.go(self.at(s, 3, "Then add"), FadeTransform(rd, ow))
        self.close(s)

        # 9 · The moral
        s = "moral"; self.title(9, "The moral")
        q = T("Which pay day goes into the prompt?", 34).to_edge(UP, buff=1.1)
        self.go(self.line(s, 0), FadeIn(q))
        a = T("<b>The 15th.</b>", 40, GREEN).shift(UP * 1.4)
        why = VGroup(T("the user made the last change", 28, GREEN), T("the document has no rank", 28, RED), T("the support note cannot change a user fact", 28, GOLD)).arrange(DOWN, buff=0.25).next_to(a, DOWN, buff=0.35)
        self.go(self.line(s, 1), FadeIn(a))
        self.play(FadeIn(why[0]), run_time=0.4)
        self.go(self.at(s, 1, "the document"), FadeIn(why[1]), rt=0.4)
        self.go(self.at(s, 1, "and the support"), FadeIn(why[2]), rt=0.4)
        r = T("one value per key · the user above every source · the user id in every key", 26, INK).to_edge(DOWN, buff=1.2)
        self.go(self.line(s, 2) + 0.3, FadeIn(r))
        mo = T("Give every rule a case that reads the store.", 32, GOLD).to_edge(DOWN, buff=0.5)
        self.go(self.line(s, 3) + 0.2, FadeIn(mo, shift=UP * 0.2))
        self.close(s)
