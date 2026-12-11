"""3Blue1Brown-style twin of "What providers keep, PCI's AI guidance and the EU AI Act" (w10d4-rules), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
Facts: Claude API retention (not kept by default; flagged content up to two years; Batch and Files not ZDR-eligible);
PCI AI guidance as reported by Help Net Security; EU AI Act roles and the order of its duties (Feb 2025, Aug 2026, Dec 2027).
render: TIMELINE=.../w10d4-rules.timeline.json manim -r 2560,1440 --fps 30 w10d4-rules.manim.py ProviderRules"""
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


class ProviderRules(Scene):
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
        # 1 · What the provider keeps
        s = "ask"; self.title(1, "What the provider keeps")
        y = node("your copies: masked", GREEN, w=3.8).shift(LEFT * 3.0 + UP * 0.4)
        p = node("the provider", VIOLET, w=3.0).shift(RIGHT * 3.0 + UP * 0.4)
        self.go(s, 0, FadeIn(y), rt=0.5)
        self.mid(s, 0, 0.45, FadeIn(p), GrowArrow(link(y, p)), rt=0.6)
        q = T("keeps what?", 32, GOLD).next_to(p, DOWN, buff=0.4)
        self.mid(s, 0, 0.7, FadeIn(q), rt=0.4)
        self.close(s)

        # 2 · The Claude API
        s = "claude"; self.title(2, "The Claude API")
        h = T("the Claude API docs", 28, DIM).shift(UP * 2.5)
        r = VGroup(T("prompts and outputs: not kept by default", 30, GREEN),
                   T("except some covered models: thirty days", 26, DIM),
                   T("flagged under the usage policy: up to two years, even under zero data retention", 28, GOLD),
                   T("Batch API and Files API: not eligible for zero data retention", 28, RED),
                   T("no training on kept data without your express permission", 30, GREEN)).arrange(DOWN, buff=0.32).shift(DOWN * 0.2)
        self.go(s, 0, FadeIn(h), FadeIn(r[0]), rt=0.5)
        self.mid(s, 0, 0.6, FadeIn(r[1]), rt=0.4)
        self.go(s, 1, FadeIn(r[2]), rt=0.5)
        self.mid(s, 1, 0.55, FadeIn(r[3]), rt=0.4)
        self.go(s, 2, FadeIn(r[4]), rt=0.5)
        self.close(s)

        # 3 · Every provider differs
        s = "bank"; self.title(3, "Every provider differs")
        dr = node("your receipt drawer: your rules", GREEN, w=5.0).shift(LEFT * 3.2 + UP * 1.4)
        bk = node("the bank: its own records", GOLD, w=4.4).shift(RIGHT * 3.2 + UP * 1.4)
        self.go(s, 0, FadeIn(dr), rt=0.5)
        self.mid(s, 0, 0.5, FadeIn(bk), rt=0.5)
        g = T("Do all providers match? Make a guess.", 32, VIOLET).shift(DOWN * 0.2)
        self.go(s, 1, FadeIn(g), rt=0.5)
        no = T("No. OpenAI data controls: abuse logs for up to thirty days.", 28, RED).shift(DOWN * 1.3)
        rd = T("Read the fine print for every provider.", 30, GOLD).shift(DOWN * 2.2)
        self.mid(s, 1, 0.35, FadeIn(no), rt=0.5)
        self.mid(s, 1, 0.75, FadeIn(rd), rt=0.4)
        self.close(s)

        # 4 · PCI guidance, as reported
        s = "pci"; self.title(4, "PCI guidance, as reported")
        h = VGroup(T("AI guidance from the PCI Security Standards Council", 28, INK), T("as reported by Help Net Security", 24, DIM)).arrange(DOWN, buff=0.15).shift(UP * 2.4)
        self.go(s, 0, FadeIn(h), rt=0.6)
        pts = VGroup(*[VGroup(T(f"<b>{i + 1}</b>", 28, GOLD), T(t, 26, c)).arrange(RIGHT, buff=0.35) for i, (t, c) in enumerate([
            ("cleartext card data in an agent action: explicit human approval", INK),
            ("least agency: only the power needed, enforced outside the AI", INK),
            ("never combine sensitive data, outside communication and untrusted input", GOLD),
            ("no credentials in anything the model reads or writes, logs too", INK),
            ("provider contracts forbid training on your data", INK)])]).arrange(DOWN, buff=0.28, aligned_edge=LEFT).shift(DOWN * 0.5)
        self.go(s, 1, FadeIn(pts[0], shift=RIGHT * 0.2), rt=0.4)
        self.mid(s, 1, 0.5, FadeIn(pts[1], shift=RIGHT * 0.2), rt=0.4)
        self.go(s, 2, FadeIn(pts[2], shift=RIGHT * 0.2), rt=0.4)
        self.mid(s, 2, 0.4, FadeIn(pts[3], shift=RIGHT * 0.2), rt=0.4)
        self.mid(s, 2, 0.75, FadeIn(pts[4], shift=RIGHT * 0.2), rt=0.4)
        self.close(s)

        # 5 · The trifecta again
        s = "trifecta"; self.title(5, "The trifecta again")
        ad = T("advisory: the existing PCI rules still come first", 30, DIM).shift(UP * 2.2)
        self.go(s, 0, FadeIn(ad), rt=0.5)
        tr = VGroup(node("sensitive data", GOLD, w=3.0), node("outside communication", VIOLET, w=4.0), node("untrusted input", RED, w=3.2)).arrange(RIGHT, buff=0.4).shift(UP * 0.2)
        lt = T("the lethal trifecta from Prompt injection, in payments language", 28, RED).next_to(tr, DOWN, buff=0.5)
        self.go(s, 1, LaggedStart(*[FadeIn(x) for x in tr], lag_ratio=0.3), rt=0.9)
        self.mid(s, 1, 0.5, FadeIn(lt), rt=0.4)
        self.close(s)

        # 6 · The EU AI Act: two roles
        s = "eu"; self.title(6, "The EU AI Act: two roles")
        h = T("any AI system that people use in the EU, wherever its maker sits", 28, INK).shift(UP * 2.3)
        self.go(s, 0, FadeIn(h), rt=0.5)
        pv = VGroup(node("provider", BLUE, w=2.6), T("builds it, puts it out under its own name", 24, DIM)).arrange(DOWN, buff=0.25).shift(LEFT * 3.2 + UP * 0.3)
        dp = VGroup(node("deployer", GOLD, w=2.6), T("uses it at work", 24, DIM)).arrange(DOWN, buff=0.25).shift(RIGHT * 3.2 + UP * 0.3)
        self.go(s, 1, FadeIn(pv), rt=0.5)
        self.mid(s, 1, 0.3, FadeIn(dp), rt=0.5)
        cb = T("a team that ships its own chatbot is its provider", 28, GREEN).shift(DOWN * 1.8)
        self.mid(s, 1, 0.65, FadeIn(cb), rt=0.4)
        self.close(s)

        # 7 · Duties, in order
        s = "dates"; self.title(7, "Duties, in order")
        ln = Line(LEFT * 5.5, RIGHT * 5.5, color=DIM).shift(UP * 1.4)
        xs = [-4.0, 0.0, 4.0]
        ds = ["Feb 2025", "Aug 2026", "Dec 2027"]
        tx = ["some practices banned; staff understand AI", "say it is an AI; mark generated output", "strict rules for high-risk uses"]
        cs = [GOLD, VIOLET, RED]
        ev = []
        for x, d, t, c in zip(xs, ds, tx, cs):
            dt = Dot([x, 1.4, 0], radius=0.12, color=c)
            lb = T(d, 30, c).next_to(dt, UP, buff=0.3)
            dd = VGroup(*[T(p, 24, INK) for p in t.split("; ")]).arrange(DOWN, buff=0.15).next_to(dt, DOWN, buff=0.4)
            ev.append(VGroup(dt, lb, dd))
        self.go(s, 0, Create(ln), FadeIn(ev[0]), rt=0.7)
        self.go(s, 1, FadeIn(ev[1]), rt=0.6)
        ex = T("credit scores for a person", 24, DIM).next_to(ev[2][2], DOWN, buff=0.15)
        self.go(s, 2, FadeIn(ev[2]), rt=0.6)
        self.mid(s, 2, 0.5, FadeIn(ex), rt=0.4)
        self.close(s)

        # 8 · High-risk?
        s = "risk"; self.title(8, "High-risk?")
        g = T("Is your bill-pay FAQ bot high-risk? Make a guess.", 32, VIOLET).shift(UP * 2.0)
        self.go(s, 0, FadeIn(g), rt=0.5)
        a = node("FAQ bot: no", GREEN, w=3.0).shift(LEFT * 3.0 + UP * 0.5)
        b = node("decides who gets credit: high-risk", RED, w=5.4).shift(RIGHT * 2.6 + UP * 0.5)
        self.go(s, 1, FadeIn(a), rt=0.4)
        self.mid(s, 1, 0.2, FadeIn(b), rt=0.5)
        om = T("that date was Aug 2026 at first; the Digital Omnibus moved it", 28, GOLD).shift(DOWN * 1.0)
        self.mid(s, 1, 0.6, FadeIn(om), rt=0.5)
        lg = T("a summary for engineers, not legal advice: check with your legal team", 28, DIM).shift(DOWN * 2.2)
        self.go(s, 2, FadeIn(lg), rt=0.5)
        self.close(s)

        # 9 · Know the rules
        s = "moral"; self.title(9, "Know the rules")
        r = T("Know what each provider keeps.", 34, GOLD).shift(UP * 1.8)
        rb = VGroup(node("PCI: card data", BLUE, w=3.4), node("EU AI Act: AI in the EU", VIOLET, w=4.4)).arrange(RIGHT, buff=0.8).shift(UP * 0.2)
        self.go(s, 0, Write(r), rt=0.6)
        self.mid(s, 0, 0.45, FadeIn(rb), rt=0.6)
        nx = T("Next, in Cost control and model routing: what one answer costs", 28, VIOLET).to_edge(DOWN, buff=0.5)
        self.fin(s, 1, FadeIn(nx), rt=0.5)
        self.close(s)
