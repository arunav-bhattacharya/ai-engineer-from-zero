"""3Blue1Brown-style twin of "How a tokenizer learns its pieces" (w02d1-bpe), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
render: TIMELINE=.../w02d1-bpe.timeline.json manim -r 2560,1440 --fps 30 w02d1-bpe.manim.py TokenizerBPE"""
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
           ("“", "``"), ("”", "''"), ("’", "'"), ("→", r"$\rightarrow$"), ("←", r"$\leftarrow$"), ("⇒", r"$\Rightarrow$"), ("    ", r"\quad "), ("␣", r"\textvisiblespace{}")]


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


def arrow(a, b, color=INK, buff=0.12):
    return Arrow(a.get_right(), b.get_left(), buff=buff, stroke_width=4, color=color, max_tip_length_to_length_ratio=0.12)


def tok(label, n=1, color=GOLD, unit=0.56):
    """One token as a box whose width is its number of bytes."""
    box = RoundedRectangle(corner_radius=0.1, width=unit * n - 0.06, height=0.62, stroke_color=color, stroke_width=3, fill_color=color, fill_opacity=0.14)
    return VGroup(box, T(f"<tt>{label}</tt>", 28)).arrange(ORIGIN)


def tokrow(toks):
    return VGroup(*[tok(l, n, VIOLET if n > 1 else GOLD) for l, n in toks]).arrange(RIGHT, buff=0.06)


ROUNDS = [[(c, 1) for c in "aaabdaaabac"],
          [("aa", 2), ("a", 1), ("b", 1), ("d", 1), ("aa", 2), ("a", 1), ("b", 1), ("a", 1), ("c", 1)],
          [("aaa", 3), ("b", 1), ("d", 1), ("aaa", 3), ("b", 1), ("a", 1), ("c", 1)],
          [("aaab", 4), ("d", 1), ("aaab", 4), ("a", 1), ("c", 1)]]


class TokenizerBPE(Scene):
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

    def travel(self, a, color=GOLD, rt=0.9):
        d = Dot(color=color, radius=0.1).move_to(a.get_start())
        self.add(d)
        self.play(MoveAlongPath(d, Line(a.get_start(), a.get_end())), run_time=rt)
        self.remove(d)

    def construct(self):
        # 1 · The question
        s = "ask"; self.title(1, "The question")
        bot, tk, model = node("Your bot", BLUE), node("Tokenizer", GREEN, w=2.6), node("The model", BLUE, w=2.6)
        VGroup(bot, tk, model).arrange(RIGHT, buff=1.2).shift(UP * 1.4)
        a1, a2 = arrow(bot, tk), arrow(tk, model)
        txt = T("“Pay your bill”", 34, GOLD).next_to(bot, DOWN, buff=0.5)
        self.go(s, 0, FadeIn(bot), FadeIn(tk), FadeIn(model), GrowArrow(a1), GrowArrow(a2), Write(txt))
        self.travel(a1)
        pieces = VGroup(tok("Pay", 3), tok("␣your", 5), tok("␣bill", 5)).arrange(RIGHT, buff=0.12)
        pieces.next_to(VGroup(tk, model), DOWN, buff=0.9)
        ids = VGroup(*[T(f"<tt>{i}</tt>", 30, VIOLET).next_to(p, DOWN, buff=0.25) for i, p in zip(["19197", "701", "4121"], pieces)])
        self.go(s, 1, FadeIn(pieces, shift=DOWN * 0.2))
        self.play(FadeIn(ids), run_time=0.6)
        note = T("IDs made up for this example", 24, DIM).next_to(ids, DOWN, buff=0.2)
        self.play(FadeIn(note), run_time=0.4)
        one = T('<tt>" bill"</tt>: 1 piece', 30, GREEN)
        three = T('<tt>" idempotency"</tt>: <tt>" id" "empot" "ency"</tt>', 30, GOLD)
        VGroup(one, three).arrange(DOWN, aligned_edge=LEFT, buff=0.25).to_edge(DOWN, buff=0.6)
        self.go(s, 2, FadeIn(one, shift=UP * 0.15))
        self.play(FadeIn(three, shift=UP * 0.15), run_time=0.6)
        q = T("Who decided the pieces?", 40).next_to(VGroup(bot, model), UP, buff=0.45)
        self.go(s, 3, Write(q))
        self.close(s)

        # 2 · How big is one unit?
        s = "size"; self.title(2, "How big is one unit?")
        q = T("How big is one unit?", 44).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(q))
        letters = tokrow([(c if c != " " else "␣", 1) for c in "Pay your bill"]).shift(UP * 0.2)
        tiny = T("one letter = one unit · vocabulary: tiny", 30, GREEN).next_to(letters, UP, buff=0.4)
        self.go(s, 1, LaggedStart(*[FadeIn(t, shift=UP * 0.1) for t in letters], lag_ratio=0.08), FadeIn(tiny), rt=1.2)
        long = T("13 tokens for 3 words: slow and expensive", 32, RED).next_to(letters, DOWN, buff=0.5)
        self.go(s, 2, Write(long))
        for t in letters[:8]:
            self.play(Indicate(t, color=GOLD, scale_factor=1.15), run_time=0.3)
        wish = T("The wish: short text, <i>and</i> a short list", 36, VIOLET).to_edge(DOWN, buff=0.8)
        self.go(s, 3, Write(wish))
        self.close(s)

        # 3 · The obvious fix
        s = "words"; self.title(3, "The obvious fix")
        hd = T("Every whole word = one unit", 40).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(hd))
        lst, model = node("Word list", VIOLET, w=2.6, h=1.6), node("The model", BLUE, w=2.6)
        VGroup(lst, model).arrange(RIGHT, buff=2.6).shift(UP * 0.1)
        a = DoubleArrow(lst.get_right(), model.get_left(), buff=0.12, stroke_width=4, color=INK, max_tip_length_to_length_ratio=0.08)
        self.go(s, 1, FadeIn(lst), FadeIn(model), GrowArrow(a))
        huge = T("vocabulary: huge · score every entry, every step", 30, RED).next_to(VGroup(lst, model), DOWN, buff=0.6)
        self.go(s, 2, lst[0].animate.scale(1.25).set_stroke(RED), Write(huge))
        rare = T("rare word: seen too seldom to learn", 30, GOLD).next_to(huge, DOWN, buff=0.3)
        self.go(s, 3, FadeIn(rare, shift=UP * 0.15))
        new = T('new name <tt>"Billora"</tt>: no entry', 32, RED).next_to(rare, DOWN, buff=0.3)
        self.go(s, 4, Write(new), Indicate(lst, color=RED))
        well = T("Well. Not much of a dictionary.", 32, DIM).to_edge(DOWN, buff=0.4)
        self.go(s, 5, FadeIn(well))
        self.close(s)

        # 4 · A box of toy bricks
        s = "bricks"; self.title(4, "A box of toy bricks")
        a1, a2 = tok("a", 1), tok("a", 1)
        pair = VGroup(a1, a2).arrange(RIGHT, buff=0.9).shift(UP * 1.4 + LEFT * 3)
        self.go(s, 0, FadeIn(pair))
        docs = node("finished models", BLUE, w=3.2).shift(UP * 1.4 + RIGHT * 2.6)
        self.go(s, 1, FadeIn(docs))
        merged = tok("aa", 2, VIOLET).move_to(pair)
        self.go(s, 2, a1.animate.next_to(a2, LEFT, buff=0.06))
        self.play(ReplacementTransform(VGroup(a1, a2), merged), run_time=0.6)
        rare = tokrow([("i", 1), ("d", 1), ("e", 1), ("m", 1)]).next_to(merged, DOWN, buff=0.5)
        self.go(s, 3, FadeIn(rare, shift=UP * 0.15))
        maps = [(r"finished models", r"training text"), (r"small bricks", r"256 byte values"), (r"big molded brick", r"a merged token"), (r"the whole box", r"the vocabulary")]
        table = VGroup(*[VGroup(T(x, 32, GOLD), T("→", 32, DIM), T(y, 32)) for x, y in maps])
        w = max(r[0].width for r in table)
        for r in table:
            r[1].next_to(r[0], RIGHT, buff=0.35 + w - r[0].width); r[2].next_to(r[1], RIGHT, buff=0.35)
        table.arrange(DOWN, aligned_edge=LEFT, buff=0.26).to_edge(DOWN, buff=0.45)
        self.go(s, 4, Indicate(merged, color=VIOLET))
        for k in range(4):
            self.go(s, 5 + k, FadeIn(table[k], shift=RIGHT * 0.2), rt=0.6)
        self.close(s)

        # 5 · Make a guess
        s = "merge"; self.title(5, "Make a guess")
        hd = T("<tt>aaabdaaabac</tt>", 44, GOLD).to_edge(UP, buff=1.2)
        rows = [tokrow(r) for r in ROUNDS]
        for r in rows:
            r.move_to(UP * 0.4)
        cur = rows[0]
        self.go(s, 0, Write(hd), FadeIn(cur))
        ids = T("<tt>97 97 97 98 100 97 97 97 98 97 99</tt>", 28, VIOLET).next_to(cur, DOWN, buff=0.4)
        self.go(s, 1, FadeIn(ids))
        q = T("?", 96, GOLD).next_to(ids, DOWN, buff=0.3)
        self.go(s, 2, Write(q))
        log = VGroup()
        texts = ["merge 1: (a, a), 4 times → 256 = <tt>aa</tt>", "merge 2: → 257 = <tt>aaa</tt>", "merge 3: → 258 = <tt>aaab</tt>"]
        for k in range(3):
            self.go(s, 3 + k)
            if k == 0:
                for i in (0, 1, 5, 6):
                    self.play(Indicate(VGroup(cur[i], cur[i + 1]), color=GREEN, scale_factor=1.08), run_time=0.3)
                self.play(FadeOut(q), FadeOut(ids), run_time=0.3)
            item = T(texts[k], 30, GREEN if k == 0 else INK)
            log.add(item); log.arrange(DOWN, aligned_edge=LEFT, buff=0.22).to_edge(DOWN, buff=0.9)
            self.play(ReplacementTransform(cur, rows[k + 1]), FadeIn(item, shift=UP * 0.1), run_time=0.9)
            cur = rows[k + 1]
        res = T("11 bytes → 5 tokens · decoded: <tt>aaabdaaabac</tt>", 32, GREEN).to_edge(DOWN, buff=0.35)
        self.go(s, 6, Write(res))
        self.close(s)

        # 6 · Name it
        s = "name"; self.title(6, "Name it")
        hd = T("Byte pair encoding", 64).shift(UP * 2.2)
        self.go(s, 0, Write(hd), rt=1.0)
        steps = ["1. Start from the 256 bytes: nothing is unknown.", "2. Count every pair of neighbors.", "3. Merge the most common pair.", "4. Repeat, tens of thousands of times."]
        lst = VGroup(*[T(x, 34) for x in steps]).arrange(DOWN, aligned_edge=LEFT, buff=0.32).next_to(hd, DOWN, buff=0.6)
        for k, ln in enumerate([1, 2, 2, 3]):
            self.go(s, ln, FadeIn(lst[k], shift=UP * 0.15), rt=0.6)
        g = T("GPT-2: 50,257 tokens = 256 bytes + 50,000 merges + 1 special", 32, GREEN).to_edge(DOWN, buff=0.7)
        self.go(s, 4, Write(g), rt=1.0)
        self.close(s)

        # 7 · Where it breaks
        s = "limits"; self.title(7, "Where it breaks")
        hd = T("Where does the box of bricks break?", 44).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(hd))
        items = [(1, "Each family molds its own box: different counts.", VIOLET), (2, "Fixed before training: no new ID for <tt>Billora</tt>.", RED),
                 (3, "A pattern split first: no merge across a word.", INK), (4, "Molded from mostly English: other scripts pay more.", GOLD)]
        lst = VGroup(*[T(t, 34, c) for _, t, c in items]).arrange(DOWN, aligned_edge=LEFT, buff=0.55).shift(DOWN * 0.3)
        for k, (ln, _, _) in enumerate(items):
            self.go(s, ln, FadeIn(lst[k], shift=UP * 0.15), rt=0.6)
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        q = T("Who decided that <tt>bill</tt> is one piece?", 44).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(q))
        m1 = T("A counter did, on a big pile of text.", 38, VIOLET).shift(UP * 0.8)
        self.go(s, 1, FadeIn(m1, shift=UP * 0.2))
        r = tokrow(ROUNDS[0]).next_to(m1, DOWN, buff=0.5)
        self.go(s, 2, FadeIn(r))
        for k in range(1, 4):
            nr = tokrow(ROUNDS[k]).move_to(r)
            self.play(ReplacementTransform(r, nr), run_time=0.6); r = nr
        m3 = T("Common things: one piece. Rare things: parts.", 38, GREEN).next_to(r, DOWN, buff=0.6)
        self.go(s, 3, Write(m3), rt=1.2)
        nx = T("Next: what the pieces cost, in each language", 30, DIM).to_edge(DOWN, buff=0.5)
        self.go(s, 4, FadeIn(nx))
        self.close(s)
        self.until(TL["duration"])
