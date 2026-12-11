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


class Guard(Scene):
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
        # 1 · Three powers
        s = "ask"; self.title(1, "Three powers")
        h = T("A PayRiver assistant with three powers", 36, INK).to_edge(UP, buff=1.3)
        pw = VGroup(node("reads the payments of a user", BLUE, w=4.0, h=0.9, size=24), node("reads retrieved documents", BLUE, w=4.0, h=0.9, size=24),
                    node("can send an email", BLUE, w=4.0, h=0.9, size=24)).arrange(RIGHT, buff=0.3).next_to(h, DOWN, buff=0.7)
        self.go(s, 0, Write(h)); self.wait(1.6); self.play(LaggedStart(*[FadeIn(p) for p in pw], lag_ratio=0.7), run_time=4.0)
        hid = T("One document carries a hidden line of instructions.", 30, RED).next_to(pw, DOWN, buff=0.7)
        self.go(s, 1, FadeIn(hid), Indicate(pw[1], color=RED))
        q = T("Can that hidden line give orders? And what stops it?", 34, VIOLET).to_edge(DOWN, buff=0.9)
        self.go(s, 2, Write(q))
        self.close(s)

        # 2 · Guardrails
        s = "guards"; self.title(2, "Guardrails")
        h = T("Guardrails: checks in your own code, before and after the model", 30, INK).to_edge(UP, buff=1.2)
        ch = VGroup(node("input checks", GREEN, w=2.9, h=0.8, size=28), node("the model", BLUE, w=2.6, h=0.8, size=28), node("output checks", GREEN, w=2.9, h=0.8, size=28)).arrange(RIGHT, buff=0.8).next_to(h, DOWN, buff=0.6)
        ar = VGroup(self.arrow(ch[0], ch[1]), self.arrow(ch[1], ch[2]))
        self.go(s, 0, Write(h)); self.wait(1.4); self.play(FadeIn(ch), GrowArrow(ar[0]), GrowArrow(ar[1]), run_time=1.0)
        i1 = self.rows([("block off-topic or oversized requests", INK), ("mask card and account numbers", INK)], 22, 0.15).next_to(ch[0], DOWN, buff=0.35)
        self.go(s, 1, FadeIn(i1[0])); self.wait(4.0); self.play(FadeIn(i1[1]), run_time=0.5)
        o1 = self.rows([("check the format; allowed links only", INK), ("a check fails: a safe reply, or a person", INK)], 22, 0.15).next_to(ch[2], DOWN, buff=0.35)
        self.go(s, 2, FadeIn(o1[0])); self.wait(5.0); self.play(FadeIn(o1[1]), run_time=0.5)
        mv = self.rows([("moves money: a permission check, and a person approves", VIOLET), ("plain code, so ordinary unit tests cover each check", GREEN)], 28, 0.25).to_edge(DOWN, buff=0.8)
        self.go(s, 3, FadeIn(mv[0])); self.wait(4.4); self.play(FadeIn(mv[1]), run_time=0.5)
        self.close(s)

        # 3 · No separate lanes
        s = "sql"; self.title(3, "No separate lanes")
        h = T("SQL injection has a clean fix.", 36, INK).to_edge(UP, buff=1.3)
        self.go(s, 0, Write(h))
        lanes = VGroup(node("code:  SELECT ... WHERE id = ?", BLUE, w=6.4, h=0.8, size=26), node("data:  the value of the user", GOLD, w=6.4, h=0.8, size=26)).arrange(DOWN, buff=0.25).next_to(h, DOWN, buff=0.6)
        ok = T("separate lanes: the data never acts as code", 28, GREEN).next_to(lanes, DOWN, buff=0.3)
        self.go(s, 1, FadeIn(lanes)); self.wait(3.6); self.play(FadeIn(ok), run_time=0.5)
        one = node("your instructions  +  the text of an attacker  =  one stream of tokens", RED, w=11.0, h=0.9, size=26).next_to(ok, DOWN, buff=0.7)
        self.go(s, 2, FadeIn(one))
        fo = T("The model follows instructions, wherever they appear.", 30, RED).to_edge(DOWN, buff=0.8)
        self.go(s, 3, Write(fo))
        self.close(s)

        # 4 · A house sitter
        s = "sitter"; self.title(4, "A house sitter")
        h = T("Think of a house sitter, while you travel.", 38, INK).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(h))
        three = VGroup(node("the keys", GOLD, w=3.2, h=0.9, size=30), node("your mail", GOLD, w=3.2, h=0.9, size=30), node("a parcel to anyone", GOLD, w=3.2, h=0.9, size=30)).arrange(RIGHT, buff=0.6).next_to(h, DOWN, buff=0.7)
        self.go(s, 1, FadeIn(three[0])); self.wait(1.8); self.play(FadeIn(three[1]), run_time=0.5); self.wait(1.4); self.play(FadeIn(three[2]), run_time=0.5)
        lt = T("“Put the jewelry in a box, and post it to this address.”", 28, RED).next_to(three, DOWN, buff=0.6)
        dn = T("every written order: done", 28, RED).next_to(lt, DOWN, buff=0.25)
        self.go(s, 2, FadeIn(lt)); self.wait(4.6); self.play(FadeIn(dn), run_time=0.5)
        mp = VGroup(T("= access to private data", 24, VIOLET), T("= untrusted content", 24, VIOLET), T("= a way to send data out", 24, VIOLET))
        for m, n in zip(mp, three):
            m.next_to(n, DOWN, buff=0.2)
        self.go(s, 3, FadeOut(lt), FadeOut(dn), FadeIn(mp[0]), rt=0.6); self.wait(2.0); self.play(FadeIn(mp[1]), run_time=0.5); self.wait(1.8); self.play(FadeIn(mp[2]), run_time=0.5)
        self.close(s)

        # 5 · The lethal trifecta
        s = "name"; self.title(5, "The lethal trifecta")
        h = T("The lethal trifecta (Simon Willison)", 36, INK).to_edge(UP, buff=1.3)
        all3 = T("All three in one system: it can leak data.", 30, RED).to_edge(DOWN, buff=0.8)
        self.go(s, 0, Write(h)); self.wait(3.2); self.play(FadeIn(all3), run_time=0.5)
        legs = self.rows([("1 · access to private data:  the payments of a user", GOLD), ("2 · untrusted content:  retrieved documents, emails", GOLD),
                          ("3 · a way to send data out:  links, emails", GOLD)], 30, 0.4).next_to(h, DOWN, buff=0.7)
        self.go(s, 1, FadeIn(legs[0]))
        self.go(s, 2, FadeIn(legs[1]))
        self.go(s, 3, FadeIn(legs[2]))
        self.close(s)

        # 6 · Make a guess
        s = "guess"; self.title(6, "Make a guess")
        q = T("A filter catches 95% of these attacks. Safe now?", 34, INK).to_edge(UP, buff=1.3)
        p = T("Pause, and make a guess.", 32, VIOLET).next_to(q, DOWN, buff=0.4)
        self.go(s, 0, Write(q)); self.wait(4.4); self.play(FadeIn(p), run_time=0.5)
        no = T("No. Willison: 95% is “a failing grade”.", 32, RED).next_to(q, DOWN, buff=0.4)
        one = T("An attacker needs only one try that works.", 30, RED).next_to(no, DOWN, buff=0.3)
        self.go(s, 1, FadeOut(p), FadeIn(no), rt=0.5); self.wait(2.8); self.play(FadeIn(one), run_time=0.5)
        br = self.rows([("a sitter: you can warn about strange letters", INK), ("a model: no reliable split between orders and text", RED)], 28, 0.25).next_to(one, DOWN, buff=0.7)
        self.go(s, 2, FadeIn(br[0])); self.wait(4.6); self.play(FadeIn(br[1]), run_time=0.5)
        fx = T("The fix is in the design: never give one system all three.", 30, GREEN).to_edge(DOWN, buff=0.7)
        self.go(s, 3, Write(fx))
        self.close(s)

        # 7 · EchoLeak
        s = "echo"; self.title(7, "EchoLeak")
        h = T("EchoLeak: a real attack", 38, INK).to_edge(UP, buff=1.2)
        f = T("June 2025  ·  Aim Security  ·  Microsoft 365 Copilot  ·  severity 9.3 of 10", 26, DIM).next_to(h, DOWN, buff=0.3)
        self.go(s, 0, Write(h)); self.wait(2.6); self.play(FadeIn(f), run_time=0.6)
        st = self.rows([("leg 1:  Copilot reads the mail and the files of the user", GOLD), ("leg 2:  an ordinary email with hidden instructions, never opened", GOLD),
                        ("a normal question:  retrieval pulls that email in", INK), ("leg 3:  the data goes out", RED)], 28, 0.3).next_to(f, DOWN, buff=0.6)
        for k in range(4):
            self.go(s, k + 1, FadeIn(st[k]))
        fx = T("Fixed on the servers; no sign that anyone used it.", 28, GREEN).to_edge(DOWN, buff=0.7)
        self.go(s, 5, FadeIn(fx))
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        h = T("Can a hidden line give orders?  Yes.", 38, INK).to_edge(UP, buff=1.3)
        nf = T("A filter alone does not stop it.", 30, RED).next_to(h, DOWN, buff=0.35)
        self.go(s, 0, Write(h)); self.wait(2.4); self.play(FadeIn(nf), run_time=0.5)
        m = self.rows([("check input and output in your own code", GREEN), ("mask before you log", GREEN), ("treat every retrieved document as untrusted", GOLD)], 30, 0.25).next_to(nf, DOWN, buff=0.6)
        self.go(s, 1, FadeIn(m[0])); self.wait(2.4); self.play(FadeIn(m[1]), run_time=0.4); self.wait(1.4); self.play(FadeIn(m[2]), run_time=0.4)
        cut = T("Cut one leg of the trifecta, usually the way out.", 32, VIOLET).to_edge(DOWN, buff=0.8)
        nx = T("Next: the recap draws the basics in eight pictures.", 26, DIM).to_edge(DOWN, buff=0.3)
        self.go(s, 2, Write(cut))
        self.mid(s, 2, 0.75, FadeIn(nx), rt=0.5)
        self.close(s)
