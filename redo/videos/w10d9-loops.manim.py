"""3Blue1Brown-style twin of "Three loops, and the check that never reports" (w10d9-loops), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
render: TIMELINE=.../w10d9-loops.timeline.json manim -r 2560,1440 --fps 30 w10d9-loops.manim.py ThreeLoops"""
import json, os
from manim import *

TL = json.load(open(os.environ["TIMELINE"]))
SC = {s["id"]: s for s in TL["scenes"]}
BG, INK, DIM = "#0f1013", "#ece6da", "#6b6f7a"
BLUE, GREEN, RED, GOLD, VIOLET = "#58c4dd", "#83c167", "#fc6255", "#f0c674", "#b294f0"
config.background_color = BG

# Scripts write plain text with a little markup; tex() turns it into LaTeX, so "paths-filter" and "outputs.ai" stay as typed.
# code() marks straight quotes, so a listing shows 'llm.py' with typewriter quotes, never curly ones.
TEX_ESC = {"\\": r"\textbackslash{}", "&": r"\&", "%": r"\%", "$": r"\$", "#": r"\#", "_": r"\_",
           "{": r"\{", "}": r"\}", "~": r"\textasciitilde{}", "^": r"\textasciicircum{}"}
TEX_SUB = [("<b>", r"\textbf{"), ("</b>", "}"), ("<i>", r"\emph{"), ("</i>", "}"), ("<tt>", r"\texttt{"), ("</tt>", "}"),
           ("“", "``"), ("”", "''"), ("’", "'"), ("→", r"$\rightarrow$"), ("←", r"$\leftarrow$"), ("×", r"$\times$"),
           ("…", r"\dots{}"), ("    ", r"\quad "), ("\x01", r"\textquotesingle{}")]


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


def code(lines, size=26):
    """A short listing: numbered lines in typewriter text, left-aligned."""
    rows = VGroup(*[VGroup(T(f"{i + 1}", size, DIM), T("<tt>" + ln.replace("'", "\x01") + "</tt>", size, INK)).arrange(RIGHT, buff=0.35)
                    for i, ln in enumerate(lines)]).arrange(DOWN, buff=0.28, aligned_edge=LEFT)
    box = RoundedRectangle(corner_radius=0.15, width=rows.width + 0.8, height=rows.height + 0.6, stroke_color=DIM,
                           stroke_width=2, fill_color="#16181d", fill_opacity=1)
    return VGroup(box, rows).arrange(ORIGIN)


class ThreeLoops(Scene):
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
        pr = VGroup(node("pull request", GOLD), T("→", 34, DIM), node("the tests", GREEN)).arrange(RIGHT, buff=0.35)
        mg = VGroup(node("merge", BLUE), T("→", 34, DIM), node("out in stages", GREEN, w=2.8)).arrange(RIGHT, buff=0.35)
        have = VGroup(pr, mg).arrange(DOWN, buff=0.45, aligned_edge=LEFT).shift(UP * 1.5)
        self.go(s, 0, FadeIn(pr, shift=RIGHT * 0.2), rt=0.6)
        self.wait(2.2); self.play(FadeIn(mg, shift=RIGHT * 0.2), run_time=0.6)
        diff = code(["  You answer billing questions.", "+ Keep each answer short."], 26).next_to(have, DOWN, buff=0.55)
        ok = T("unit tests: all pass", 30, GREEN).next_to(diff, DOWN, buff=0.35)
        self.go(s, 1, FadeIn(diff), rt=0.6)
        self.wait(2.0); self.play(FadeIn(ok), run_time=0.4)
        q = T("Is the change safe to merge?", 34, GOLD).to_edge(DOWN, buff=0.55)
        self.wait(1.6); self.play(Write(q), run_time=0.9)
        self.close(s)

        # 2 · Tests that never see the prompt
        s = "pain"; self.title(2, "Tests that never see the prompt")
        fake = VGroup(node("unit tests", GOLD, w=2.6), T("→", 34, DIM), node("a fake model", DIM, w=2.8)).arrange(RIGHT, buff=0.35)
        never = T("the prompt never reaches a real model", 28, RED).next_to(fake, DOWN, buff=0.3)
        real = VGroup(node("a real eval", VIOLET, w=2.6), T("→", 34, DIM), T("minutes, and a paid judge", 30, VIOLET)).arrange(RIGHT, buff=0.35)
        top = VGroup(VGroup(fake, never).arrange(DOWN, buff=0.3), real).arrange(DOWN, buff=0.6).shift(UP * 1.2)
        self.go(s, 0, FadeIn(fake), rt=0.6)
        self.wait(1.4); self.play(FadeIn(never), run_time=0.5)
        self.wait(1.4); self.play(FadeIn(real), run_time=0.6)
        pushes = VGroup(*[VGroup(Dot(radius=0.13, color=RED if i == 4 else GOLD), T("$", 26, GOLD)).arrange(DOWN, buff=0.12) for i in range(5)])
        pushes.arrange(RIGHT, buff=0.6).next_to(top, DOWN, buff=0.55)
        pay = T("every push pays, even a typo fix", 28, RED).next_to(pushes, DOWN, buff=0.25)
        self.go(s, 1, LaggedStart(*[FadeIn(p) for p in pushes], lag_ratio=0.4), rt=1.8)
        self.play(FadeIn(pay), run_time=0.4)
        wish = T("Run the slow check only when it can change the outcome.", 30, GOLD).to_edge(DOWN, buff=0.5)
        self.wait(1.4); self.play(Write(wish), run_time=1.0)
        self.close(s)

        # 3 · Three loops
        s = "loops"; self.title(3, "Three loops")
        rows = [("every pull request", "fast checks: a fake model, no key", GOLD),
                ("an AI file changed", "smoke eval: a local model", GREEN),
                ("every merge", "build, deploy, test the image", BLUE),
                ("every night", "full suite: the paid judge", VIOLET)]
        R = VGroup(*[VGroup(T(a, 30, c), T("→", 30, DIM), T(b, 30, INK)).arrange(RIGHT, buff=0.35) for a, b, c in rows])
        R.arrange(DOWN, buff=0.55, aligned_edge=LEFT).move_to(ORIGIN)
        for r in R:
            r[1].move_to([R.get_left()[0] + 4.3, r.get_center()[1], 0]); r[2].next_to(r[1], RIGHT, buff=0.35)
        R.move_to(ORIGIN)
        self.go(s, 0, FadeIn(R[0], shift=RIGHT * 0.2), rt=0.6)
        self.go(s, 1, FadeIn(R[1], shift=RIGHT * 0.2), rt=0.6)
        self.go(s, 2, FadeIn(R[2], shift=RIGHT * 0.2), rt=0.6)
        self.wait(2.6); self.play(FadeIn(R[3], shift=RIGHT * 0.2), run_time=0.6)
        self.close(s)

        # 4 · Checks on a car
        s = "car"; self.title(4, "Checks on a car")
        car = [("every trip", "a glance at fuel and lights"), ("new tyres", "a mechanic checks the alignment"), ("once a year", "a full inspection")]
        cols = [GOLD, GREEN, VIOLET]
        L4 = VGroup(*[VGroup(T(a, 28, c), T(b, 26, INK)).arrange(DOWN, buff=0.12, aligned_edge=LEFT) for (a, b), c in zip(car, cols)])
        L4.arrange(DOWN, buff=0.5, aligned_edge=LEFT).to_edge(LEFT, buff=1.0).shift(UP * 0.6)
        self.go(s, 0, FadeIn(L4[0]), rt=0.5)
        self.wait(2.4); self.play(FadeIn(L4[1]), run_time=0.5)
        self.wait(2.6); self.play(FadeIn(L4[2]), run_time=0.5)
        maps = ["fast checks, every pull request", "smoke eval, after an AI change", "the nightly run"]
        M4 = VGroup(*[T("= " + m, 28, c).move_to([3.4, r.get_center()[1], 0]) for m, c, r in zip(maps, cols, L4)])
        self.go(s, 1, FadeIn(M4[0]), rt=0.5)
        self.wait(2.6); self.play(FadeIn(M4[1]), run_time=0.5)
        self.wait(2.6); self.play(FadeIn(M4[2]), run_time=0.5)
        br = VGroup(T("a parked car stays the same", 28, INK), T("a hosted model can drift, under the same name", 28, RED),
                    T("so the nightly run happens, even with no new code", 28, GOLD)).arrange(DOWN, buff=0.2).to_edge(DOWN, buff=0.45)
        self.go(s, 2, FadeIn(br[0]), rt=0.5)
        self.wait(2.0); self.play(FadeIn(br[1]), run_time=0.5)
        self.wait(2.6); self.play(FadeIn(br[2]), run_time=0.5)
        self.close(s)

        # 5 · Make a guess
        s = "predict"; self.title(5, "Make a guess")
        hd = T("the obvious answer: a path filter on the whole workflow", 28, GOLD).to_edge(UP, buff=1.05)
        wf = code(["on:", "  pull_request:", "    paths: ['llm.py', 'rag/**', 'prompts/**']"], 26).next_to(hd, DOWN, buff=0.4)
        self.go(s, 0, FadeIn(hd), rt=0.6)
        self.wait(1.6); self.play(FadeIn(wf), run_time=0.6)
        need = T("main requires the <tt>evals</tt> check before a merge", 28, INK).next_to(wf, DOWN, buff=0.5)
        edit = T("this pull request edits only <tt>README.md</tt>", 28, BLUE).next_to(need, DOWN, buff=0.25)
        self.go(s, 1, FadeIn(need), rt=0.5)
        self.wait(1.8); self.play(FadeIn(edit), run_time=0.5)
        g = T("Pause and guess: what happens?", 32, GOLD).to_edge(DOWN, buff=0.55)
        self.wait(1.2); self.play(Write(g), run_time=0.8)
        self.close(s)

        # 6 · A check that never reports
        s = "break"; self.title(6, "A check that never reports")
        ch = VGroup(node("workflow: never starts", DIM, w=4.0), T("→", 34, DIM), node("check: no report", DIM, w=3.4)).arrange(RIGHT, buff=0.35).shift(UP * 1.2)
        self.go(s, 0, FadeIn(ch[0]), rt=0.5)
        self.wait(1.0); self.play(FadeIn(ch[1]), FadeIn(ch[2]), run_time=0.5)
        gh = VGroup(T("required: <tt>evals</tt>", 30, INK), T("Pending", 34, GOLD)).arrange(RIGHT, buff=0.5).next_to(ch, DOWN, buff=0.8)
        blk = T("Merge blocked, for a README edit.", 34, RED).next_to(gh, DOWN, buff=0.6)
        self.go(s, 1, FadeIn(gh[0]), rt=0.5)
        self.wait(1.2); self.play(FadeIn(gh[1]), run_time=0.4)
        self.play(Indicate(gh[1], color=GOLD), run_time=1.0)
        self.wait(1.0); self.play(FadeIn(blk), run_time=0.5)
        self.close(s)

        # 7 · Filter the job
        s = "fix"; self.title(7, "Filter the job")
        hd = T("filter the job, never the workflow", 30, GREEN).to_edge(UP, buff=1.05)
        job = code(["changes:", "  - uses: dorny/paths-filter@v4", "    # ai: llm.py, rag/**, prompts/**, uv.lock", "evals:",
                    "  needs: [test, changes]", "  if: needs.changes.outputs.ai == 'true'"], 24).next_to(hd, DOWN, buff=0.35)
        self.go(s, 0, FadeIn(hd), rt=0.5)
        self.wait(1.6); self.play(FadeIn(job[0]), FadeIn(job[1][:3]), run_time=0.7)
        res = VGroup(T("<tt>ai</tt> is false", 28, INK), T("→", 28, DIM), T("<tt>evals</tt>: skipped", 28, GOLD), T("→", 28, DIM),
                     T("success", 30, GREEN)).arrange(RIGHT, buff=0.3).to_edge(DOWN, buff=1.2)
        go = T("the merge goes through", 30, GREEN).next_to(res, DOWN, buff=0.3)
        self.go(s, 1, FadeIn(job[1][3:]), rt=0.6)
        self.wait(1.2); self.play(LaggedStart(*[FadeIn(r) for r in res], lag_ratio=0.35), run_time=1.6)
        self.wait(1.4); self.play(FadeIn(go), run_time=0.5)
        self.close(s)

        # 8 · Two rules
        s = "guard"; self.title(8, "Two rules")
        a1 = T("Fake the model in every unit test.", 32, GREEN)
        a2 = T("The fast loop stays free: no key, no cost.", 28, GOLD)
        b1 = T("The lock file counts as an AI file.", 32, GREEN)
        b2 = T("A new SDK version can change how the bot behaves.", 28, RED)
        g = VGroup(VGroup(a1, a2).arrange(DOWN, buff=0.25), VGroup(b1, b2).arrange(DOWN, buff=0.25)).arrange(DOWN, buff=0.9)
        self.go(s, 0, FadeIn(a1), rt=0.6)
        self.wait(2.0); self.play(FadeIn(a2), run_time=0.5)
        self.go(s, 1, FadeIn(b1), rt=0.6)
        self.wait(2.2); self.play(FadeIn(b2), run_time=0.5)
        self.close(s)

        # 9 · The moral
        s = "moral"; self.title(9, "The moral")
        q = T("Is a one-line prompt change safe to merge?", 34, INK).shift(UP * 2.2)
        a = T("Only after a smoke eval says so.", 32, GREEN).next_to(q, DOWN, buff=0.6)
        b = VGroup(T("cheap checks: often", 30, GOLD), T("paid checks: rarely", 30, VIOLET), T("the filter: on the job", 30, GREEN)).arrange(DOWN, buff=0.25)
        b.next_to(a, DOWN, buff=0.55)
        n = T("Next: the eval gate, compared with main", 28, GOLD).to_edge(DOWN, buff=0.7)
        self.go(s, 0, Write(q), rt=1.0)
        self.wait(2.2); self.play(FadeIn(a), run_time=0.5)
        self.go(s, 1, FadeIn(b[0]), rt=0.4)
        self.wait(1.2); self.play(FadeIn(b[1]), run_time=0.4)
        self.wait(1.2); self.play(FadeIn(b[2]), run_time=0.4)
        self.go(s, 2, FadeIn(n), rt=0.5)
        self.close(s)
