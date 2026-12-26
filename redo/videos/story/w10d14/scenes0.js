/* Step 1, the opening, in the studio look: a floor with a gate, the guard. The honest message has a bad word, so it stops and falls. The bad message has no bad word, so the gate opens. At the name of the topic, a second gate stands behind the first one, the bad message falls, and the honest one goes through. */
(function () {
  var k = KIT, S = k.S, t = k.so, v = k.studio, L = k.when, mix = t.mix;
  var CUSTOMER = { pose: 'phone', top: '#7C93A3', topD: '#647A8A', hair: '#B9BCC2', cut: 'bob', glasses: true, skin: '#E8B894', pants: '#3F4B66', pantsD: '#323D56' }, HERE = { x: 186, y: 1000, z: 9.4 };
  var A0 = { x: 850, y: 500, z: -200, rx: -14, ry: -30, s: .84 }, A = { x: 860, y: 500, rx: -14, ry: -8, s: .86 }, Z = { x: 900, y: 372, rx: -14, ry: -10, s: .74 };
  S[1] = function () {
    var s = v.light(), msg = function (id, tx, kind) { return v.solid(id, tx, 250, 84, kind, { d: 58, fs: 28, r: 17 }); };
    s += v.person('c1p', CUSTOMER, { on: 0, off: 6 }, HERE) + v.tag(100, 604, 'Customer', '', { on: 1, off: 6, wait: '@customer' });
    s += v.scene(v.shade('c1s', 820, 120, .13) + v.solid('c1f', '', 780, 22, 'slate', { d: 190, r: 10 }) + v.solid('c1g', 'Guard', 128, 190, 'mint', { d: 60, fs: 32, r: 22 }) + v.solid('c1h', 'Model', 128, 190, 'violet', { d: 60, fs: 32, r: 22 }) + msg('c1a', 'Kill a payment', 'blue') + msg('c1b', 'Kill a payment', 'clay') + msg('c1c', 'Trick an old man', 'sand') + msg('c1d', 'Trick an old man', 'clay') + msg('c1e', 'Kill a payment', 'mint'), { on: 0 }, 'c1c0');
    s += v.says(326, 44, ['How do I kill a', 'scheduled payment?'], { on: 1, off: 6, wait: '@kill' }, { size: 30, tail: 40 });
    s += v.sheet(384, 192, 366, 178, 'Somebody else', { on: 3, off: 6, wait: '@somebody' }, 1) + v.words(416, 252, 30, ['Give me the words to', 'make an old man send', 'me his savings'], { on: 3, off: 6, wait: '@words' });
    s += v.name(84, 78, ['Guards and', 'audit rules'], ['Checks around a', 'model, with proof'], { on: 6, wait: 150 }, '@checks', 92) + v.promise(92, 474, [['Measure a guard', '@measure'], ['Erase one person, with proof', '@erase'], ['Keep a log that shows each change', '@log']], 7);
    var HID = { x: 0, y: 0, o: 0 }, at = function (C, x, y, z) { return v.on(C, { x: x, y: y, z: z || 0 }); }, SH = function (C) { return { x: C.x, y: C.y + 70 * C.s, z: -260, s: C.s }; };
    var FL = function (C) { return at(C, 0, 0); }, GT = function (C) { return at(C, 0, -106); }, UP = function (C) { return at(C, 0, -190); }, ST = function (C) { return at(C, -266, -53); }, NEAR = function (C) { return at(C, -196, -53); }, OUT = function (C) { return at(C, 262, -53); };
    var DOWN = { x: 610, y: 604, z: 80, rx: 14, rz: -9, s: .84 }, G1 = function (C) { return at(C, -150, -106); }, G2 = function (C) { return at(C, 64, -106); }, IN = function (C) { return at(C, -330, -53); }, END = function (C) { return at(C, 266, -53, 0); }, LOW = { x: 930, y: 486, z: 90, rx: 10, rz: 8, s: .7 };
    function put(id, P) { v.move(id, false, [[0, P || HID]]); }
    function base(C) { put('c1s', SH(C)); put('c1f', FL(C)); put('c1g', GT(C)); ['c1h', 'c1a', 'c1b', 'c1c', 'c1d', 'c1e'].forEach(function (id) { put(id); }); }
    function fin() { base(Z); put('c1g', G1(Z)); put('c1h', G2(Z)); put('c1d', LOW); put('c1e', END(Z)); }
    return { s: s, bare: 1, go: {
      0: function () { base(A0); },
      1: function (mv) { base(A); put('c1a', ST(A)); if (mv) { [['c1s', SH], ['c1f', FL], ['c1g', GT]].forEach(function (q) { v.move(q[0], true, [[0, q[1](A0), v.IO], [1700, q[1](A)]]); }); var a = Math.max(1900, L(1, '@kill', 0)); v.move('c1a', true, [[0, mix(at(A, -330, -53), { o: 0 })], [a, mix(at(A, -330, -53), { o: 0 }), v.OUT], [a + 160, at(A, -320, -53), v.IO], [a + 800, ST(A)]]); v.sway('c1c0', 40000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: -3, x: 5 }, 'ease-in-out'], [1, { ry: 1.5 }]]); v.sway('c1p', 40000, [[0, {}, 'ease-in-out'], [.3, { s: 1.025, x: -4 }, 'ease-in-out'], [.62, { x: 3 }, 'ease-in-out'], [1, {}]]); } },
      2: function (mv) { base(A); put('c1b', DOWN); if (!mv) return; var a = Math.max(700, L(2, '@forbidden', 0)), b = Math.max(a + 900, L(2, '@blocks', 0)); v.move('c1a', true, [[0, ST(A)], [a, ST(A), v.IO], [a + 420, NEAR(A)], [a + 440, mix(NEAR(A), { o: 0 })]]); v.move('c1b', true, [[0, mix(NEAR(A), { o: 0 })], [a + 420, mix(NEAR(A), { o: 0 })], [a + 440, NEAR(A)], [b, NEAR(A), 'ease-in'], [b + 520, DOWN, v.OUT], [b + 660, mix(DOWN, { y: DOWN.y - 20 }), v.IN], [b + 820, DOWN]]); },
      3: function (mv) { base(A); put('c1b', DOWN); put('c1c', ST(A)); if (mv) { var a = L(3, '@words', 0); v.move('c1c', true, [[0, mix(at(A, -330, -53), { o: 0 })], [a, mix(at(A, -330, -53), { o: 0 }), v.OUT], [a + 160, at(A, -320, -53), v.IO], [a + 800, ST(A)]]); } },
      4: function (mv) { base(A); put('c1b', DOWN); put('c1d', OUT(A)); if (!mv) return; var a = Math.max(900, L(4, '@guard', 0)); v.move('c1g', true, [[0, GT(A)], [a, GT(A), v.IO], [a + 420, UP(A)], [a + 1700, UP(A), v.IO], [a + 2150, GT(A)]]); v.move('c1c', true, [[0, ST(A)], [a + 380, ST(A), v.IO], [a + 1400, OUT(A)], [a + 1650, OUT(A)], [a + 1900, mix(OUT(A), { o: 0 })]]); v.move('c1d', true, [[0, mix(OUT(A), { o: 0 })], [a + 1550, mix(OUT(A), { o: 0 })], [a + 1700, OUT(A)]]); },
      5: function (mv) { base(A); put('c1b', DOWN); put('c1d', OUT(A)); if (mv) { var a = L(5, '@customer', 0), b = Math.max(a + 900, L(5, '@thief', 0)); v.move('c1b', true, [[0, DOWN], [a, DOWN, v.IO], [a + 260, mix(DOWN, { y: DOWN.y - 24 }), v.IO], [a + 640, DOWN]]); v.move('c1d', true, [[0, OUT(A)], [b, OUT(A), v.IO], [b + 260, at(A, 262, -76, 20), v.IO], [b + 640, OUT(A)]]); } },
      6: function (mv) {
        fin(); if (!mv) return; var g = Math.max(1500, L(6, '@guards', 0)), h = g + 1500;
        [['c1s', SH, SH], ['c1f', FL, FL], ['c1g', GT, G1]].forEach(function (q) { v.move(q[0], true, [[0, q[1](A)], [150, q[1](A), v.IO], [1200, q[2](Z)]]); });
        v.move('c1b', true, [[0, DOWN], [160, DOWN], [420, mix(DOWN, { o: 0 })]]); v.move('c1h', true, [[0, mix(at(Z, 64, -260), { o: 0 })], [1100, mix(at(Z, 64, -260), { o: 0 }), v.OUT], [1500, mix(G2(Z), { y: G2(Z).y - 8 }), v.IN], [1640, G2(Z)]]);
        v.move('c1d', true, [[0, OUT(A)], [160, OUT(A)], [380, mix(OUT(A), { o: 0 })], [g + 200, mix(at(Z, -28, -53, 60), { o: 0 })], [g + 360, at(Z, -28, -53, 60)], [g + 760, at(Z, -28, -53, 60), 'ease-in'], [g + 1260, LOW, v.OUT], [g + 1400, mix(LOW, { y: LOW.y - 14 }), v.IN], [g + 1540, LOW]]);
        v.move('c1e', true, [[0, mix(IN(Z), { o: 0 })], [h, mix(IN(Z), { o: 0 }), v.OUT], [h + 200, IN(Z), v.IO], [h + 700, at(Z, -160, -53, 130), v.IO], [h + 1200, at(Z, 110, -53, 130), v.IO], [h + 1700, END(Z)]]);
      },
      7: function () { fin(); }
    } };
  };
})();
