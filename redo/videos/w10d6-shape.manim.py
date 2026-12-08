"""3Blue1Brown-style twin of "A stream has no second status" (w10d6-shape), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
render: TIMELINE=.../w10d6-shape.timeline.json manim -r 2560,1440 --fps 30 w10d6-shape.manim.py NoSecondStatus"""
import json, os
from manim import *

TL = json.load(open(os.environ["TIMELINE"]))
SC = {s["id"]: s for s in TL["scenes"]}
BG, INK, DIM = "#0f1013", "#ece6da", "#6b6f7a"
BLUE, GREEN, RED, GOLD, VIOLET = "#58c4dd", "#83c167", "#fc6255", "#f0c674", "#b294f0"
config.background_color = BG

# Scripts write plain text with a little markup; tex() turns it into LaTeX, so "request_id" keeps its underscore.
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


def ev(kind, data, color):
    """One server-sent event as the client sees it: two short lines of text in a card."""
    body = VGroup(T(f"<tt>event: {kind}</tt>", 24, color), T(f"<tt>data: {data}</tt>", 24, INK)).arrange(DOWN, buff=0.1, aligned_edge=LEFT)
    box = RoundedRectangle(corner_radius=0.12, width=body.width + 0.45, height=body.height + 0.3, stroke_color=color,
                           stroke_width=2.5, fill_color=color, fill_opacity=0.1)
    return VGroup(box, body).arrange(ORIGIN)


class NoSecondStatus(Scene):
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
        bk = lambda a, b, c=DIM: Arrow(b.get_left(), a.get_right(), buff=0.12, stroke_width=4, color=c, max_tip_length_to_length_ratio=0.25)

        # 1 · The question
        s = "ask"; self.title(1, "The question")
        cl, api = node("client", GOLD, w=2.2), node("payment API", BLUE, w=2.9)
        VGroup(cl, api).arrange(RIGHT, buff=2.4).shift(UP * 1.9)
        rq = Arrow(cl.get_right() + UP * 0.2, api.get_left() + UP * 0.2, buff=0.12, stroke_width=4, color=DIM, max_tip_length_to_length_ratio=0.12)
        rs = Arrow(api.get_left() + DOWN * 0.2, cl.get_right() + DOWN * 0.2, buff=0.12, stroke_width=4, color=RED, max_tip_length_to_length_ratio=0.12)
        st = T("status: 500", 30, RED).next_to(VGroup(cl, api), DOWN, buff=0.45)
        kn = T("the client reads the status, and it knows", 28, GREEN).next_to(st, DOWN, buff=0.3)
        self.go(s, 0, FadeIn(cl), FadeIn(api), GrowArrow(rq), rt=0.6)
        self.travel([rq], GOLD, 0.6)
        self.wait(0.8); self.play(GrowArrow(rs), run_time=0.4); self.travel([rs], RED, 0.6)
        self.play(FadeIn(st), run_time=0.4)
        self.wait(1.0); self.play(FadeIn(kn), run_time=0.4)
        bot = T("Now the bot streams its answer, word by word.", 30, VIOLET).next_to(kn, DOWN, buff=0.7)
        q = T("What status does the client get when the model fails halfway?", 32, GOLD).to_edge(DOWN, buff=0.6)
        self.go(s, 1, FadeIn(bot), rt=0.5)
        self.wait(1.6); self.play(Write(q), run_time=1.0)
        self.close(s)

        # 2 · Make a guess
        s = "predict"; self.title(2, "Make a guess")
        hd = T("The model fails after ten words.", 34, RED).to_edge(UP, buff=1.1)
        words = VGroup(*[RoundedRectangle(corner_radius=0.06, width=0.5, height=0.42, stroke_color=VIOLET, stroke_width=3,
                                          fill_color=VIOLET, fill_opacity=0.3) for _ in range(10)]).arrange(RIGHT, buff=0.1)
        bang = T("×", 48, RED).next_to(words, RIGHT, buff=0.3)
        VGroup(words, bang).move_to(UP * 1.0)
        opts = VGroup(node("a 500", RED, w=2.2), node("a 200", GREEN, w=2.2), node("no status", DIM, w=2.6)).arrange(RIGHT, buff=0.8)
        opts.next_to(VGroup(words, bang), DOWN, buff=0.9)
        self.go(s, 0, Write(hd), rt=0.7)
        self.play(FadeIn(words, lag_ratio=0.15), run_time=1.0)
        self.play(FadeIn(bang), run_time=0.3)
        self.wait(0.6)
        for o in opts:
            self.play(FadeIn(o, shift=UP * 0.2), run_time=0.35)
            self.wait(0.35)
        hold = T("Hold that guess.", 32, GOLD).to_edge(DOWN, buff=0.8)
        self.go(s, 1, FadeIn(hold), rt=0.5)
        self.close(s)

        # 3 · One good stream
        s = "stream"; self.title(3, "One good stream")
        cu, ap, md = node("customer", GOLD, w=2.4), node("app", BLUE, w=1.8), node("model", BLUE, w=2.0)
        VGroup(cu, ap, md).arrange(RIGHT, buff=2.0).shift(UP * 2.2)
        c1, c2 = ch(cu, ap), ch(ap, md)
        self.go(s, 0, FadeIn(cu), FadeIn(ap), FadeIn(md), GrowArrow(c1), GrowArrow(c2), rt=0.6)
        self.travel([c1], GOLD, 0.6); self.travel([c2], GOLD, 0.5)
        e0 = ev("start", "{}", BLUE)
        e1, e2, e3 = ev("token", "AutoPay", VIOLET), ev("token", "runs", VIOLET), ev("token", "on", VIOLET)
        dn = ev("done", "{}", GREEN)
        col = VGroup(e0, e1, e2, e3, dn).arrange(RIGHT, buff=0.25).scale(0.95).move_to(DOWN * 0.15)
        s200 = T("<b>200</b> goes out with the first byte", 28, GREEN).next_to(e0, UP, buff=0.35).align_to(e0, LEFT)
        self.wait(1.6); self.play(FadeIn(e0, shift=DOWN * 0.2), run_time=0.5)
        self.play(FadeIn(s200), Indicate(e0, color=GREEN), run_time=0.7)
        self.go(s, 1, FadeIn(e1, shift=DOWN * 0.2), rt=0.4)
        self.wait(0.9); self.play(FadeIn(e2, shift=DOWN * 0.2), run_time=0.4)
        self.wait(0.3); self.play(FadeIn(e3, shift=DOWN * 0.2), run_time=0.4)
        one = T("a few lines of text each, on one open response", 28, INK).next_to(col, DOWN, buff=0.7)
        self.go(s, 2, FadeIn(one), rt=0.5)
        self.wait(2.0); self.play(FadeIn(dn, shift=DOWN * 0.2), run_time=0.5)
        self.play(Indicate(dn, color=GREEN), run_time=0.7)
        self.close(s)

        # 4 · Live on the radio
        s = "radio"; self.title(4, "Live on the radio")
        mc, st, ls = node("commentator", GOLD, w=2.8), node("station", BLUE, w=2.2), node("listener", GREEN, w=2.3)
        VGroup(mc, st, ls).arrange(RIGHT, buff=1.6).shift(UP * 2.0)
        r1, r2 = ch(mc, st), ch(st, ls)
        self.go(s, 0, FadeIn(mc), FadeIn(st), FadeIn(ls), GrowArrow(r1), GrowArrow(r2), rt=0.6)
        self.travel([r1, r2], GOLD, 0.7); self.travel([r1, r2], GOLD, 0.7)
        maps = VGroup(T("the commentary = the token stream", 28, VIOLET),
                      T("the words already heard = the tokens already sent", 28, VIOLET)).arrange(DOWN, buff=0.25).move_to(UP * 0.2)
        self.go(s, 1, rt=0)
        self.wait(1.2); self.play(FadeIn(maps[0]), run_time=0.4)
        self.wait(1.8); self.play(FadeIn(maps[1]), run_time=0.4)
        cut = Cross(r2, stroke_color=RED, stroke_width=5).scale(0.6)
        nb = T("no take-back", 30, RED)
        lost = T("“We lost the signal.”", 30, GOLD)
        VGroup(nb, lost).arrange(RIGHT, buff=1.2).next_to(maps, DOWN, buff=0.8)
        self.go(s, 2, Create(cut), rt=0.5)
        self.wait(1.4); self.play(FadeIn(nb), run_time=0.4)
        self.wait(2.4); self.play(FadeOut(cut), FadeIn(lost), run_time=0.5)
        self.close(s)

        # 5 · A five hundred, too late
        s = "late"; self.title(5, "A five hundred, too late")
        cl, ap, md = node("client", GOLD, w=2.2), node("app", BLUE, w=1.8), node("model", BLUE, w=2.0)
        VGroup(cl, ap, md).arrange(RIGHT, buff=2.0).shift(UP * 2.2)
        a1, a2 = bk(cl, ap), bk(ap, md, RED)
        words = VGroup(*[RoundedRectangle(corner_radius=0.06, width=0.4, height=0.36, stroke_color=VIOLET, stroke_width=3,
                                          fill_color=VIOLET, fill_opacity=0.3) for _ in range(10)]).arrange(RIGHT, buff=0.08)
        held = VGroup(T("200", 34, GREEN), words).arrange(RIGHT, buff=0.35).next_to(cl, DOWN, buff=0.6).align_to(cl, LEFT)
        ov = T("error: overloaded", 28, RED).next_to(md, DOWN, buff=0.35)
        f5 = T("the team returns a 500", 28, RED).next_to(ov, DOWN, buff=0.9).align_to(ov, RIGHT)
        self.go(s, 0, FadeIn(cl), FadeIn(ap), FadeIn(md), GrowArrow(a1), rt=0.6)
        self.play(FadeIn(held[0]), FadeIn(words, lag_ratio=0.1), run_time=1.0)
        self.play(GrowArrow(a2), FadeIn(ov), run_time=0.5); self.travel([a2], RED, 0.6)
        self.wait(1.2); self.play(FadeIn(f5), run_time=0.4)
        hh = T("the client holds a 200, and half an answer", 28, GOLD).to_edge(DOWN, buff=1.8)
        self.go(s, 1, Indicate(held[0], color=GREEN), rt=0.7)
        self.wait(1.8); self.play(FadeIn(hh), run_time=0.4)
        lg = node("access log:  200  success", DIM, w=5.0, h=0.8, size=28).to_edge(DOWN, buff=0.6)
        never = VGroup(Line(f5.get_left(), f5.get_right(), stroke_width=3, color=RED),
                       T("it never arrives", 26, RED).next_to(f5, DOWN, buff=0.25).align_to(f5, RIGHT))
        self.go(s, 2, FadeIn(lg), rt=0.5)
        self.wait(1.8); self.play(Create(never[0]), FadeIn(never[1]), run_time=0.5)
        self.close(s)

        # 6 · Errors as events
        s = "events"; self.title(6, "Errors as events")
        tk = VGroup(ev("token", "AutoPay", VIOLET), ev("token", "runs", VIOLET), ev("token", "on", VIOLET))
        er = ev("error", "overloaded, request_id: r-71", RED)
        row = VGroup(*tk, er).arrange(RIGHT, buff=0.25).scale(0.9).move_to(UP * 1.7)
        nm = T("an in-band error", 36, GOLD).next_to(row, DOWN, buff=0.5)
        self.go(s, 0, FadeIn(tk, lag_ratio=0.2), rt=0.8)
        self.wait(0.6); self.play(FadeIn(er, shift=DOWN * 0.2), run_time=0.5)
        self.wait(2.0); self.play(Write(nm), run_time=0.8)
        dn = ev("done", "{}", GREEN).next_to(nm, DOWN, buff=0.5)
        good = T("every good stream ends with done", 28, GREEN).next_to(dn, RIGHT, buff=0.4)
        VGroup(dn, good).move_to(DOWN * 0.6)
        self.go(s, 1, FadeIn(dn), FadeIn(good), rt=0.5)
        rule = T("neither done nor error = a failure", 32, RED).to_edge(DOWN, buff=0.8)
        sil = T("a listener notices silence; a program does not", 28, INK).next_to(rule, UP, buff=0.4)
        self.go(s, 2, rt=0)
        self.wait(2.0); self.play(FadeIn(sil), run_time=0.4)
        self.wait(2.6); self.play(FadeIn(rule), run_time=0.5)
        self.close(s)

        # 7 · Two more rules
        s = "guard"; self.title(7, "Two more rules")
        rq, ck, sm = node("request", GOLD, w=2.2), node("checks (a dependency)", GREEN, w=3.8), node("first event", BLUE, w=2.6)
        VGroup(rq, ck, sm).arrange(RIGHT, buff=1.0).shift(UP * 1.9)
        g1, g2 = ch(rq, ck), ch(ck, sm)
        ref = T("refuse here, while a 400 can still go out", 28, GREEN).next_to(VGroup(rq, ck, sm), DOWN, buff=0.45)
        self.go(s, 0, FadeIn(rq), FadeIn(ck), GrowArrow(g1), rt=0.6)
        self.travel([g1], GOLD, 0.5)
        self.wait(1.6); self.play(FadeIn(sm), GrowArrow(g2), run_time=0.5)
        self.wait(0.4); self.play(FadeIn(ref), run_time=0.4)
        qk = T("Quarkus: exception mappers do not run on a stream", 28, RED).move_to(DOWN * 0.9)
        rc = T("recover inside the stream, and send an error item", 28, GREEN).next_to(qk, DOWN, buff=0.35)
        self.go(s, 1, FadeIn(qk), rt=0.5)
        self.wait(3.2); self.play(FadeIn(rc), run_time=0.5)
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        q = T("What status does the client get when the model fails halfway?", 32).to_edge(UP, buff=1.2)
        a = T("A 200, and nothing more.", 34, GREEN).next_to(q, DOWN, buff=0.6)
        self.go(s, 0, Write(q), rt=0.9)
        self.wait(3.4); self.play(FadeIn(a), run_time=0.5)
        b = VGroup(T("1. Errors after the 200 travel as events.", 30, GOLD),
                   T("2. A stream without a done event is a failure.", 30, GOLD)).arrange(DOWN, buff=0.3, aligned_edge=LEFT).next_to(a, DOWN, buff=0.8)
        self.go(s, 1, FadeIn(b[0]), rt=0.5)
        self.wait(2.2); self.play(FadeIn(b[1]), run_time=0.5)
        nx = T("Next: retries, and one owner for them", 26, DIM).to_edge(DOWN, buff=0.4)
        self.go(s, 2, FadeIn(nx), rt=0.6)
        self.close(s)
