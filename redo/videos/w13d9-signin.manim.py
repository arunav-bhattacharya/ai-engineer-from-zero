"""Manim version of "Verify the token, map the user, check each action" (w13d9-signin).
Every animation starts at its line from the timeline in $TIMELINE (the estimate, or the voiced timeline)."""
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
           ("“", "``"), ("”", "''"), ("’", "'"), ("→", r"$\rightarrow$"), ("←", r"$\leftarrow$"), ("⇒", r"$\Rightarrow$"),
           ("×", r"$\times$"), ("·", r"$\cdot$"), ("    ", r"\quad ")]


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


def link(a, b, color=INK, both=False, buff=0.1):
    """An arrow between the nearest sides of two nodes."""
    A = a.get_right() if a.get_x() < b.get_x() - 0.5 else a.get_left() if a.get_x() > b.get_x() + 0.5 else (a.get_bottom() if a.get_y() > b.get_y() else a.get_top())
    B = b.get_left() if a.get_x() < b.get_x() - 0.5 else b.get_right() if a.get_x() > b.get_x() + 0.5 else (b.get_top() if a.get_y() > b.get_y() else b.get_bottom())
    k = DoubleArrow if both else Arrow
    return k(A, B, buff=buff, stroke_width=4, color=color, max_tip_length_to_length_ratio=0.12)


def table(rows, size=32):
    """Rows of (left, right) pairs joined by an arrow, the arrows in one column."""
    t = VGroup(*[VGroup(T(a, size, GOLD), T("→", size, DIM), T(b, size)) for a, b in rows])
    w = max(r[0].width for r in t)
    for r in t:
        r[1].next_to(r[0], RIGHT, buff=0.35 + w - r[0].width); r[2].next_to(r[1], RIGHT, buff=0.35)
    return t.arrange(DOWN, aligned_edge=LEFT, buff=0.28)


def mark(kind, text, size=30, color=None):
    m = Tex({"ok": r"$\checkmark$", "bad": r"$\times$"}.get(kind, r"$\cdot$"), font_size=size + 2, color={"ok": GREEN, "bad": RED}.get(kind, DIM))
    return VGroup(m, T(text, size, color or INK)).arrange(RIGHT, buff=0.3)




def path(open_=False):
    """The path, as on the lesson stage: Alice and Bob, the token gate, identities, rules, audit and the state file."""
    n = {"alice": node("Alice", VIOLET, w=1.6, size=26), "bob": node("Bob", VIOLET, w=1.6, size=26),
         "gate": node("passcode" if open_ else "verify", RED if open_ else GREEN, w=1.9, size=26),
         "ids": node("identities", DIM if open_ else BLUE, w=2.1, size=26), "audit": node("audit", DIM if open_ else GOLD, w=1.7, size=26),
         "rules": node("one user" if open_ else "rules", GOLD if open_ else GREEN, w=1.9, size=26), "state": node("payments", VIOLET, w=2.0, size=26)}
    n["alice"].move_to(LEFT * 5.8 + UP * 1.2); n["bob"].move_to(LEFT * 5.8 + DOWN * 1.2); n["gate"].move_to(LEFT * 3.2)
    n["ids"].move_to(UP * 1.3); n["audit"].move_to(DOWN * 1.3); n["rules"].move_to(RIGHT * 3.2); n["state"].move_to(RIGHT * 5.8 + DOWN * 1.2)
    a = {"ag": link(n["alice"], n["gate"], buff=0.08), "bg": link(n["bob"], n["gate"], buff=0.08), "gi": link(n["gate"], n["ids"], buff=0.08),
         "ir": link(n["ids"], n["rules"], buff=0.08), "rs": link(n["rules"], n["state"], buff=0.08)}
    if not open_:
        a["ga"] = link(n["gate"], n["audit"], buff=0.08); a["ra"] = link(n["rules"], n["audit"], buff=0.08)
    return n, a


def chain(labels, colors, w=2.5, size=26, buff=0.9, shift=ORIGIN):
    g = VGroup(*[node(t, c, w=w, size=size) for t, c in zip(labels, colors)]).arrange(RIGHT, buff=buff).shift(shift)
    return g, [link(g[i], g[i + 1], buff=0.06) for i in range(len(g) - 1)]


class SignInChecks(Scene):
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

    def at(self, sid, k, dt, *anims, rt=0.6):
        self.until(self.line(sid, k) + dt)
        self.play(*anims, run_time=rt)

    def close(self, sid):
        self.until(SC[sid]["end"] - 0.55)
        if self.mobjects:
            self.play(*[FadeOut(m) for m in self.mobjects], run_time=0.45)
        self.until(SC[sid]["end"])

    def title(self, n, text):
        self.add(T(f"<b>{n}</b>    {text}", 28, DIM).to_corner(UL, buff=0.45))

    def show(self, n, a, keys=None, arrows=None):
        keys = keys or list(n); arrows = arrows if arrows is not None else list(a)
        return [FadeIn(n[k]) for k in keys] + [GrowArrow(a[k]) for k in arrows]

    def construct(self):
        # 1 · The question
        s = "ask"; self.title(1, "The question")
        n, a = path(open_=True)
        self.go(s, 0, *self.show(n, a, ["gate", "ids", "rules", "state"], ["gi", "ir", "rs"]), rt=1.0)
        sp = T("Alice and Bob: the same passcode", 28, DIM).to_edge(DOWN, buff=0.9)
        self.go(s, 1, FadeIn(n["alice"]), FadeIn(n["bob"]), GrowArrow(a["ag"]), GrowArrow(a["bg"]), FadeIn(sp), rt=0.8)
        pr = T("Alice proposes $235.07 to City Power", 28, GOLD).to_edge(UP, buff=1.1)
        self.go(s, 2, FadeIn(pr), Indicate(n["alice"], color=GOLD), rt=0.8)
        q = T("Bob approves it. What happens?", 32, GOLD).move_to(pr)
        self.go(s, 3, FadeOut(pr), FadeIn(q), Indicate(n["bob"], color=RED), rt=0.8)
        self.close(s)

        # 2 · One passcode, one user
        s = "trap"; self.title(2, "One passcode, one user")
        n, a = path(open_=True)
        out = T("The payment goes out", 34, RED).to_edge(UP, buff=1.1)
        self.go(s, 0, *self.show(n, a), FadeIn(out), n["state"][0].animate.set_stroke(RED), rt=1.0)
        u = T("everyone acts as u-100", 26, GOLD).next_to(n["rules"], UP, buff=0.3)
        self.go(s, 1, FadeIn(u))
        oc = mark("bad", "owner check: passes", 28, RED).to_edge(DOWN, buff=1.2)
        self.go(s, 2, FadeIn(oc))
        ap = T("It keeps strangers out. It cannot tell the people inside apart.", 28, VIOLET).to_edge(DOWN, buff=0.5)
        self.go(s, 3, FadeIn(ap, shift=UP * 0.2))
        self.close(s)

        # 3 · The front desk of a building
        s = "desk"; self.title(3, "The front desk of a building")
        hd = T("The front desk of an office building", 32).to_edge(UP, buff=1.1)
        self.go(s, 0, FadeIn(hd))
        dc, bd = mark("bad", "a door code: anyone with the code", 28, RED), mark("ok", "a badge, and the desk checks it", 28, GREEN)
        VGroup(dc, bd).arrange(DOWN, buff=0.25, aligned_edge=LEFT).next_to(hd, DOWN, buff=0.4)
        self.go(s, 1, FadeIn(dc)); self.at(s, 1, 2.2, FadeIn(bd))
        ck = T("its office · this building · a valid date", 28, GREEN).next_to(bd, DOWN, buff=0.35)
        self.go(s, 2, FadeIn(ck))
        nb = T("then the badge number, the door, and the vault", 28, DIM).next_to(ck, DOWN, buff=0.25)
        self.go(s, 3, FadeIn(nb))
        tb = table([("the badge", "the ID token"), ("the badge office", "the issuer"), ("the badge number", "the subject"),
                    ("a door", "a line in the rules"), ("the second badge", "a fresh sign-in")], 26).move_to(DOWN * 0.3)
        self.go(s, 4, FadeOut(dc), FadeOut(bd), FadeOut(ck), FadeOut(nb), rt=0.4)
        for i in range(5):
            self.at(s, 4, 0.5 + 0.9 * i, FadeIn(tb[i], shift=RIGHT * 0.2), rt=0.4)
        br = mark("bad", "a copied token works: it must expire soon", 28, RED).to_edge(DOWN, buff=0.45)
        self.go(s, 5, FadeIn(br))
        self.close(s)

        # 4 · The obvious fix
        s = "obvious"; self.title(4, "The obvious fix")
        hd = T("Add a real sign-in: a token with each request", 32, GOLD).to_edge(UP, buff=1.1)
        self.go(s, 0, FadeIn(hd))
        st = node("starter: decode and trust", RED, w=5.0, size=28).shift(UP * 0.6)
        self.go(s, 1, FadeIn(st))
        sc = T("attack check: 3 of 10 cases hold", 32, RED).next_to(st, DOWN, buff=0.5)
        self.go(s, 2, FadeIn(sc, shift=UP * 0.2))
        tk = T("header . claims . signature", 30, VIOLET).next_to(sc, DOWN, buff=0.6)
        wr = T("anybody can read the claims, and anybody can write them", 26, DIM).next_to(tk, DOWN, buff=0.25)
        self.go(s, 3, FadeIn(tk)); self.at(s, 3, 2.0, FadeIn(wr))
        self.close(s)

        # 5 · Verify the token
        s = "verify"; self.title(5, "Verify the token")
        hd = T("verify(): a fixed order, and fail closed", 32).to_edge(UP, buff=1.1)
        self.go(s, 0, FadeIn(hd))
        rw = [mark("ok", "alg: the one the app expects, never none; the signature matches", 26),
              mark("ok", "iss: the one provider · aud: this app", 26), mark("ok", "exp: still valid, with 30 s of leeway", 26)]
        VGroup(*rw).arrange(DOWN, buff=0.3, aligned_edge=LEFT).next_to(hd, DOWN, buff=0.5)
        for k in range(3):
            self.go(s, k + 1, FadeIn(rw[k], shift=RIGHT * 0.2))
        sv = T("7 bad tokens: 7 refusals, no payment row", 32, GREEN).to_edge(DOWN, buff=0.6)
        self.go(s, 4, FadeIn(sv, shift=UP * 0.2))
        self.close(s)

        # 6 · Map the user
        s = "map"; self.title(6, "Map the user")
        g, ar = chain(["verified token", "identities: (iss, sub)", "user u-100"], [VIOLET, BLUE, GREEN], w=3.3, buff=0.7, shift=UP * 0.8)
        pp = T("a person, not yet a user of your app", 28, GOLD).next_to(g, DOWN, buff=0.5)
        self.go(s, 0, FadeIn(g[0]), FadeIn(pp))
        em = mark("bad", "never the email: an email can change", 26, RED).next_to(pp, DOWN, buff=0.3)
        self.go(s, 1, GrowArrow(ar[0]), FadeIn(g[1]), rt=0.6); self.at(s, 1, 1.4, GrowArrow(ar[1]), FadeIn(g[2]), rt=0.6)
        self.at(s, 1, 3.6, FadeIn(em))
        rq = T("The user id comes from the map, never from the request.", 28).to_edge(DOWN, buff=1.1)
        self.go(s, 2, FadeIn(rq))
        bd = T("starter: Bob sends user_id u-100 in the body, and it pays", 26, RED).to_edge(DOWN, buff=0.5)
        self.go(s, 3, FadeIn(bd))
        self.close(s)

        # 7 · A rule for each action
        s = "rules"; self.title(7, "A rule for each action")
        n, a = path()
        self.go(s, 0, *self.show(n, a), rt=1.0); self.at(s, 0, 1.6, Indicate(n["bob"], color=GREEN), rt=0.8)
        bo = T("broken object level authorization", 30, RED).to_edge(UP, buff=1.1)
        self.go(s, 1, FadeIn(bo))
        tb = table([("propose", "owner of the bill"), ("approve", "owner of the request, fresh sign-in")], 26).to_edge(DOWN, buff=1.1)
        self.go(s, 2, FadeIn(tb), Indicate(n["rules"], color=GREEN), rt=0.8)
        ny = T("no line: refused · missing or not yours: not your request", 26, VIOLET).to_edge(DOWN, buff=0.45)
        self.go(s, 3, FadeIn(ny), n["audit"][0].animate.set_stroke(RED), rt=0.8)
        self.close(s)

        # 8 · A fresh sign-in
        s = "fresh"; self.title(8, "A fresh sign-in")
        n, a = path()
        fr = T("An approval: a sign-in in the last 5 minutes", 30, GOLD).to_edge(UP, buff=1.1)
        self.go(s, 0, *self.show(n, a), FadeIn(fr), rt=1.0)
        al = T("Alice, signed in 20 minutes ago: sign in again", 28, RED).to_edge(DOWN, buff=1.0)
        self.go(s, 1, FadeIn(al), Indicate(n["alice"], color=RED), n["audit"][0].animate.set_stroke(RED), rt=0.8)
        hr = T("open for an hour: reads the bills, cannot pay", 26, DIM).to_edge(DOWN, buff=0.45)
        self.go(s, 2, FadeIn(hr))
        self.close(s)

        # 9 · Keep the state
        s = "state"; self.title(9, "Keep the state")
        b1, b2 = node("instance: files in memory", GOLD, w=4.4, size=26).move_to(LEFT * 3.2 + UP * 0.9), node("next deploy", DIM, w=2.6, size=26).move_to(RIGHT * 3.2 + UP * 0.9)
        lost = T("the waiting request: lost", 26, RED).next_to(b2, DOWN, buff=0.3)
        self.go(s, 0, FadeIn(b1)); self.at(s, 0, 2.4, GrowArrow(link(b1, b2)), FadeIn(b2), FadeIn(lost))
        sf = node("state file: survives a restart", GREEN, w=5.2, size=28).shift(DOWN * 0.8)
        self.go(s, 1, FadeIn(sf, shift=UP * 0.2))
        rs = VGroup(mark("ok", "after a restart: Alice approves, scheduled", 26), mark("bad", "approves again: refused", 26, RED)).arrange(DOWN, buff=0.22, aligned_edge=LEFT).next_to(sf, DOWN, buff=0.35)
        self.go(s, 2, FadeIn(rs[0])); self.at(s, 2, 3.4, FadeIn(rs[1]))
        au = T("audit: the user and the reason, never the token", 26, VIOLET).to_edge(DOWN, buff=0.35)
        self.go(s, 3, FadeIn(au))
        self.close(s)

        # 10 · Prove it, list the gaps
        s = "proof"; self.title(10, "Prove it, list the gaps")
        hd = T("attack check: 10 of 10 cases hold", 34, GREEN).to_edge(UP, buff=1.1)
        self.go(s, 0, FadeIn(hd))
        gd = VGroup(mark("ok", "attack suite: 8 of 8 held", 28), mark("ok", "rollback drill: 7 of 7, 41 s", 28)).arrange(RIGHT, buff=1.0).next_to(hd, DOWN, buff=0.5)
        self.go(s, 1, FadeIn(gd[0])); self.at(s, 1, 2.8, FadeIn(gd[1]))
        gp = T("only a hosted test proves: key rotation, storage on the host", 28, GOLD).shift(DOWN * 0.6)
        self.go(s, 2, FadeIn(gp))
        hn = node("hosting notes: each gap, its test", VIOLET, w=6.0, size=28).to_edge(DOWN, buff=0.6)
        self.go(s, 3, FadeIn(hn, shift=UP * 0.2))
        self.close(s)

        # 11 · The moral
        s = "moral"; self.title(11, "The moral")
        q = T("Bob approves the request of Alice. What happens now?", 32).to_edge(UP, buff=1.1)
        self.go(s, 0, FadeIn(q))
        rr = VGroup(mark("ok", "token: real"), mark("ok", "map: Bob"), mark("bad", "rule: not the owner", color=RED)).arrange(RIGHT, buff=0.8).shift(UP * 0.9)
        self.go(s, 1, FadeIn(rr[0]), rt=0.4); self.at(s, 1, 1.2, FadeIn(rr[1]), rt=0.4); self.at(s, 1, 2.6, FadeIn(rr[2]), rt=0.4)
        g, ar = chain(["verify", "map", "rule", "act"], [GREEN, BLUE, GOLD, VIOLET], w=1.8, buff=0.7, shift=DOWN * 0.5)
        self.go(s, 2, FadeIn(g[0]), rt=0.4)
        for i in range(3):
            self.at(s, 2, 0.5 + 0.6 * i, GrowArrow(ar[i]), FadeIn(g[i + 1]), rt=0.4)
        mo = T("Who you are: a verified token. What you can do: a rule for each action.", 28, GOLD).to_edge(DOWN, buff=0.7)
        self.go(s, 3, FadeIn(mo, shift=UP * 0.2))
        self.close(s)
        self.until(TL["duration"] + 0.02)   # the voice MP3 runs about 0.02 s past the timeline: keep the last frame
