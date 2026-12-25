/* Step 1, the opening, in the studio look: the answer of the bot is a stack of two blocks. It slides through a machine that looks only for the amount, and the machine says pass. Behind it, the invented block turns to clay. At the name of the topic, a second machine comes, the judge, and the clay block falls out of the stack. */
(function () {
  var k = KIT, S = k.S, t = k.so, v = k.studio, L = k.when, mix = t.mix;
  var CUSTOMER = { pose: 'phone', top: '#A8687A', topD: '#8B5363', hair: '#5A3626', cut: 'bob', skin: '#D9AE8C', pants: '#3F4B66', pantsD: '#323D56' }, HERE = { x: 186, y: 1000, z: 9.4 };
  var A0 = { x: 876, y: 440, z: -140, rx: -8, ry: -42, s: .86 }, A = { x: 846, y: 440, rx: -14, ry: -10, s: .88 }, Z = { x: 916, y: 330, rx: -14, ry: -12, s: .72 };
  S[1] = function () {
    var s = v.light(), up = function (id) { return v.solid(id, 'The late fee<br>is $30', 206, 76, 'blue', { d: 60, fs: 26, r: 15 }); }, dn = function (id, kind) { return v.solid(id, 'It doubles<br>after 60 days', 206, 76, kind, { d: 60, fs: 26, r: 15 }); };
    s += v.person('c1p', CUSTOMER, { on: 0, off: 6 }, HERE) + v.person('c1q', Object.assign({}, CUSTOMER, { mood: 'sad' }), { on: 5, off: 6, wait: '@afraid' }, HERE);
    s += v.tag(100, 604, 'Customer', '', { on: 1, off: 6, wait: '@customer' });
    s += v.scene(v.shade('c1g', 960, 90, .13) + v.solid('c1f', '', 900, 22, 'slate', { d: 120, r: 10 }) + dn('c1b', 'blue') + dn('c1x', 'clay') + up('c1a') + v.solid('c1m', 'Code<br>check', 196, 222, t.ICE, { d: 150, fs: 34, r: 24 }) + v.solid('c1j', 'LLM<br>judge', 196, 222, 'violet', { d: 150, fs: 36, r: 24 }), { on: 0 }, 'c1c');
    s += v.says(326, 44, ['I paid too late.', 'What is the fee?'], { on: 1, off: 6, wait: '@asks' }, { size: 30, tail: 40 });
    s += v.note(722, 190, 'Is $30 in the answer?', { on: 3, off: 4, wait: '@looks' }) + v.sure(830, 246, { on: 3, off: 6, wait: '@pass' });
    s += v.stamp(990, 560, 'Invented', { on: 4, off: 6, wait: '@invented' }) + v.note(722, 190, 'Your test is green', { on: 5, off: 6, wait: '@green' });
    s += v.name(84, 78, ['LLM', 'as judge'], ['A second model compares', 'each answer with its source'], { on: 6, wait: 150 }, '@reads', 108) + v.promise(92, 474, [['Write one clear rule', '@rule'], ['Test the judge itself', '@test'], ['Compare two answers', '@compare']], 7);
    var at = function (C, x, y, z) { return v.on(C, { x: x, y: y, z: z === undefined ? -20 : z }); }, FL = function (C) { return at(C, 0, 118, -20); }, UP = function (C, x) { return at(C, x, -16, -20); }, DN = function (C, x) { return at(C, x, 62, -20); }, M = function (C) { return at(C, 0, -8, 20); }, SH = function (C) { return { x: C.x, y: C.y + 180 * C.s, z: -280, s: C.s }; }, HID = { x: 0, y: 0, o: 0 }, X = 298;
    var FELL = { x: 1088, y: 548, z: 50, rx: 24, rz: 9, s: .74 };
    function put(id, P) { v.move(id, false, [[0, P || HID]]); }
    function base(C) { put('c1g', SH(C)); put('c1f', FL(C)); put('c1m', M(C)); put('c1j'); }
    function pass(id, F, a, ms) { v.move(id, true, [[0, F(-X)], [a, F(-X), v.IO], [a + ms, F(X)]]); }
    return { s: s, bare: 1, go: {
      0: function () { base(A0); put('c1a'); put('c1b'); put('c1x'); },
      1: function (mv) { base(A); put('c1a'); put('c1b'); put('c1x'); if (mv) { [['c1g', SH], ['c1f', FL], ['c1m', M]].forEach(function (q) { v.move(q[0], true, [[0, q[1](A0), v.IO], [1500, q[1](A)]]); }); v.sway('c1c', 36000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: -3, x: 5 }, 'ease-in-out'], [1, { ry: 1.5 }]]); ['c1p', 'c1q'].forEach(function (id) { v.sway(id, 36000, [[0, {}, 'ease-in-out'], [.3, { s: 1.025, x: -4 }, 'ease-in-out'], [.62, { x: 3 }, 'ease-in-out'], [1, {}]]); }); } },
      2: function (mv) { base(A); put('c1x'); put('c1a', UP(A, -X)); put('c1b', DN(A, -X)); if (mv) { v.move('c1b', true, v.drop(DN(A, -X), L(2, '@doubles', -200), 700, 210)); var d = L(2, '@doubles', -200), f = L(2, '@late', 0), low = DN(A, -X), top = UP(A, -X); v.move('c1a', true, v.drop(low, f, 650, 170).concat([[d - 60, low, v.IO], [d + 260, mix(top, { y: top.y - 26 }), v.IO], [d + 900, top]])); v.move('c1b', true, [[0, mix(low, { x: low.x - 240, o: 0 })], [d + 120, mix(low, { x: low.x - 240, o: 0 })], [d + 220, mix(low, { x: low.x - 240 }), v.OUT], [d + 860, low]]); } },
      3: function (mv) { base(A); put('c1x'); put('c1a', UP(A, X)); put('c1b', DN(A, X)); if (mv) { var a = L(3, '@test', 200), ms = L(3, '@pass', 300) - a; pass('c1a', function (x) { return UP(A, x); }, a, Math.max(1500, ms)); pass('c1b', function (x) { return DN(A, x); }, a, Math.max(1500, ms)); } },
      4: function (mv) { base(A); put('c1a', UP(A, X)); put('c1b'); put('c1x', DN(A, X)); if (mv) { var a = L(4, '@doubles', 0), P = DN(A, X); v.move('c1b', true, t.goes(P, a)); v.move('c1x', true, t.comes(P, a, [[a + 420, mix(P, { x: P.x + 12, z: P.z + 40 }), v.IO], [a + 900, P]])); } },
      5: function () { base(A); put('c1a', UP(A, X)); put('c1b'); put('c1x', DN(A, X)); },
      6: function (mv) {
        base(Z); put('c1m'); put('c1j', M(Z)); put('c1b'); put('c1a', DN(Z, X)); put('c1x', FELL); if (!mv) return;
        var g = Math.max(2300, L(6, '@reads', 0)), r = g + 1500, i = 0, U0 = UP(A, X), D0 = DN(A, X);
        [['c1g', SH], ['c1f', FL]].forEach(function (q) { v.move(q[0], true, [[0, q[1](A)], [300, q[1](A), v.IO], [1300, q[1](Z)]]); });
        v.move('c1m', true, [[0, M(A)], [300, M(A), v.IO], [1100, mix(M(Z), { y: M(Z).y - 60 })], [1300, mix(M(Z), { y: M(Z).y - 120, o: 0 })]]); v.move('c1j', true, v.drop(M(Z), 1250, 700, 220));
        [['c1a', U0, UP], ['c1x', D0, DN]].forEach(function (q) { var P = q[2](Z, -X), O = q[2](Z, X); v.move(q[0], true, [[0, q[1]], [300, q[1], v.IO], [1000, mix(O, { o: 1 })], [1200, mix(O, { o: 0 })], [1400, mix(P, { o: 0 })], [1700, P], [g, P, v.IO], [r, O]].concat(q[0] === 'c1x' ? [[r + 260, O, 'ease-in'], [r + 420, mix(O, { x: O.x + 14, z: 60, rz: 5 }), 'ease-in'], [r + 900, mix(FELL, { y: FELL.y + 4 }), v.OUT], [r + 1020, mix(FELL, { y: FELL.y - 12 }), v.IN], [r + 1150, FELL]] : [[r + 620, O, v.IN], [r + 980, DN(Z, X)]])); });
      },
      7: function () { base(Z); put('c1m'); put('c1j', M(Z)); put('c1b'); put('c1a', DN(Z, X)); put('c1x', FELL); }
    } };
  };
})();
