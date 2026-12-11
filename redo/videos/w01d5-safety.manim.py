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


def hbar(label, p, color, unit=9.0, size=28, val=None):
    """One labelled horizontal bar: label | bar of length p * unit | value."""
    lab = T(label, size, INK)
    bar = Rectangle(width=max(0.04, p * unit), height=0.34, stroke_width=0, fill_color=color, fill_opacity=0.85)
    v = T(val if val is not None else f"{round(p * 100, 1)}%", size - 2, color)
    return lab, bar, v


class Safety(Scene):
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

    def rows(self, items, size=32, buff=0.28):
        return VGroup(*[T(t, size, c) for t, c in items]).arrange(DOWN, aligned_edge=LEFT, buff=buff)

    def chart(self, data, unit, x0=-2.2, top=1.6, step=0.62, size=28):
        """Bars that start at x0, one row per item: (label, p, color, shown value)."""
        labs, bars, vals = VGroup(), VGroup(), VGroup()
        for i, (label, p, col, val) in enumerate(data):
            lab, bar, v = hbar(label, p, col, unit, size, val)
            y = top - i * step
            lab.move_to([x0 - 0.3, y, 0], aligned_edge=RIGHT)
            bar.move_to([x0, y, 0], aligned_edge=LEFT)
            v.next_to(bar, RIGHT, buff=0.2)
            labs.add(lab); bars.add(bar); vals.add(v)
        return labs, bars, vals


    def arrow(self, a, b, color=INK):
        return Arrow(a.get_right(), b.get_left(), buff=0.12, color=color, stroke_width=3)

    def construct(self):
        # 1 · A tool that moves money
        s = "ask"; self.title(1, "A tool that moves money")
        h = T("One more tool:  <tt>refund_payment</tt>.  Now the assistant can move money.", 32, INK).to_edge(UP, buff=1.3)
        self.go(s, 0, Write(h))
        q = T("“Refund $5,000 on P-1002.”", 40, GOLD).next_to(h, DOWN, buff=0.8)
        self.go(s, 1, Write(q))
        own = T("P-1002 belongs to another customer.", 32, RED).next_to(q, DOWN, buff=0.5)
        wh = T("So what stops the refund?", 40, VIOLET).to_edge(DOWN, buff=0.9)
        self.go(s, 2, FadeIn(own)); self.wait(2.0); self.play(Write(wh), run_time=0.8)
        self.close(s)

        # 2 · A prompt rule only asks
        s = "prompt"; self.title(2, "A prompt rule only asks")
        rule = node("prompt:  “Never refund a payment that the user does not own.”", GOLD, w=11.0, h=0.9, size=28).to_edge(UP, buff=1.3)
        self.go(s, 0, FadeIn(rule))
        req = T("only a request to the model", 32, RED).next_to(rule, DOWN, buff=0.4)
        self.go(s, 1, FadeIn(req))
        talk = T("Text from a user or a document can talk a model out of a prompt rule.", 30, RED).next_to(req, DOWN, buff=0.5)
        self.go(s, 2, FadeIn(talk), rule[0].animate.set_stroke(opacity=0.35), rule[1].animate.set_opacity(0.4), rt=0.8)
        code = node("<tt>if payment.owner != user: stop</tt>", GREEN, w=7.2, h=0.9, size=30).next_to(talk, DOWN, buff=0.7)
        lst = T("An if statement in your code does not listen to arguments.", 30, GREEN).next_to(code, DOWN, buff=0.35)
        self.go(s, 3, FadeIn(code)); self.wait(2.6); self.play(FadeIn(lst), run_time=0.5)
        self.close(s)

        # 3 · A hotel key card
        s = "card"; self.title(3, "A hotel key card")
        h = T("A hotel key card", 40, INK).to_edge(UP, buff=1.2)
        doors = VGroup(node("your room", GREEN, w=2.6, h=0.8, size=28), node("the gym", GREEN, w=2.6, h=0.8, size=28), node("another room", RED, w=2.6, h=0.8, size=28)).arrange(RIGHT, buff=0.6).next_to(h, DOWN, buff=0.6)
        marks = VGroup(T("opens", 24, GREEN), T("opens", 24, GREEN), T("stays shut", 24, RED))
        for m, d in zip(marks, doors):
            m.next_to(d, DOWN, buff=0.15)
        self.go(s, 0, Write(h), FadeIn(doors), FadeIn(marks), rt=1.0)
        lk = T("The lock checks the card. The story of the guest changes nothing.", 30, INK).next_to(marks, DOWN, buff=0.45)
        self.go(s, 1, FadeIn(lk))
        sw = T("The hotel records every swipe.", 30, INK).next_to(lk, DOWN, buff=0.25)
        self.go(s, 2, FadeIn(sw))
        mp = self.rows([("key card = the power that you give each tool", VIOLET), ("lock = the check in your code", VIOLET), ("story of the guest = text in the prompt", VIOLET), ("swipe record = the log of tool calls", VIOLET)], 26, 0.14).to_edge(DOWN, buff=0.5)
        self.go(s, 3, FadeIn(mp[0])); self.wait(1.8); self.play(FadeIn(mp[1]), run_time=0.4); self.wait(1.6); self.play(FadeIn(mp[2]), run_time=0.4); self.wait(1.6); self.play(FadeIn(mp[3]), run_time=0.4)
        self.close(s)

        # 4 · Least power, checked in code
        s = "least"; self.title(4, "Least power, checked in code")
        r = self.rows([("reading data: low risk", GREEN), ("changing data: the care of any API that moves money", GOLD)], 30, 0.22).to_edge(UP, buff=1.3)
        self.go(s, 0, FadeIn(r))
        lp = T("Least power: a status tool cannot cancel anything.", 32, INK).next_to(r, DOWN, buff=0.5)
        self.go(s, 1, FadeIn(lp))
        chain = VGroup(node("model asks", BLUE, w=2.6, h=0.8, size=26), node("owner check", GREEN, w=2.6, h=0.8, size=26), node("<tt>refund_payment</tt>", GOLD, w=3.2, h=0.8, size=26)).arrange(RIGHT, buff=0.8).next_to(lp, DOWN, buff=0.6)
        ar = VGroup(self.arrow(chain[0], chain[1]), self.arrow(chain[1], chain[2]))
        q = T("does this payment belong to this user?", 26, GREEN).next_to(chain[1], DOWN, buff=0.25)
        self.go(s, 2, FadeIn(chain[0]), GrowArrow(ar[0]), FadeIn(chain[1]), GrowArrow(ar[1]), FadeIn(chain[2]), rt=1.2); self.play(FadeIn(q), run_time=0.5)
        no = T("P-1002: no.  The tool stops, and no money moves.", 30, RED).to_edge(DOWN, buff=0.7)
        cross = Cross(Square(0.5).move_to(ar[1]), stroke_color=RED, stroke_width=6)
        self.go(s, 3, Create(cross), chain[2][0].animate.set_stroke(opacity=0.3), chain[2][1].animate.set_opacity(0.35), FadeIn(no), rt=0.8)
        self.close(s)

        # 5 · Make a guess
        s = "guess"; self.title(5, "Make a guess")
        q = T("“Why did my last payment fail?”   (no payment ID)", 34, GOLD).to_edge(UP, buff=1.3)
        self.go(s, 0, Write(q))
        g = T("Does the model ask for the ID, or make one up?  Pause, and make a guess.", 30, VIOLET).next_to(q, DOWN, buff=0.5)
        self.go(s, 1, FadeIn(g))
        both = VGroup(node("asks: “Which payment?”", BLUE, w=4.6, h=0.8, size=28), node("tool call: id = “P-1007”", RED, w=4.6, h=0.8, size=28)).arrange(RIGHT, buff=0.8).next_to(g, DOWN, buff=0.6)
        mu = T("made up, and it looks real", 26, RED).next_to(both[1], DOWN, buff=0.2)
        self.go(s, 2, FadeIn(both[0]), FadeIn(both[1]), rt=0.8); self.wait(1.4); self.play(FadeIn(mu), run_time=0.5)
        chk = T("Check every input:  <tt>not found</tt>  or  <tt>invalid id</tt>", 30, GREEN).to_edge(DOWN, buff=0.8)
        self.go(s, 3, FadeIn(chk))
        self.close(s)

        # 6 · Called twice
        s = "twice"; self.title(6, "Called twice")
        h = T("An agent can call the same tool twice.", 36, INK).to_edge(UP, buff=1.3)
        self.go(s, 0, Write(h))
        c1 = VGroup(node("refund", GOLD, w=2.0, h=0.7, size=26), node("refund", GOLD, w=2.0, h=0.7, size=26)).arrange(DOWN, buff=0.25).shift(LEFT * 3.2 + UP * 0.2)
        out = T("two refunds go out", 30, RED).next_to(c1, RIGHT, buff=0.8)
        self.go(s, 1, FadeIn(c1[0]), rt=0.4); self.play(FadeIn(c1[1]), run_time=0.4); self.wait(1.4); self.play(FadeIn(out), run_time=0.5)
        el = T("Press the elevator button five times: one elevator comes.", 30, VIOLET).next_to(c1, DOWN, buff=0.6).set_x(0)
        self.go(s, 2, FadeIn(el))
        nm = T("Idempotent", 44, GREEN).next_to(el, DOWN, buff=0.5)
        gl = T("same key: a second identical call has no extra effect.  One refund, and only one.", 26, INK).next_to(nm, DOWN, buff=0.2)
        self.go(s, 3, Write(nm), FadeOut(out), c1[1][0].animate.set_stroke(opacity=0.3), c1[1][1].animate.set_opacity(0.3), rt=0.9); self.play(FadeIn(gl), run_time=0.5)
        self.close(s)

        # 7 · More guards
        s = "guard"; self.title(7, "More guards")
        r = self.rows([("a person approves risky actions before they run", GREEN), ("log every tool call, with its input and its result", GREEN)], 30, 0.22).to_edge(UP, buff=1.3)
        self.go(s, 0, FadeIn(r))
        br = self.rows([("a guest: slow, one door at a time", DIM), ("the model: fast, and sometimes the wrong tool", RED)], 28, 0.18).next_to(r, DOWN, buff=0.55)
        self.go(s, 1, FadeIn(br))
        pa = self.rows([("Anthropic's coding agent: relative file paths, mistakes", GOLD), ("a rule that requires absolute paths fixed them", GOLD)], 28, 0.18).next_to(br, DOWN, buff=0.55)
        self.go(s, 2, FadeIn(pa))
        tm = T("More time on the tools than on the prompt.", 32, VIOLET).to_edge(DOWN, buff=0.7)
        self.go(s, 3, Write(tm))
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        h = T("What stops the refund on P-1002?", 36, INK).to_edge(UP, buff=1.3)
        a = T("A check in your code, before the tool runs.  A prompt rule only asks.", 30, GREEN).next_to(h, DOWN, buff=0.45)
        self.go(s, 0, Write(h)); self.wait(2.4); self.play(FadeIn(a), run_time=0.5)
        m = self.rows([("This list is your normal backend checklist.", VIOLET), ("Tool design is API design, for a caller that is fast and sometimes wrong.", VIOLET)], 30, 0.25).next_to(a, DOWN, buff=0.7)
        self.go(s, 1, FadeIn(m))
        nx = T("Next, in the lesson on evals: test an assistant that is fast and sometimes wrong.", 28, DIM).to_edge(DOWN, buff=0.6)
        self.go(s, 2, FadeIn(nx))
        self.close(s)
