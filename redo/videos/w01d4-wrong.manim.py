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


class Wrong(Scene):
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
        # 1 · The bot says it does not know
        s = "ask"; self.title(1, "The assistant says it does not know")
        q = T("“I was charged twice. When do I get my money back?”", 36, GOLD).to_edge(UP, buff=1.3)
        self.go(s, 0, Write(q))
        bot = node("assistant:  “I do not know.”", RED, w=6.0, h=0.9, size=32).next_to(q, DOWN, buff=0.6)
        db = node("vector database:  refund doc is here", GREEN, w=7.4, h=0.8, size=28).next_to(bot, DOWN, buff=0.4)
        self.go(s, 1, FadeIn(bot)); self.wait(1.4); self.play(FadeIn(db), run_time=0.5)
        pr = T("prompt  +  “Be accurate.”", 32, VIOLET).next_to(db, DOWN, buff=0.6)
        same = T("same answer", 28, RED).next_to(pr, DOWN, buff=0.2)
        self.go(s, 2, FadeIn(pr)); self.wait(2.6); self.play(FadeIn(same), run_time=0.5)
        wh = T("So where is the fault?", 40, INK).to_edge(DOWN, buff=0.7)
        self.go(s, 3, Write(wh))
        self.close(s)

        # 2 · Read the ticket
        s = "ticket"; self.title(2, "Read the ticket")
        h = T("A restaurant. A dish comes out wrong.", 36, INK).to_edge(UP, buff=1.3)
        self.go(s, 0, Write(h))
        chain = VGroup(node("waiter", BLUE, w=2.3), node("ticket", GOLD, w=2.3), node("cook", GREEN, w=2.3)).arrange(RIGHT, buff=1.0).next_to(h, DOWN, buff=0.8)
        arr = VGroup(self.arrow(chain[0], chain[1]), self.arrow(chain[1], chain[2]))
        self.go(s, 1, FadeIn(chain), GrowArrow(arr[0]), GrowArrow(arr[1]), rt=1.0)
        rd = T("Before you blame the cook, read the ticket.", 30, GOLD).next_to(chain, DOWN, buff=0.4)
        self.play(FadeIn(rd), run_time=0.5)
        r = self.rows([("wrong ticket: the waiter made the mistake", RED), ("right ticket: look at the cook", GREEN)], 30, 0.2).next_to(rd, DOWN, buff=0.45)
        self.go(s, 2, FadeIn(r[0])); self.wait(2.0); self.play(FadeIn(r[1]), run_time=0.5)
        mp = VGroup(T("search", 26, BLUE), T("chunks in the prompt", 26, GOLD), T("model", 26, GREEN))
        for m, c in zip(mp, chain):
            m.next_to(c, UP, buff=0.2)
        self.go(s, 3, LaggedStart(*[FadeIn(m) for m in mp], lag_ratio=0.5), rt=1.4)
        pf = T("A perfect cook cannot fix a wrong ticket.", 34, VIOLET).to_edge(DOWN, buff=0.7)
        self.go(s, 4, Write(pf))
        self.close(s)

        # 3 · Break it on purpose
        s = "miss"; self.title(3, "Break it on purpose")
        h = T("Search scores, with top-k = 2", 34, INK).to_edge(UP, buff=1.3)
        data = [("late-fee rule", 0.62, DIM, "1st"), ("cutoff rule", 0.55, DIM, "2nd"), ("refund doc", 0.5, GREEN, "3rd")]
        labs, bars, vals = self.chart(data, 7.0, x0=-1.4, top=1.0, step=0.7, size=28)
        self.go(s, 0, Write(h), FadeIn(labs), LaggedStart(*[GrowFromEdge(b, LEFT) for b in bars], lag_ratio=0.3), FadeIn(vals), rt=1.4)
        cut = DashedLine(LEFT * 5.2, RIGHT * 4.2, color=RED).move_to([-0.5, (bars[1].get_y() + bars[2].get_y()) / 2, 0])
        dropped = T("dropped", 28, RED).next_to(vals[2], RIGHT, buff=0.3)
        self.wait(2.0); self.play(Create(cut), FadeIn(dropped), VGroup(labs[2], bars[2], vals[2]).animate.set_opacity(0.35), run_time=0.8)
        ans = T("model reads 2 rules:  “I do not know.”  or a guess", 30, RED).next_to(bars, DOWN, buff=0.7).set_x(0)
        self.go(s, 1, FadeIn(ans))
        acc = T("“Be accurate” cannot add a page that the model never sees.", 30, VIOLET).next_to(ans, DOWN, buff=0.4)
        self.go(s, 2, FadeIn(acc))
        most = T("Most bad RAG answers come from bad retrieval.", 34, GOLD).to_edge(DOWN, buff=0.7)
        self.go(s, 3, Write(most))
        self.close(s)

        # 4 · Five faults
        s = "five"; self.title(4, "Five faults")
        h = T("Five faults come back again and again.", 36, INK).to_edge(UP, buff=1.3)
        self.go(s, 0, Write(h))
        items = [("1 · the search misses the right chunk, so the model guesses", BLUE),
                 ("2 · a chunk loses its context:  “The fee is $25.”  Which fee?", GOLD),
                 ("3 · exact codes such as <tt>E-4012</tt> match poorly by meaning", VIOLET),
                 ("4 · the model ignores the chunks, and answers from memory", GREEN),
                 ("5 · retrieved text is untrusted: hidden instructions (Production)", RED)]
        r = self.rows(items, 30, 0.32).next_to(h, DOWN, buff=0.6)
        for k in range(5):
            self.go(s, k + 1, FadeIn(r[k], shift=RIGHT * 0.2), rt=0.6)
        self.close(s)

        # 5 · Make a guess
        s = "guess"; self.title(5, "Make a guess")
        q = T("“What does error code <tt>E-4012</tt> mean?”", 36, GOLD).to_edge(UP, buff=1.3)
        doc = node("doc for error code  <tt>E-4012</tt>", GREEN, w=8.4, h=0.8, size=28).next_to(q, DOWN, buff=0.5)
        self.go(s, 0, Write(q), FadeIn(doc), rt=1.0)
        g = T("Does search by meaning find it?  Pause, and make a guess.", 32, VIOLET).next_to(doc, DOWN, buff=0.5)
        self.go(s, 1, FadeIn(g))
        cols = VGroup(
            VGroup(T("by meaning", 30, BLUE), T("often misses", 30, RED), T("a code carries little meaning", 24, DIM)).arrange(DOWN, buff=0.2),
            VGroup(T("by keyword", 30, GOLD), T("finds it", 30, GREEN), T("it matches the exact string", 24, DIM)).arrange(DOWN, buff=0.2),
        ).arrange(RIGHT, buff=1.6).next_to(g, DOWN, buff=0.6)
        self.go(s, 2, FadeIn(cols[0])); self.wait(2.2); self.play(FadeIn(cols[1]), run_time=0.5)
        self.close(s)

        # 6 · The debug order
        s = "order"; self.title(6, "The debug order")
        h = T("Debug in this order", 40, INK).to_edge(UP, buff=1.3)
        self.go(s, 0, Write(h))
        st = node("1 · print the chunks for the question", GOLD, w=7.4, h=0.8, size=30).next_to(h, DOWN, buff=0.6)
        ask = T("Is the right chunk there?", 30, INK).next_to(st, DOWN, buff=0.35)
        self.go(s, 1, FadeIn(st), FadeIn(ask), rt=0.8)
        no = VGroup(T("absent", 30, RED), T("fix the search or the chunking", 28, INK)).arrange(DOWN, buff=0.15)
        yes = VGroup(T("there", 30, GREEN), T("fix the prompt", 28, INK)).arrange(DOWN, buff=0.15)
        br = VGroup(no, yes).arrange(RIGHT, buff=2.4).next_to(ask, DOWN, buff=1.0)
        a1 = Arrow(ask.get_bottom() + DOWN * 0.08, no.get_top() + UP * 0.14, buff=0, color=RED, stroke_width=3)
        a2 = Arrow(ask.get_bottom() + DOWN * 0.08, yes.get_top() + UP * 0.14, buff=0, color=GREEN, stroke_width=3)
        self.go(s, 2, GrowArrow(a1), FadeIn(no), rt=0.6); self.wait(1.6); self.play(GrowArrow(a2), FadeIn(yes), run_time=0.6)
        kw = T("Read the ticket before you blame the cook.", 34, VIOLET).to_edge(DOWN, buff=0.7)
        self.go(s, 3, Write(kw))
        self.close(s)

        # 7 · The fixes
        s = "fixes"; self.title(7, "The fixes")
        h = T("The fixes are known, and measured", 36, INK).to_edge(UP, buff=1.3)
        self.go(s, 0, Write(h))
        data = [("context line on each chunk", 0.35, GREEN, "35% fewer"), ("plus keyword search", 0.49, GOLD, "49% fewer")]
        labs, bars, vals = self.chart(data, 9.0, x0=-0.6, top=0.9, step=0.8, size=28)
        src = T("retrieval failures, measured by Anthropic", 24, DIM).next_to(bars, UP, buff=0.35).align_to(bars, LEFT)
        self.go(s, 1, FadeIn(src), FadeIn(labs[0]), GrowFromEdge(bars[0], LEFT), FadeIn(vals[0]), rt=1.0)
        w6 = T("A later lesson on hybrid search builds both.", 28, DIM).next_to(bars, DOWN, buff=0.45).align_to(bars, LEFT)
        self.go(s, 2, FadeIn(labs[1]), GrowFromEdge(bars[1], LEFT), FadeIn(vals[1]), rt=1.0)
        self.play(FadeIn(w6), run_time=0.5)
        rule = T("Answer only from the chunks, or say “I do not know”.", 32, GREEN).to_edge(DOWN, buff=0.7)
        self.go(s, 3, Write(rule))
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        h = T("Why did “Be accurate” change nothing?", 36, INK).to_edge(UP, buff=1.3)
        a = T("The right page never reached the prompt.", 32, GOLD).next_to(h, DOWN, buff=0.4)
        self.go(s, 0, Write(h)); self.wait(2.0); self.play(FadeIn(a), run_time=0.5)
        m = T("Most bad RAG answers start in the search.", 36, VIOLET).next_to(a, DOWN, buff=0.7)
        self.go(s, 1, Write(m))
        code = T("<tt>print(chunks)</tt>   where your code builds the prompt", 30, GREEN).next_to(m, DOWN, buff=0.6)
        self.go(s, 2, FadeIn(code))
        nx = T("Next, in “Agents in one picture”: the model asks your code to act.", 28, DIM).to_edge(DOWN, buff=0.6)
        self.go(s, 3, FadeIn(nx))
        self.close(s)
