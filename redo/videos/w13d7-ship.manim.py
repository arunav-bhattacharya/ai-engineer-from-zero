"""3Blue1Brown-style twin of "The ship check, a tagged release, and telling people" (w13d7-ship), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
render: TIMELINE=.../w13d7-ship.timeline.json manim -r 2560,1440 --fps 30 w13d7-ship.manim.py ShipIt"""
import json, os
from manim import *

TL = json.load(open(os.environ["TIMELINE"]))
SC = {s["id"]: s for s in TL["scenes"]}
BG, INK, DIM = "#0f1013", "#ece6da", "#6b6f7a"
BLUE, GREEN, RED, GOLD, VIOLET = "#58c4dd", "#83c167", "#fc6255", "#f0c674", "#b294f0"
config.background_color = BG

# Scripts write plain text with a little markup; tex() turns it into LaTeX, so "#9" stays text.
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



class ShipIt(Scene):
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

    def travel(self, arrows, color=GOLD, rt=0.9):  # dots along arrows, all at once
        dots = [Dot(color=color, radius=0.1).move_to(a.get_start()) for a in arrows]
        self.add(*dots)
        self.play(*[MoveAlongPath(d, Line(a.get_start(), a.get_end())) for d, a in zip(dots, arrows)], run_time=rt)
        self.remove(*dots)

    def construct(self):
        ch = lambda a, b, c=DIM: Arrow(a.get_right(), b.get_left(), buff=0.12, stroke_width=4, color=c, max_tip_length_to_length_ratio=0.25)
        down = lambda a, b, c=DIM: Arrow(a.get_bottom(), b.get_top(), buff=0.12, stroke_width=4, color=c, max_tip_length_to_length_ratio=0.25)
        # 1 · The question
        s = "ask"; self.title(1, "The question")
        done = VGroup(*[T(t, 32, GREEN) for t in ["the helper works", "the evals pass", "the demo is recorded"]]).arrange(DOWN, buff=0.3).shift(UP * 1.2)
        self.go(s, 0, FadeIn(done[0]), rt=0.4)
        self.wait(0.8); self.play(FadeIn(done[1]), run_time=0.4)
        self.wait(0.8); self.play(FadeIn(done[2]), run_time=0.4)
        alm = T("almost done ... forever?", 32, GOLD).next_to(done, DOWN, buff=0.6)
        self.go(s, 1, FadeIn(alm), rt=0.5)
        q = T("What does shipped mean for a capstone?", 36, GOLD).to_edge(DOWN, buff=0.8)
        self.go(s, 2, Write(q), rt=0.9)
        self.close(s)

        # 2 · A pilot
        s = "pilot"; self.title(2, "A pilot")
        hd = T("A pilot runs the same checklist, in order, every flight", 32, GOLD).to_edge(UP, buff=1.0)
        items = VGroup(*[T(t, 26, INK) for t in ["fuel", "flaps", "doors", "radio", "lights"]]).arrange(DOWN, aligned_edge=LEFT, buff=0.12)
        ticks = VGroup(*[T("ok", 24, GREEN).match_y(it) for it in items])
        for tk in ticks:
            tk.set_x(items.get_right()[0] + 0.55)
        box = SurroundingRectangle(VGroup(items, ticks), color=DIM, buff=0.25, corner_radius=0.12)
        chk = VGroup(box, items, ticks).move_to(LEFT * 3.6 + UP * 0.85)
        cl = T("the checklist", 24, DIM).next_to(box, LEFT, buff=0.25)
        self.go(s, 0, Write(hd), rt=0.7)
        self.wait(0.3); self.play(Create(box), FadeIn(items), FadeIn(cl), run_time=0.6)
        for tk in ticks:
            self.play(FadeIn(tk), run_time=0.25); self.wait(0.35)
        log = node("the logbook entry", GOLD, w=3.6, size=28).move_to(LEFT * 3.6 + DOWN * 1.05)
        sc = node("ship_check.py", GREEN, w=3.9, size=28).move_to(RIGHT * 3.3 + UP * 0.85)
        rel = node("the release + scorecard", GREEN, w=3.9, size=28).move_to(RIGHT * 3.3 + DOWN * 1.05)
        m1 = Arrow(box.get_right(), sc.get_left(), buff=0.2, stroke_width=3, color=VIOLET, max_tip_length_to_length_ratio=0.08)
        m2 = Arrow(log.get_right(), rel.get_left(), buff=0.2, stroke_width=3, color=VIOLET, max_tip_length_to_length_ratio=0.08)
        self.go(s, 1, rt=0)
        self.wait(1.0); self.play(GrowArrow(m1), FadeIn(sc), run_time=0.6)
        self.wait(3.0); self.play(FadeIn(log), GrowArrow(m2), FadeIn(rel), run_time=0.7)
        brk = VGroup(T("Passengers trust the airline without reading the logbook.", 28, RED),
                     T("A stranger trusts your repo only by what they can see.", 28, GOLD)).arrange(DOWN, buff=0.22).to_edge(DOWN, buff=1.0)
        self.go(s, 2, rt=0)
        self.wait(1.4); self.play(FadeIn(brk[0]), run_time=0.5)
        self.wait(3.0); self.play(FadeIn(brk[1]), run_time=0.5)
        ev = T("So the evidence ships with the release.", 30, GREEN).to_edge(DOWN, buff=0.4)
        self.go(s, 3, FadeIn(ev), Indicate(rel, color=GREEN), rt=0.7)
        self.close(s)

        # 3 · The ship check
        s = "checks"; self.title(3, "The ship check")
        rows = [("1", "money rules pass", "code", GREEN), ("2", "evals: no must-pass failure", "code", GREEN), ("3", "README fresh, links work", "code", GREEN),
                ("4", "no .env, data or key in git", "code", GREEN), ("5", "no secrets in ARG or ENV", "code", GREEN),
                ("6", "the live smoke test", "code, with HELPER_URL", GOLD), ("7", "README links the GIF and video", "by hand", VIOLET), ("8", "tagged, released, pinned", "by hand", VIOLET)]
        nums = VGroup(*[T(a, 28, DIM) for a, b, c, col in rows]).arrange(DOWN, buff=0.2)
        what = VGroup(*[T(b, 28, INK) for a, b, c, col in rows])
        who = VGroup(*[T(c, 26, col) for a, b, c, col in rows])
        for w, n_, h in zip(what, nums, who):
            w.next_to(n_, RIGHT, buff=0.4).match_y(n_); h.match_y(n_)
        x0 = max(w.get_left()[0] for w in what)
        for w in what:
            w.shift(RIGHT * (x0 - w.get_left()[0]))
        x1 = max(w.get_right()[0] for w in what) + 0.8
        for h in who:
            h.shift(RIGHT * (x1 - h.get_left()[0]))
        tab = VGroup(nums, what, who).move_to(UP * 0.2)
        self.go(s, 0, rt=0)
        for i in range(5):
            self.play(FadeIn(VGroup(nums[i], what[i], who[i])), run_time=0.3); self.wait(0.9)
        self.go(s, 1, FadeIn(VGroup(nums[5], what[5], who[5])), rt=0.4)
        self.wait(3.2); self.play(FadeIn(VGroup(nums[6:], what[6:], who[6:])), run_time=0.5)
        cmd = T("release check: a live, clean, full run; then the release commands", 28, GREEN).to_edge(DOWN, buff=0.5)
        self.go(s, 2, FadeIn(cmd), rt=0.5)
        self.close(s)

        # 4 · Make a guess
        s = "predict"; self.title(4, "Make a guess")
        sc1 = Tex(r"pass$^3$ 91\% on 23 tasks", font_size=40, color=GOLD).shift(UP * 1.8)
        f2 = VGroup(T("still failing: <tt>max-payment</tt>, <tt>cutoff-9pm</tt>", 30, RED), T("must-pass failures: 0", 30, GREEN)).arrange(DOWN, buff=0.25).next_to(sc1, DOWN, buff=0.5)
        self.go(s, 0, FadeIn(sc1), rt=0.4)
        self.wait(1.6); self.play(FadeIn(f2[0]), run_time=0.4)
        q = T("Ship, or hold the release? Make a guess.", 32, INK).to_edge(DOWN, buff=0.8)
        self.wait(1.4); self.play(Write(q), run_time=0.8)
        ship = T("Ship.", 44, GREEN).next_to(f2, DOWN, buff=0.6)
        self.go(s, 1, FadeOut(q), FadeIn(f2[1]), rt=0.4)
        self.wait(0.4); self.play(FadeIn(ship, scale=1.2), run_time=0.5)
        lim = T("The two open failures go in the README, as known limitations.", 30, VIOLET).to_edge(DOWN, buff=0.7)
        self.go(s, 2, FadeIn(lim), rt=0.5)
        self.close(s)

        # 5 · A key in git
        s = "break"; self.title(5, "A key in git")
        hd = T("Delete the file and commit?", 34, GOLD).to_edge(UP, buff=1.0)
        cs = VGroup(*[Circle(radius=0.22, color=BLUE, stroke_width=3, fill_color=BLUE, fill_opacity=0.2) for _ in range(3)]).arrange(RIGHT, buff=2.2).shift(UP * 0.6)
        ln = VGroup(*[Line(cs[i].get_right(), cs[i + 1].get_left(), color=DIM, stroke_width=3) for i in range(2)])
        labs = VGroup(T("adds <tt>.env.leak</tt>", 26, RED), T("deletes <tt>.env.leak</tt>", 26, INK)).set_z_index(1)
        labs[0].next_to(cs[1], DOWN, buff=0.3); labs[1].next_to(cs[2], DOWN, buff=0.3)
        base = T("earlier", 24, DIM).next_to(cs[0], DOWN, buff=0.3)
        self.go(s, 0, Write(hd), FadeIn(cs[:2]), Create(ln[0]), FadeIn(base), FadeIn(labs[0]), rt=0.7)
        self.wait(1.6); self.play(Create(ln[1]), FadeIn(cs[2]), FadeIn(labs[1]), run_time=0.6)
        keep = T("git history keeps every version: the key still sits in the repo", 28, RED).next_to(labs, DOWN, buff=0.6)
        self.go(s, 1, cs[1].animate.set_stroke(RED).set_fill(RED, 0.4), rt=0.5)
        self.wait(1.2); self.play(FadeIn(keep), run_time=0.5)
        order = VGroup(T("1. rotate the key: a new one, the old one cancelled", 28, GOLD), T("2. remove the file", 28, INK), T("3. run the check again", 28, GREEN)).arrange(DOWN, aligned_edge=LEFT, buff=0.18).to_edge(DOWN, buff=0.5)
        self.go(s, 2, FadeIn(order[0]), rt=0.4)
        self.wait(2.6); self.play(FadeIn(order[1]), run_time=0.4)
        self.wait(0.8); self.play(FadeIn(order[2]), run_time=0.4)
        self.close(s)

        # 6 · A tag with evidence
        s = "tag"; self.title(6, "A tag with evidence")
        cs = VGroup(*[Circle(radius=0.2, color=BLUE, stroke_width=3, fill_color=BLUE, fill_opacity=0.2) for _ in range(4)]).arrange(RIGHT, buff=1.3).shift(UP * 1.4 + LEFT * 1.0)
        ln = VGroup(*[Line(cs[i].get_right(), cs[i + 1].get_left(), color=DIM, stroke_width=3) for i in range(3)])
        tag = node("v1.0.0", GOLD, w=1.6, h=0.6, size=26).next_to(cs[1], UP, buff=0.35)
        br = node("main", VIOLET, w=1.4, h=0.6, size=26).next_to(cs[1], DOWN, buff=0.35)
        self.go(s, 0, FadeIn(cs[:2]), Create(ln[0]), FadeIn(tag), FadeIn(br), rt=0.6)
        self.wait(1.6); self.play(FadeIn(cs[2:]), Create(ln[1:]), br.animate.next_to(cs[3], DOWN, buff=0.35), run_time=1.0)
        tl = T("the tag never moves: v1.0.0 = the code you tested", 28, GOLD).next_to(cs, RIGHT, buff=0.3).shift(DOWN * 0.0)
        tl.next_to(VGroup(cs, br), DOWN, buff=0.4)
        self.wait(1.0); self.play(FadeIn(tl), Indicate(tag, color=GOLD), run_time=0.6)
        steps = VGroup(*[node(t, c, w=2.2, h=0.7, size=26) for t, c in [("commit", INK), ("tag", GOLD), ("push", BLUE), ("release", GREEN)]]).arrange(RIGHT, buff=0.55).shift(DOWN * 1.4)
        ar = VGroup(*[ch(steps[i], steps[i + 1]) for i in range(3)])
        mf = T("one commit: README, scorecard and its manifest", 26, INK).next_to(steps, DOWN, buff=0.35)
        self.go(s, 1, FadeIn(steps[0]), FadeIn(mf), rt=0.3)
        for i in range(3):
            self.wait(0.6); self.play(GrowArrow(ar[i]), FadeIn(steps[i + 1]), run_time=0.4)
        att = T("+ the scorecard attached: every README number has its evidence", 28, GREEN).to_edge(DOWN, buff=0.4)
        self.go(s, 2, FadeIn(att), Indicate(steps[3], color=GREEN), rt=0.6)
        self.close(s)

        # 7 · The limits
        s = "guard"; self.title(7, "The limits")
        hd = T("Two limits", 34, GOLD).to_edge(UP, buff=1.0)
        l1 = VGroup(T("the script checks only what code can check", 30, INK), T("the links, the pin and the post stay with you", 30, VIOLET)).arrange(DOWN, buff=0.25).next_to(hd, DOWN, buff=0.6)
        self.go(s, 0, Write(hd), rt=0.6)
        self.wait(0.6); self.play(FadeIn(l1[0]), run_time=0.4)
        self.wait(2.6); self.play(FadeIn(l1[1]), run_time=0.4)
        l2 = VGroup(T("the resume line: only numbers from your own runs", 30, GREEN), T("both task counts, when they differ", 30, GOLD)).arrange(DOWN, buff=0.25).next_to(l1, DOWN, buff=0.7)
        self.go(s, 1, FadeIn(l2[0]), rt=0.4)
        self.wait(3.2); self.play(FadeIn(l2[1]), run_time=0.4)
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        q1 = T("What does shipped mean?", 34).to_edge(UP, buff=1.2)
        a1 = VGroup(T("the check passes", 30, GREEN), T("the tag carries its evidence", 30, GREEN)).arrange(DOWN, buff=0.22).next_to(q1, DOWN, buff=0.5)
        self.go(s, 0, Write(q1), rt=0.7)
        self.wait(1.4); self.play(FadeIn(a1[0]), run_time=0.4)
        self.wait(1.2); self.play(FadeIn(a1[1]), run_time=0.4)
        a2 = T("A known failure in the README beats a release that never happens.", 30, VIOLET).next_to(a1, DOWN, buff=0.7)
        self.go(s, 1, FadeIn(a2), rt=0.5)
        nx = T("Next: pin it, and post one number and one failure", 28, DIM).to_edge(DOWN, buff=0.45)
        self.go(s, 2, FadeIn(nx), rt=0.5)
        self.close(s)
        self.until(TL["duration"])
