"""3Blue1Brown-style twin of "How the page knows how an answer ended" (w10d8-events), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
render: TIMELINE=.../w10d8-events.timeline.json manim -r 2560,1440 --fps 30 w10d8-events.manim.py HowItEnded"""
import json, os
from manim import *

TL = json.load(open(os.environ["TIMELINE"]))
SC = {s["id"]: s for s in TL["scenes"]}
BG, INK, DIM = "#0f1013", "#ece6da", "#6b6f7a"
BLUE, GREEN, RED, GOLD, VIOLET = "#58c4dd", "#83c167", "#fc6255", "#f0c674", "#b294f0"
config.background_color = BG

# Scripts write plain text with a little markup; tex() turns it into LaTeX, so "trace_id" keeps its underscore.
TEX_ESC = {"\\": r"\textbackslash{}", "&": r"\&", "%": r"\%", "$": r"\$", "#": r"\#", "_": r"\_",
           "{": r"\{", "}": r"\}", "~": r"\textasciitilde{}", "^": r"\textasciicircum{}"}
TEX_SUB = [("<b>", r"\textbf{"), ("</b>", "}"), ("<i>", r"\emph{"), ("</i>", "}"), ("<tt>", r"\texttt{"), ("</tt>", "}"),
           ("“", "``"), ("”", "''"), ("’", "'"), ("→", r"$\rightarrow$"), ("←", r"$\leftarrow$"), ("×", r"$\times$"),
           ("…", r"\dots{}"), ("    ", r"\quad ")]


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
    """One server-sent event as the page sees it: two short lines of text in a card."""
    body = VGroup(T(f"<tt>event: {kind}</tt>", 24, color), T(f"<tt>data: {data}</tt>", 22, INK)).arrange(DOWN, buff=0.1, aligned_edge=LEFT)
    box = RoundedRectangle(corner_radius=0.12, width=body.width + 0.45, height=body.height + 0.3, stroke_color=color,
                           stroke_width=2.5, fill_color=color, fill_opacity=0.1)
    return VGroup(box, body).arrange(ORIGIN)


def words(n, color=VIOLET):
    """n small word boxes in a row: an answer as it streams."""
    return VGroup(*[RoundedRectangle(corner_radius=0.06, width=0.46, height=0.36, stroke_color=color, stroke_width=2.5,
                                     fill_color=color, fill_opacity=0.3) for _ in range(n)]).arrange(RIGHT, buff=0.09)


def code(lines, size=26):
    """A short listing: numbered lines in typewriter text, left-aligned."""
    rows = VGroup(*[VGroup(T(f"{i + 1}", size, DIM), T(f"<tt>{ln}</tt>", size, INK)).arrange(RIGHT, buff=0.35)
                    for i, ln in enumerate(lines)]).arrange(DOWN, buff=0.28, aligned_edge=LEFT)
    box = RoundedRectangle(corner_radius=0.15, width=rows.width + 0.8, height=rows.height + 0.6, stroke_color=DIM,
                           stroke_width=2, fill_color="#16181d", fill_opacity=1)
    return VGroup(box, rows).arrange(ORIGIN)


class HowItEnded(Scene):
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

    def construct(self):
        # 1 · The question
        s = "ask"; self.title(1, "The question")
        st = VGroup(node("declined", RED, w=2.6), node("failed", GOLD, w=2.6), node("pending", VIOLET, w=2.6)).arrange(RIGHT, buff=0.7)
        st.shift(UP * 1.9)
        own = T("each state gets its own look", 28, GREEN).next_to(st, DOWN, buff=0.4)
        self.go(s, 0, FadeIn(st[0], shift=UP * 0.2), rt=0.5)
        self.wait(0.5); self.play(FadeIn(st[1], shift=UP * 0.2), run_time=0.5)
        self.wait(0.5); self.play(FadeIn(st[2], shift=UP * 0.2), run_time=0.5)
        self.play(FadeIn(own), run_time=0.4)
        ans = words(9).move_to(DOWN * 0.7)
        lab = T("a chat page: the answer, word by word", 28, VIOLET).next_to(ans, UP, buff=0.35)
        self.go(s, 1, FadeIn(lab), rt=0.4)
        self.play(LaggedStart(*[FadeIn(w) for w in ans], lag_ratio=0.35), run_time=2.2)
        q = T("When the words stop, how did the answer end?", 32, GOLD).to_edge(DOWN, buff=0.7)
        self.play(Write(q), run_time=1.0)
        self.close(s)

        # 2 · Events with names
        s = "events"; self.title(2, "Events with names")
        plain = T("AutoPay runs 2 days …", 32, INK).shift(UP * 2.3)
        nost = T("a plain stream of words carries no state", 26, DIM).next_to(plain, DOWN, buff=0.25)
        self.go(s, 0, FadeIn(plain), rt=0.5)
        self.play(FadeIn(nost), run_time=0.4)
        r1 = VGroup(ev("start", '{"trace_id": "7e4a…"}', GREEN), ev("status", '"Searching the help docs"', GOLD),
                    ev("sources", "[1] [2] [3] [4]", GOLD)).arrange(RIGHT, buff=0.3).scale(0.9)
        r2 = VGroup(ev("token", '"AutoPay"', VIOLET), ev("token", '" runs"', VIOLET), ev("token", '" 2 days"', VIOLET),
                    T("…", 36, VIOLET), ev("done", "{…}", GREEN)).arrange(RIGHT, buff=0.25).scale(0.9)
        VGroup(r1, r2).arrange(DOWN, buff=0.45).move_to(DOWN * 0.45)
        self.go(s, 1, FadeOut(plain), FadeOut(nost), FadeIn(r1[0], shift=DOWN * 0.2), rt=0.5)
        self.wait(1.4); self.play(FadeIn(r1[1], shift=DOWN * 0.2), run_time=0.5)
        self.wait(2.4); self.play(FadeIn(r1[2], shift=DOWN * 0.2), run_time=0.5)
        self.go(s, 2, LaggedStart(*[FadeIn(m, shift=DOWN * 0.2) for m in r2[:4]], lag_ratio=0.4), rt=1.6)
        err = T("or <tt>event: error</tt>", 24, RED).next_to(r2[4], DOWN, buff=0.2)
        self.wait(0.8); self.play(FadeIn(r2[4], shift=DOWN * 0.2), FadeIn(err), run_time=0.5)
        verdict = VGroup(T("<tt>refused</tt>", 28, GREEN), T("<tt>cited</tt>", 28, GREEN), T("<tt>weak</tt>", 28, GREEN)).arrange(RIGHT, buff=0.7)
        verdict.to_edge(DOWN, buff=0.6)
        hd = T("the done event says how the answer ended:", 26, INK).next_to(verdict, UP, buff=0.25)
        self.go(s, 3, Indicate(r2[4], color=GREEN), FadeIn(hd), rt=0.8)
        self.play(LaggedStart(*[FadeIn(v) for v in verdict], lag_ratio=0.5), run_time=1.4)
        self.close(s)

        # 3 · A parcel you track
        s = "parcel"; self.title(3, "A parcel you track")
        hd = T("the tracking page: named updates", 30, GOLD).to_edge(UP, buff=1.05)
        self.go(s, 0, Write(hd), rt=0.8)
        spine = Line(UP * 1.4, DOWN * 1.0, color=DIM, stroke_width=3).shift(LEFT * 3.6)
        ups = ["picked up, tracking no. 7E4A", "out for delivery", "delivered, or sent back"]
        cols = [GREEN, GOLD, GREEN]
        dots = VGroup(*[Dot(spine.point_from_proportion(p), radius=0.12, color=c) for p, c in zip([0, 0.5, 1], cols)])
        labs = VGroup(*[T(u, 28, c).next_to(d, RIGHT, buff=0.35) for u, c, d in zip(ups, cols, dots)])
        self.go(s, 1, Create(spine), FadeIn(dots[0]), FadeIn(labs[0]), rt=0.6)
        self.wait(0.9); self.play(FadeIn(dots[1]), FadeIn(labs[1]), run_time=0.4)
        self.wait(0.9); self.play(FadeIn(dots[2]), FadeIn(labs[2]), run_time=0.4)
        maps = ["= the trace id", "= a status event", "= the done event"]
        mp = VGroup(*[T(m, 28, VIOLET).move_to([3.6, d.get_center()[1], 0]) for m, d in zip(maps, dots)])
        self.go(s, 2, FadeIn(mp[0]), rt=0.4)
        self.wait(1.4); self.play(FadeIn(mp[1]), run_time=0.4)
        self.wait(1.4); self.play(FadeIn(mp[2]), run_time=0.4)
        cross = Line(labs[2].get_left(), labs[2].get_right(), color=RED, stroke_width=4)
        bad = T("the updates stop: something went wrong", 28, RED).to_edge(DOWN, buff=1.35)
        same = T("a stream with no done event: the same", 28, GOLD).next_to(bad, DOWN, buff=0.25)
        self.go(s, 3, Create(cross), FadeOut(dots[2], scale=0.5), rt=0.6)
        self.play(FadeIn(bad), run_time=0.4)
        self.wait(2.0); self.play(FadeIn(same), run_time=0.4)
        one = VGroup(Square(0.6, color=GOLD, fill_opacity=0.25), T("a parcel: one piece", 26, GOLD)).arrange(RIGHT, buff=0.3)
        many = VGroup(words(10), T("an answer: many pieces", 26, VIOLET)).arrange(RIGHT, buff=0.3)
        VGroup(one, many).arrange(DOWN, buff=0.35, aligned_edge=LEFT).to_edge(DOWN, buff=0.55)
        self.go(s, 4, FadeOut(bad), FadeOut(same), FadeIn(one), rt=0.5)
        self.wait(1.4); self.play(LaggedStart(*[FadeIn(w) for w in many[0]], lag_ratio=0.3), FadeIn(many[1]), run_time=1.6)
        self.close(s)

        # 4 · Make a guess
        s = "predict"; self.title(4, "Make a guess")
        lst = code(["st.title(...)", "for turn in ss.turns: show(turn)", "question = st.chat_input(...)", "stream_turn(question)"]).shift(UP * 0.7)
        loop = CurvedArrow(lst.get_corner(DR) + LEFT * 0.1, lst.get_corner(UR) + LEFT * 0.1, angle=PI / 2, color=GOLD)
        rr = T("every click: the whole script, from the top", 28, GOLD).next_to(lst, DOWN, buff=0.4)
        self.go(s, 0, FadeIn(lst), rt=0.6)
        self.play(Create(loop), FadeIn(rr), run_time=0.8)
        self.play(Indicate(lst[1], color=GOLD), run_time=0.8)
        q = T("The customer presses stop halfway. What happens to the half answer?", 30, GOLD).to_edge(DOWN, buff=0.6)
        self.go(s, 1, Write(q), rt=1.2)
        self.close(s)

        # 5 · Save after the stream
        s = "break"; self.title(5, "Save after the stream")
        lst = code(["text = st.write_stream(text_only())", "ss.turns.append(turn)"]).shift(UP * 1.6)
        lab = T("the obvious page: stream first, then save", 26, DIM).next_to(lst, UP, buff=0.3)
        self.go(s, 0, FadeIn(lst), FadeIn(lab), rt=0.6)
        ans = words(5).move_to(DOWN * 0.4)
        self.play(LaggedStart(*[FadeIn(w) for w in ans], lag_ratio=0.4), run_time=1.6)
        stop = T("[stop]", 30, RED).next_to(ans, RIGHT, buff=0.4)
        never = T("never runs", 26, RED).next_to(lst[1][1], RIGHT, buff=0.4)
        self.go(s, 1, FadeIn(stop, scale=1.3), rt=0.4)
        self.play(lst[1][1].animate.set_opacity(0.35), FadeIn(never), run_time=0.6)
        gone = T("next click: the half answer vanishes", 28, RED).to_edge(DOWN, buff=1.1)
        lost = T("and the record is lost", 28, RED).next_to(gone, DOWN, buff=0.25)
        self.go(s, 2, FadeOut(ans, shift=DOWN * 0.3), FadeOut(stop), rt=0.7)
        self.play(FadeIn(gone), run_time=0.4)
        self.wait(1.4); self.play(FadeIn(lost), run_time=0.4)
        self.close(s)

        # 6 · Save first, then stream
        s = "fix"; self.title(6, "Save first, then stream")
        lst = code(['ss.turns.append(turn)    # state: "running"', "st.write_stream(text_only())"]).shift(UP * 1.6)
        self.go(s, 0, FadeIn(lst), rt=0.6)
        self.play(Indicate(lst[1][0], color=GREEN), run_time=0.8)
        ans = words(5).move_to(DOWN * 0.3 + LEFT * 1.2)
        self.play(LaggedStart(*[FadeIn(w) for w in ans], lag_ratio=0.4), run_time=1.4)
        stop = T("[stop]", 30, RED).next_to(ans, RIGHT, buff=0.4)
        self.go(s, 1, FadeIn(stop, scale=1.3), rt=0.4)
        nxt = T("next run: a turn still “running”", 26, GOLD).next_to(ans, DOWN, buff=0.45).align_to(ans, LEFT)
        note = T("Stopped. The answer above is incomplete.", 26, DIM).next_to(nxt, DOWN, buff=0.25).align_to(ans, LEFT)
        self.wait(1.2); self.play(FadeIn(nxt), run_time=0.4)
        self.wait(1.4); self.play(FadeOut(stop), FadeIn(note), run_time=0.5)
        chain = VGroup(T("stream closes", 26, VIOLET), T("→", 26, DIM), T("model stops", 26, VIOLET), T("→", 26, DIM),
                       T("trace: “stopped”", 26, VIOLET)).arrange(RIGHT, buff=0.25).to_edge(DOWN, buff=0.6)
        self.go(s, 2, LaggedStart(*[FadeIn(c) for c in chain], lag_ratio=0.35), rt=2.0)
        self.close(s)

        # 7 · Two rules
        s = "guard"; self.title(7, "Two rules")
        a1 = T("Keep every turn in <tt>st.session_state</tt>.", 32, GREEN)
        a2 = T("A plain variable is gone on the next click.", 28, RED)
        b1 = T("No done event means a failure.", 32, GREEN)
        b2 = T("Never show it as a finished answer.", 28, GOLD)
        g = VGroup(VGroup(a1, a2).arrange(DOWN, buff=0.25), VGroup(b1, b2).arrange(DOWN, buff=0.25)).arrange(DOWN, buff=0.9)
        self.go(s, 0, FadeIn(a1), rt=0.6)
        self.wait(2.0); self.play(FadeIn(a2), run_time=0.5)
        self.go(s, 1, FadeIn(b1), rt=0.6)
        self.wait(1.6); self.play(FadeIn(b2), run_time=0.5)
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        q = T("How does the page know how the answer ended?", 34, INK).shift(UP * 2.2)
        a = T("The server tells it: named events, and done at the end.", 30, GREEN).next_to(q, DOWN, buff=0.6)
        b = T("The page saves each turn before it streams.", 30, VIOLET).next_to(a, DOWN, buff=0.45)
        n = T("Next: four rules for an honest page", 28, GOLD).to_edge(DOWN, buff=0.8)
        self.go(s, 0, Write(q), rt=1.0)
        self.wait(2.6); self.play(FadeIn(a), run_time=0.5)
        self.go(s, 1, FadeIn(b), rt=0.5)
        self.go(s, 2, FadeIn(n), rt=0.5)
        self.close(s)
