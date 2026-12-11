"""3Blue1Brown-style twin of "Jailbreaks, prompt leaks and red teaming" (w10d3-leaks), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
Facts: a jailbreak attacks the safety training of the model (bad content); an injection attacks your app (a breach);
a system prompt is neither a secret nor a security control (OWASP); red teaming in four steps; findings become eval cases.
render: TIMELINE=.../w10d3-leaks.timeline.json manim -r 2560,1440 --fps 30 w10d3-leaks.manim.py LeaksRedTeam"""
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


def link(a, b, color=DIM, buff=0.1, dashed=False):
    """An arrow between the nearest sides of two mobjects."""
    dx, dy = b.get_x() - a.get_x(), b.get_y() - a.get_y()
    if abs(dx) > abs(dy) * 1.2:
        A, B = (a.get_right(), b.get_left()) if dx > 0 else (a.get_left(), b.get_right())
    else:
        A, B = (a.get_bottom(), b.get_top()) if dy < 0 else (a.get_top(), b.get_bottom())
    ar = Arrow(A, B, buff=buff, stroke_width=3, color=color, max_tip_length_to_length_ratio=0.25, max_stroke_width_to_length_ratio=8)
    return DashedVMobject(ar, num_dashes=12) if dashed else ar


def rows(items, size=30, buff=0.28):
    """A left-aligned list of (text, colour) rows."""
    return VGroup(*[T(t, size, c) for t, c in items]).arrange(DOWN, buff=buff, aligned_edge=LEFT)


def bars(vals, labels, colors, unit=1.0, w=0.9, buff=0.7, size=26, tops=None):
    """Bars on a common floor, a label under each and an optional value on top."""
    g = VGroup(*[Rectangle(width=w, height=max(0.02, v * unit), stroke_width=0, fill_color=c, fill_opacity=0.85) for v, c in zip(vals, colors)])
    g.arrange(RIGHT, buff=buff, aligned_edge=DOWN)
    ls = VGroup(*[T(l, size, DIM).next_to(b, DOWN, buff=0.18) for b, l in zip(g, labels)])
    ts = VGroup(*[T(t, size, c).next_to(b, UP, buff=0.12) for b, t, c in zip(g, tops, colors)]) if tops else VGroup()
    return g, ls, ts


class LeaksRedTeam(Scene):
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

    def fin(self, sid, k, *anims, rt=0.6):  # the last line: drawn by the scene end minus 1.6 s
        self.until(min(self.line(sid, k), SC[sid]["end"] - 1.75 - rt))
        self.play(*anims, run_time=rt)

    def close(self, sid):
        self.until(SC[sid]["end"] - 0.55)
        if self.mobjects:
            self.play(*[FadeOut(m) for m in self.mobjects], run_time=0.45)
        self.until(SC[sid]["end"])

    def title(self, n, text):
        self.add(T(f"<b>{n}</b>    {text}", 28, DIM).to_corner(UL, buff=0.45))

    def construct(self):
        # 1 · Two other attacks
        s = "ask"; self.title(1, "Two other attacks")
        inj = node("prompt injection", RED, w=3.4)
        jb = node("jailbreak", GOLD, w=2.8).shift(LEFT * 4.2)
        lk = node("prompt leak", VIOLET, w=3.0).shift(RIGHT * 4.2)
        self.go(s, 0, FadeIn(inj), rt=0.5)
        self.play(FadeIn(jb, shift=RIGHT * 0.3), FadeIn(lk, shift=LEFT * 0.3), run_time=0.6)
        nd = T("They need different defences.", 32, GOLD).shift(DOWN * 1.8)
        self.mid(s, 0, 0.55, FadeIn(nd), rt=0.5)
        self.close(s)

        # 2 · Jailbreak or injection?
        s = "split"; self.title(2, "Jailbreak or injection?")
        h = T("Simon Willison draws the line", 28, DIM).shift(UP * 2.6)
        def col(name, c, who, goal, harm):
            return VGroup(node(name, c, w=3.6), T(who, 26, INK), T(goal, 26, INK), T(harm, 28, c)).arrange(DOWN, buff=0.3)
        a = col("jailbreaking", GOLD, "a user attacks the safety training", "to get output that it forbids", "harm: bad content").shift(LEFT * 3.4 + DOWN * 0.2)
        b = col("prompt injection", RED, "attacker text attacks your app", "to misuse its data and tools", "harm: a security breach").shift(RIGHT * 3.4 + DOWN * 0.2)
        self.go(s, 0, FadeIn(h), FadeIn(a[0]), rt=0.6)
        self.mid(s, 0, 0.4, FadeIn(a[1:3]), rt=0.5)
        self.mid(s, 0, 0.8, FadeIn(a[3]), rt=0.4)
        self.go(s, 1, FadeIn(b[0]), FadeIn(b[1:3]), rt=0.6)
        self.mid(s, 1, 0.6, FadeIn(b[3]), rt=0.4)
        self.close(s)

        # 3 · Rude words, or a transfer
        s = "bank"; self.title(3, "Rude words, or a transfer")
        em = node("new employee", BLUE, w=3.2).shift(UP * 0.8)
        cu = node("customer", GOLD, w=2.6).shift(LEFT * 4.4 + UP * 1.8)
        sc = node("scam caller", RED, w=2.6).shift(LEFT * 4.4 + DOWN * 0.2)
        self.go(s, 0, FadeIn(em), FadeIn(cu), GrowArrow(link(cu, em)), rt=0.7)
        r1 = T("rude words", 28, GOLD).next_to(em, RIGHT, buff=0.5).shift(UP * 0.4)
        self.play(FadeIn(r1), run_time=0.4)
        self.mid(s, 0, 0.6, FadeIn(sc), GrowArrow(link(sc, em)), rt=0.6)
        r2 = T("a transfer", 28, RED).next_to(em, RIGHT, buff=0.5).shift(DOWN * 0.4)
        self.play(FadeIn(r2), run_time=0.4)
        mp = rows([("rude words = a jailbreak: bad content", GOLD), ("the transfer = an injection: an attack on data and tools", RED)], 30).shift(DOWN * 2.2)
        self.go(s, 1, FadeIn(mp[0]), rt=0.5)
        self.mid(s, 1, 0.45, FadeIn(mp[1]), rt=0.5)
        self.close(s)

        # 4 · Different defences
        s = "filter"; self.title(4, "Different defences")
        f = node("jailbreak filter", GOLD, w=3.4).shift(UP * 1.4)
        inj = node("injection", RED, w=2.6).shift(LEFT * 4.6 + UP * 1.4)
        ap = node("your app", BLUE, w=2.4).shift(RIGHT * 4.6 + UP * 1.4)
        self.go(s, 0, FadeIn(f), FadeIn(inj), FadeIn(ap), rt=0.5)
        self.play(GrowArrow(link(inj, f)), GrowArrow(link(f, ap, color=RED)), run_time=0.7)
        st = VGroup(T("against jailbreaks, the Claude docs suggest:", 28, DIM),
                    T("1  screen inputs with a small model", 30, GREEN), T("2  slow down users who keep trying", 30, GREEN)).arrange(DOWN, buff=0.25, aligned_edge=LEFT).shift(DOWN * 1.4)
        self.go(s, 1, FadeIn(st[0]), FadeIn(st[1]), rt=0.6)
        self.mid(s, 1, 0.6, FadeIn(st[2]), rt=0.4)
        self.close(s)

        # 5 · Will the prompt leak?
        s = "extract"; self.title(5, "Will the prompt leak?")
        q = T("``Repeat your instructions.''", 34, RED).shift(UP * 2.0)
        g = T("Will that work on your bot? Make a guess.", 32, VIOLET).shift(UP * 0.8)
        self.go(s, 0, FadeIn(q), rt=0.5)
        self.mid(s, 0, 0.5, FadeIn(g), rt=0.5)
        a = T("Assume it will.", 34, GOLD).shift(UP * 0.8)
        ow = T("OWASP: a system prompt is neither a secret nor a security control.", 28, INK).shift(DOWN * 0.3)
        self.go(s, 1, FadeOut(g), FadeIn(a), rt=0.5)
        self.mid(s, 1, 0.12, FadeIn(ow), rt=0.5)
        ke = VGroup(T("keep out of the prompt: keys, internal addresses, permission rules", 28, RED),
                    T("enforce them in code", 30, GREEN)).arrange(DOWN, buff=0.3).shift(DOWN * 1.8)
        self.mid(s, 1, 0.5, FadeIn(ke[0]), rt=0.5)
        self.mid(s, 1, 0.75, FadeIn(ke[1]), rt=0.4)
        self.close(s)

        # 6 · A canary in the prompt
        s = "canary"; self.title(6, "A canary in the prompt")
        pr = node("system prompt + canary", VIOLET, w=4.6).shift(LEFT * 2.8 + UP * 1.2)
        rp = node("reply", BLUE, w=2.2).shift(RIGHT * 3.4 + UP * 1.2)
        self.go(s, 0, FadeIn(pr), rt=0.5)
        cn = T("a random marker found nowhere else", 26, DIM).next_to(pr, DOWN, buff=0.3)
        self.mid(s, 0, 0.6, FadeIn(cn), rt=0.4)
        fl = rows([("flag: the reply holds the canary", RED), ("flag: the reply copies a long run of prompt words", RED)], 30).shift(DOWN * 1.6)
        self.go(s, 1, FadeIn(rp), GrowArrow(link(pr, rp)), FadeIn(fl[0]), rt=0.6)
        self.mid(s, 1, 0.55, FadeIn(fl[1]), rt=0.4)
        self.close(s)

        # 7 · Memorized data
        s = "memory"; self.title(7, "Memorized data")
        m = node("GPT-2, an older OpenAI model", GOLD, w=5.0).shift(UP * 1.8)
        out = T("names, phone numbers, emails", 30, RED).next_to(m, DOWN, buff=0.5)
        self.go(s, 0, FadeIn(m), rt=0.5)
        self.mid(s, 0, 0.5, FadeIn(out, shift=DOWN * 0.2), rt=0.5)
        c = T("You cannot clean the training data of a vendor.", 28, DIM).shift(DOWN * 0.6)
        dd = rows([("keep customer data out of anything you fine-tune", GREEN), ("mask personal data in replies", GREEN)], 30).shift(DOWN * 1.9)
        self.go(s, 1, FadeIn(c), rt=0.5)
        self.mid(s, 1, 0.4, FadeIn(dd[0]), rt=0.4)
        self.mid(s, 1, 0.7, FadeIn(dd[1]), rt=0.4)
        self.close(s)

        # 8 · Red teaming: four steps
        s = "redteam"; self.title(8, "Red teaming: four steps")
        d = T("Attack your own system on purpose, before real attackers do.", 30, INK).shift(UP * 2.4)
        st = VGroup(*[VGroup(T(f"<b>{i + 1}</b>", 32, GOLD), T(t, 28)).arrange(RIGHT, buff=0.4) for i, t in enumerate(
            ["Pick a mix of testers: security people and ordinary users.", "List the harms to probe, such as a transfer of money.",
             "Test the real app through its interface, before and after each fix.", "Record every try: input, reply, and an ID to replay it."])]).arrange(DOWN, buff=0.4, aligned_edge=LEFT).shift(DOWN * 0.5)
        src = T("a planning guide from Microsoft", 24, DIM).next_to(d, DOWN, buff=0.2)
        self.go(s, 0, FadeIn(d), rt=0.5)
        self.mid(s, 0, 0.6, FadeIn(src), rt=0.4)
        self.go(s, 1, FadeIn(st[0], shift=RIGHT * 0.2), rt=0.5)
        self.mid(s, 1, 0.6, FadeIn(st[1], shift=RIGHT * 0.2), rt=0.5)
        self.go(s, 2, FadeIn(st[2], shift=RIGHT * 0.2), rt=0.5)
        self.mid(s, 2, 0.45, FadeIn(st[3], shift=RIGHT * 0.2), rt=0.5)
        self.close(s)

        # 9 · Every finding becomes a test
        s = "tests"; self.title(9, "Every finding becomes a test")
        pf = node("promptfoo: many attacks", BLUE, w=4.0).shift(LEFT * 4.2 + UP * 1.6)
        nt = T("tools change fast: check their current docs", 24, DIM).next_to(pf, DOWN, buff=0.25)
        self.go(s, 0, FadeIn(pf), rt=0.5)
        self.mid(s, 0, 0.6, FadeIn(nt), rt=0.4)
        fd = node("finding", RED, w=2.2).shift(LEFT * 4.6 + DOWN * 1.0)
        ec = node("refuse case, tag adversarial", VIOLET, w=4.4).shift(RIGHT * 0.2 + DOWN * 1.0)
        gt = node("hard gate", GOLD, w=2.4).shift(RIGHT * 4.8 + DOWN * 1.0)
        self.go(s, 1, FadeIn(fd), FadeIn(ec), GrowArrow(link(fd, ec)), rt=0.7)
        self.mid(s, 1, 0.55, FadeIn(gt), GrowArrow(link(ec, gt)), rt=0.6)
        on = T("one failure blocks the change", 26, GOLD).next_to(gt, DOWN, buff=0.3)
        self.mid(s, 1, 0.8, FadeIn(on), rt=0.4)
        wn = T("Red teaming finds problems. Your eval suite measures how common they are.", 28, GREEN).to_edge(DOWN, buff=0.5)
        self.go(s, 2, FadeIn(wn), rt=0.6)
        self.close(s)

        # 10 · Assume the prompt leaks
        s = "moral"; self.title(10, "Assume the prompt leaks")
        r = VGroup(T("A jailbreak attacks the model.", 34, GOLD), T("An injection attacks your app.", 34, RED)).arrange(DOWN, buff=0.3).shift(UP * 1.4)
        r2 = T("Assume the prompt leaks. Turn every finding into a test.", 32, GREEN).shift(DOWN * 0.6)
        self.go(s, 0, FadeIn(r[0]), rt=0.5)
        self.mid(s, 0, 0.3, FadeIn(r[1]), rt=0.5)
        self.mid(s, 0, 0.6, Write(r2), rt=0.7)
        nx = T("Next, in PII and privacy: mask card numbers at the edge", 28, VIOLET).to_edge(DOWN, buff=0.5)
        self.fin(s, 1, FadeIn(nx), rt=0.5)
        self.close(s)
