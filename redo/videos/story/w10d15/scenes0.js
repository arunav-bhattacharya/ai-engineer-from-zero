/* Step 1, the opening, in the studio look: a large scale. For each try a coin falls on the left side; the wrong answer on the right side turns to clay and falls off, so the scale tilts. Then the name, Cost per right answer: three coins stand against one right answer, and the scale is level. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when;
  var A0 = { x: 850, y: 350, z: -300, ry: -40, rx: 10 }, A = { x: 846, y: 356, ry: -18, rx: 10, s: .94 }, C = { x: 892, y: 410, ry: -22, rx: 10, s: .82 }, HERE = { x: 186, y: 1000, z: 9.4 }, ARM = 250, BY = -120;
  S[1] = function () {
    var s = t.light(), html = '', i, Z = k.CAST.Olivia;
    s += t.person('g1p', Z, { on: 0, off: 4 }, HERE) + t.person('g1q', Object.assign({}, Z, { mood: 'sad' }), { on: 3, off: 6, wait: '@failed' }, HERE) + t.tag(100, 604, 'Olivia', 'developer', { on: 0, off: 6 });
    html += t.solid('g1f', '', 300, 28, 'slate', { d: 190, r: 14 }) + t.solid('g1t', '', 34, 280, 'slate', { d: 34, r: 12 }) + t.solid('g1b', '', 560, 22, 'white', { d: 40, r: 11 }) + t.solid('g1l', '', 210, 20, 'slate', { d: 180, r: 10 }) + t.solid('g1r', '', 210, 20, 'slate', { d: 180, r: 10 }) + [-1, 1].map(function (q, j) { return t.solid('g1h' + j, '', 8, 130, 'slate', { d: 8, r: 4 }); }).join('');
    for (i = 0; i < 3; i++) html += t.solid('g1c' + i, 'Try ' + (i + 1), 132, 42, 'sand', { d: 110, r: 14, fs: 27 });
    for (i = 0; i < 2; i++) html += t.solid('g1y' + i, 'Yes', 130, 62, 'sky', { d: 80, r: 14, fs: 34 }) + t.solid('g1x' + i, 'Wrong', 130, 62, 'clay', { d: 80, r: 14, fs: 32 });
    html += t.solid('g1o', 'Right', 140, 66, 'mint', { d: 90, r: 14, fs: 34 });
    s += t.scene(t.shade('g1s', 860, 130, .14) + '<div class="a d3" id="g1w" style="left:0;top:0">' + html + '</div>', { on: 0 }, 'g1z');
    s += t.sheet(400, 60, 340, 146, 'The cheap model', { on: 1, off: 2, wait: '@finds' }) + t.words(432, 126, 36, ['20 times less'], { on: 1, off: 2, wait: '@twenty' });
    s += t.from(424, 60, 'Customer', ['Did my payment', 'go through?'], { on: 2, off: 6, wait: '@asks' }) + t.words(400, 222, 34, ['One right answer:', 'how much?'], { on: 5, off: 6, wait: '@one' });
    s += t.name(84, 66, ['Cost per', 'successful task'], ['All tries,', 'divided by the right ones'], { on: 6, wait: '@cost' }, '@count', 84) + t.promise(84, 424, [['Measure it', '@measure'], ['Two numbers that mislead', '@two'], ['Choose the model', '@choose']], 7);
    var foot = function (P) { return { x: P.x, y: P.y + 190 * (P.s || 1), z: -260, s: P.s || 1 }; }, NO = { x: 0, y: 0, o: 0 }, P = function (x, y, z, m) { return Object.assign({ x: x, y: y, z: z || 0 }, m); }, small = function (p) { return Object.assign({}, p, { s: .001 }); };
    // the ends of the arm at the tilt a (degrees, left side down)
    var end = function (q, a) { var r = a * Math.PI / 180; return { x: q * ARM * Math.cos(r), y: BY - q * ARM * Math.sin(r) }; }, pan = function (q, a, up, m) { var e = end(q, a); return P(e.x, e.y + 140 - (up || 0), 0, m); }, hang = function (q, a) { var e = end(q, a); return P(e.x, e.y + 66, -70); }, coin = function (i, a) { return pan(-1, a, 32 + i * 44); }, ans = function (a) { return pan(1, a, 42); };
    var TL = [0, 5, 10];
    function tilt(mv, a, b, at) { var f = function (id, u, w) { t.move(id, mv, mv ? [[0, u], [at, u, t.IO], [at + 420, w]] : [[0, w]]); }; f('g1b', P(0, BY, 0, { rz: -a }), P(0, BY, 0, { rz: -b })); [-1, 1].forEach(function (q, j) { f('g1' + (j ? 'r' : 'l'), pan(q, a), pan(q, b)); f('g1h' + j, hang(q, a), hang(q, b)); }); }
    // n: how many tries lie on the left side; right: the right answer on the other side
    function rest(G, n, right) {
      var a = right ? 0 : TL[n]; t.move('g1w', false, [[0, G]]); t.move('g1s', false, [[0, foot(G)]]); t.move('g1f', false, [[0, P(0, 172, 0)]]); t.move('g1t', false, [[0, P(0, 22, -30)]]); tilt(false, a, a, 0);
      for (var i = 0; i < 3; i++) t.move('g1c' + i, false, [[0, i < n ? coin(i, a) : NO]]);
      [0, 1].forEach(function (i) { t.move('g1y' + i, false, [[0, NO]]); t.move('g1x' + i, false, [[0, i < n && !right ? P(250 - i * 178, 136 + i * 4, 120 + i * 40, { rz: 9 - i * 16 }) : NO]]); }); t.move('g1o', false, [[0, right ? ans(0) : NO]]);
    }
    // one try: the coin falls, the arm tilts, the answer lies on the right side, turns to clay and falls off
    function tryOne(i, c, y, bad) {
      y = Math.max(0, y); bad = Math.max(bad, y + 700);
      var a = TL[i], b = TL[i + 1], u = coin(i, a), up = P(u.x, u.y - 170, 0), j; t.move('g1c' + i, true, [[0, small(up)], [c, small(up), t.OUT], [c + 140, up, t.IN], [c + 460, u, t.IO], [c + 880, coin(i, b)]]); tilt(true, a, b, c + 460);
      for (j = 0; j < i; j++) t.move('g1c' + j, true, [[0, coin(j, a)], [c + 460, coin(j, a), t.IO], [c + 880, coin(j, b)]]);
      var w = ans(b), v = P(w.x, w.y - 150, 0), fl = P(250 - i * 178, 136 + i * 4, 120 + i * 40, { rz: 9 - i * 16 }), mid = P(w.x + 60, w.y - 60, 60, { rz: 12 });
      t.move('g1y' + i, true, [[0, small(v)], [y, small(v), t.OUT], [y + 140, v, t.IN], [y + 460, w], [bad, w], [bad + 40, small(w)]]); t.move('g1x' + i, true, [[0, small(w)], [bad, small(w)], [bad + 40, w], [bad + 420, w, t.OUT], [bad + 640, mid, t.IN], [bad + 1050, fl]]);
    }
    return { s: s, bare: 1, go: {
      0: function () { rest(A0, 0); },
      1: function (mv) { rest(A, 0); t.move('g1w', mv, [[0, A0, t.OUT], [1500, A]]); t.move('g1s', mv, [[0, foot(A0), t.OUT], [1500, foot(A)]]); if (!mv) return;
        t.sway('g1z', 38000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: -3.5, x: 4 }, 'ease-in-out'], [1, { ry: 1.5 }]]); ['g1p', 'g1q'].forEach(function (id) { t.sway(id, 38000, [[0, {}, 'ease-in-out'], [.3, { s: 1.025, x: -4 }, 'ease-in-out'], [.62, { x: 3 }, 'ease-in-out'], [1, {}]]); }); },
      2: function () { rest(A, 0); },
      3: function (mv) { rest(A, 1); if (mv) tryOne(0, 100, L(3, '@yes'), L(3, '@failed', -100)); },
      4: function (mv) { rest(A, 2); if (mv) tryOne(1, 100, L(4, '@answer', -200), L(4, '@wrong')); },
      5: function () { rest(A, 2); },
      6: function (mv) { rest(C, 3, 1); if (!mv) return; t.move('g1w', true, [[0, A], [330, A, t.IO], [1300, C]]); t.move('g1s', true, [[0, foot(A)], [330, foot(A), t.IO], [1300, foot(C)]]);
        [0, 1].forEach(function (i) { var fl = P(250 - i * 178, 136 + i * 4, 120 + i * 40, { rz: 9 - i * 16 }); t.move('g1x' + i, true, [[0, fl], [600, fl, t.IO], [900, small(fl)]]); });
        var a = L(6, '@count', 0), r = Math.max(L(6, '@right', 0), L(6, '@count', 0) + 700), u = coin(2, TL[2]), up = P(u.x, u.y - 170, 0), w = ans(0), v = P(w.x, w.y - 150, 0);
        t.move('g1c2', true, [[0, small(up)], [a, small(up), t.OUT], [a + 140, up, t.IN], [a + 460, u], [r + 300, u, t.IO], [r + 720, coin(2, 0)]]); [0, 1].forEach(function (j) { t.move('g1c' + j, true, [[0, coin(j, TL[2])], [r + 300, coin(j, TL[2]), t.IO], [r + 720, coin(j, 0)]]); });
        tilt(true, TL[2], 0, r + 300); t.move('g1o', true, [[0, small(v)], [r - 160, small(v), t.OUT], [r - 20, v, t.IN], [r + 300, P(w.x, w.y - 40, 0), t.IO], [r + 720, w]]); },
      7: function () { rest(C, 3, 1); }
    } };
  };
})();
