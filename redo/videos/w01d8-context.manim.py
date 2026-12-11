"""3Blue1Brown-style twin of "What the model sees" (w01d8-context), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
One call in tokens: system rules 600, 3 policy sections 1,500, chat 600, the question about 10 (under 1%).
Mac default context: about 4,000 tokens.
render: TIMELINE=.../w01d8-context.timeline.json manim -r 2560,1440 --fps 30 w01d8-context.manim.py WhatModelSees"""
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


def tag(label, color, size=18):
    t = T(label, size, color)
    box = RoundedRectangle(corner_radius=0.1, width=t.width + 0.24, height=t.height + 0.16, stroke_color=color, stroke_width=2, fill_color=BG, fill_opacity=1)
    return VGroup(box, t.move_to(box))


def arrow(a, b, color=DIM, buff=0.08):
    return Arrow(a, b, buff=buff, stroke_width=3, color=color, max_tip_length_to_length_ratio=0.15)


def chain(labels, colors, w=2.6, buff=0.8, h=0.9, size=28):
    boxes = VGroup(*[node(t, c, w=w, h=h, size=size) for t, c in zip(labels, colors)]).arrange(RIGHT, buff=buff)
    arrows = VGroup(*[Arrow(boxes[i].get_right(), boxes[i + 1].get_left(), buff=0.06, stroke_width=3, color=DIM,
                            max_tip_length_to_length_ratio=0.3) for i in range(len(boxes) - 1)])
    return boxes, arrows


def rows(items, size=30, buff=0.4):
    """Numbered rows: [(n, text, color)], left aligned."""
    return VGroup(*[VGroup(T(f"<b>{n}</b>", size + 4, GOLD), T(t, size, c)).arrange(RIGHT, buff=0.4) for n, t, c in items]).arrange(DOWN, buff=buff, aligned_edge=LEFT)


class WhatModelSees(Scene):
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

    def construct(self):
        # 1 · The question
        s = "ask"; self.title(1, "The question")
        a = node("PayRiver support assistant", GREEN, w=5.0).shift(UP * 2.2)
        self.go(s, 0, FadeIn(a), rt=0.5)
        q = node("Why was I charged a late fee?", GOLD, w=5.6, h=0.7, size=26).shift(LEFT * 3.0 + UP * 0.6)
        self.go(s, 1, FadeIn(q, shift=RIGHT * 0.3), rt=0.5)
        win = Rectangle(width=4.6, height=3.0, stroke_color=BLUE, stroke_width=3).shift(RIGHT * 3.3 + DOWN * 0.4)
        wl = T("The model reads", 24, BLUE).next_to(win, UP, buff=0.12)
        fill = VGroup(*[Rectangle(width=4.2, height=0.42, stroke_width=0, fill_color=c, fill_opacity=0.5) for c in [VIOLET, BLUE, BLUE, BLUE, DIM]]).arrange(DOWN, buff=0.1).move_to(win)
        qs = Rectangle(width=4.2, height=0.12, stroke_width=0, fill_color=GOLD, fill_opacity=1).next_to(fill, DOWN, buff=0.08)
        self.go(s, 2, Create(win), FadeIn(wl), LaggedStart(*[FadeIn(f) for f in fill], lag_ratio=0.2), FadeIn(qs), rt=1.2)
        g = T("How much of it is the question? Half? A tenth?", 30, VIOLET).to_edge(DOWN, buff=0.4)
        self.go(s, 3, Write(g), rt=0.8)
        self.close(s)

        # 2 · A call you know
        s = "why"; self.title(2, "A call you know")
        fc = Text("late_fee(amount, days)", font="Menlo", font_size=26, color=BLUE).shift(UP * 2.2 + LEFT * 2.6)
        self.go(s, 0, FadeIn(fc), rt=0.5)
        fs = T("it sees its arguments, nothing else", 26, BLUE).next_to(fc, RIGHT, buff=0.4)
        self.go(s, 1, FadeIn(fs), rt=0.5)
        mc = T("A model call: only what it carries", 30, VIOLET).shift(UP * 1.2)
        self.go(s, 2, FadeIn(mc), rt=0.5)
        sp = node("system prompt: “Answer customer questions.”", DIM, w=7.6, h=0.7, size=26).shift(DOWN * 0.1)
        self.go(s, 3, FadeIn(sp), rt=0.5)
        cu = T("“Why was I charged a late fee?”", 26, GOLD).shift(DOWN * 1.1 + LEFT * 3.2)
        an = node("Sorry! We will refund the fee.", RED, w=5.0, h=0.7, size=26).shift(DOWN * 1.1 + RIGHT * 3.0)
        ng = T("no such rule: the model guessed", 26, RED).to_edge(DOWN, buff=0.5)
        self.go(s, 4, FadeIn(cu), rt=0.4)
        self.mid(s, 4, 0.25, FadeIn(an), rt=0.5)
        self.mid(s, 4, 0.6, FadeIn(ng), rt=0.5)
        self.close(s)

        # 3 · Send more?
        s = "again"; self.title(3, "Send more?")
        h = T("The obvious fix: send more", 34, GOLD).shift(UP * 2.5)
        self.go(s, 0, Write(h), rt=0.7)
        secs = VGroup(*[Rectangle(width=0.22, height=1.6, stroke_width=1, stroke_color=BLUE, fill_color=BLUE, fill_opacity=0.3) for _ in range(40)]).arrange(RIGHT, buff=0.04).shift(UP * 0.8)
        sl = T("all 40 sections + the full chat", 26, BLUE).next_to(secs, DOWN, buff=0.2)
        self.go(s, 1, LaggedStart(*[FadeIn(x) for x in secs], lag_ratio=0.03), FadeIn(sl), rt=1.4)
        cost = VGroup(T("slower: more tokens to read", 26, RED), T("costlier: you pay per token", 26, RED)).arrange(RIGHT, buff=1.0).shift(DOWN * 0.6)
        self.go(s, 2, FadeIn(cost), rt=0.5)
        old = secs[6].copy().set_fill(RED, opacity=0.8).set_stroke(RED)
        new = secs[33].copy().set_fill(GREEN, opacity=0.8).set_stroke(GREEN)
        ol = T("an old copy: $35", 24, RED).next_to(secs[6], UP, buff=0.15)
        nl = T("Section 40: $25", 24, GREEN).next_to(secs[33], UP, buff=0.15)
        tw = node("The late fee is $25, or $35.", GOLD, w=5.4, h=0.7, size=26).shift(DOWN * 1.6)
        self.go(s, 3, FadeIn(old), FadeIn(ol), FadeIn(new), FadeIn(nl), rt=0.6)
        self.mid(s, 3, 0.6, FadeIn(tw), rt=0.5)
        wl = T("Well. More did not help.", 30, VIOLET).to_edge(DOWN, buff=0.35)
        self.go(s, 4, FadeIn(wl), rt=0.5)
        self.close(s)

        # 4 · A new hire
        s = "brief"; self.title(4, "A new hire")
        nh = node("A smart new hire, one task", GOLD, w=4.6).shift(UP * 2.2)
        self.go(s, 0, FadeIn(nh), rt=0.5)
        br = node("Role, task, rules with reasons.", BLUE, w=5.2, h=0.7, size=24).shift(LEFT * 3.2 + UP * 0.8)
        fo = node("a folder of papers", BLUE, w=4.0, h=0.7, size=24).shift(RIGHT * 3.4 + UP * 0.8)
        self.go(s, 1, FadeIn(br), rt=0.5)
        self.mid(s, 1, 0.5, FadeIn(fo), rt=0.5)
        m1 = T("new hire = the model · briefing = the system prompt", 26, VIOLET).shift(DOWN * 0.3)
        self.go(s, 2, FadeIn(m1), rt=0.5)
        m2 = T("folder = the rest of the window: documents, chat, question", 26, VIOLET).next_to(m1, DOWN, buff=0.2)
        self.go(s, 3, FadeIn(m2), rt=0.5)
        m3 = T("a thick folder slows the new hire · an old fee sheet can mislead", 24, RED).next_to(m2, DOWN, buff=0.3)
        self.go(s, 4, FadeIn(m3), rt=0.5)
        bk = T("A colleague remembers. The model forgets.", 28, RED).to_edge(DOWN, buff=0.75)
        self.go(s, 5, FadeIn(bk), rt=0.5)
        ag = T("So: the full briefing, every call", 26, GREEN).to_edge(DOWN, buff=0.3)
        self.go(s, 6, FadeIn(ag), rt=0.5)
        self.close(s)

        # 5 · Make a guess
        s = "predict"; self.title(5, "Make a guess")
        h = T("Count one call in tokens", 32, INK).shift(UP * 2.5)
        self.go(s, 0, FadeIn(h), rt=0.5)
        parts = [("system rules", 600, VIOLET), ("3 policy sections", 1500, BLUE), ("chat", 600, BLUE), ("the question", 10, GOLD)]
        x0 = -5.6; segs, labs = VGroup(), VGroup()
        tot = sum(p[1] for p in parts); W = 11.2
        for lab, n, c in parts:
            w = max(W * n / tot, 0.05)
            r = Rectangle(width=w, height=0.8, stroke_width=1, stroke_color=BG, fill_color=c, fill_opacity=0.75).move_to([x0, 0.6, 0], aligned_edge=LEFT)
            x0 += w; segs.add(r)
        for k, (lab, n, c) in enumerate(parts):
            labs.add(T(f"{lab}: {n:,}", 24, c).next_to(segs[k], DOWN if k % 2 == 0 else UP, buff=0.15))
        labs[3].next_to(segs[3], DOWN, buff=0.15).shift(LEFT * 0.6 + DOWN * 0.4)
        self.go(s, 1, FadeIn(segs[0]), FadeIn(labs[0]), rt=0.5)
        self.mid(s, 1, 0.5, FadeIn(segs[1]), FadeIn(labs[1]), rt=0.5)
        self.go(s, 2, FadeIn(segs[2]), FadeIn(labs[2]), rt=0.5)
        self.go(s, 3, FadeIn(segs[3]), FadeIn(labs[3]), rt=0.5)
        u = T("about 10 tokens: under 1% of the call", 30, GOLD).shift(DOWN * 1.6)
        self.mid(s, 3, 0.4, FadeIn(u), rt=0.5)
        o = T("Your code chose the other 99%", 32, GREEN).to_edge(DOWN, buff=0.5)
        self.go(s, 4, Write(o), rt=0.8)
        self.close(s)

        # 6 · Name it
        s = "name"; self.title(6, "Name it")
        nm = T("Context engineering", 46, VIOLET).shift(UP * 2.3)
        self.go(s, 0, Write(nm), rt=0.8)
        d = T("what goes in, and in what order", 28, INK).next_to(nm, DOWN, buff=0.2)
        self.go(s, 1, FadeIn(d), rt=0.5)
        st = VGroup(*[node(t, c, w=2.6, h=0.6, size=22) for t, c in [("system rules", VIOLET), ("documents", BLUE), ("chat", BLUE), ("question", GOLD)]]).arrange(RIGHT, buff=0.15).shift(UP * 0.4)
        sl = T("stable parts first · the question last", 24, GOLD).next_to(st, DOWN, buff=0.15)
        self.go(s, 2, LaggedStart(*[FadeIn(x) for x in st], lag_ratio=0.25), FadeIn(sl), rt=1.0)
        so = T("Structured output", 36, GREEN).shift(DOWN * 1.0)
        self.go(s, 3, Write(so), rt=0.7)
        sc = T("a JSON schema · only the tokens that fit the schema", 26, GREEN).next_to(so, DOWN, buff=0.2)
        self.go(s, 4, FadeIn(sc), rt=0.5)
        ct = T("The schema: a contract with your code", 26, VIOLET).to_edge(DOWN, buff=0.35)
        self.go(s, 5, FadeIn(ct), rt=0.5)
        self.close(s)

        # 7 · The limits
        s = "limits"; self.title(7, "The limits")
        h = T("Now the limits", 34, INK).shift(UP * 2.5)
        self.go(s, 0, FadeIn(h), rt=0.4)
        b = VGroup(T("a schema checks the shape, and only the shape", 26, INK), T("bill B-9999: the right form, no such bill", 26, RED)).arrange(DOWN, buff=0.12).shift(UP * 1.4)
        self.go(s, 1, FadeIn(b[0]), rt=0.5)
        self.mid(s, 1, 0.5, FadeIn(b[1]), rt=0.5)
        c = VGroup(T("check each value that you act on", 26, GREEN), T("3 tries at most, then a person", 26, GREEN)).arrange(DOWN, buff=0.12).shift(UP * 0.1)
        self.go(s, 2, FadeIn(c[0]), rt=0.5)
        self.mid(s, 2, 0.5, FadeIn(c[1]), rt=0.5)
        w = T("Mac default: about 4,000 tokens", 28, GOLD).shift(DOWN * 1.1)
        self.go(s, 3, FadeIn(w), rt=0.5)
        r = VGroup(T("Policy: 4,000 pages → pick the few passages that matter", 26, BLUE), T("That search has a name: RAG", 28, VIOLET)).arrange(DOWN, buff=0.15).to_edge(DOWN, buff=0.4)
        self.go(s, 4, FadeIn(r[0]), rt=0.5)
        self.mid(s, 4, 0.7, FadeIn(r[1]), rt=0.5)
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        h = T("The moral", 34, INK).shift(UP * 2.5)
        self.go(s, 0, FadeIn(h), rt=0.4)
        r = VGroup(T("the model knows only this call", 30, VIOLET), T("brief it · what bears on it · question last", 30, BLUE),
                   T("shape: the schema · values: your code", 30, GREEN)).arrange(DOWN, buff=0.3).shift(UP * 0.6)
        for k in range(3):
            self.go(s, k + 1, FadeIn(r[k], shift=UP * 0.15), rt=0.5)
        m = T("A small question. The context decides.", 34, GOLD).shift(DOWN * 1.4)
        nx = T("Next: RAG in one picture", 28, DIM).to_edge(DOWN, buff=0.4)
        self.go(s, 4, Write(m), rt=0.8)
        self.mid(s, 4, 0.6, FadeIn(nx), rt=0.5)
        self.close(s)
