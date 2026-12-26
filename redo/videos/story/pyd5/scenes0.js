/* Step 1, the opening, in the studio look: the support screen is a solid board with three places. The first answer lands, the second one is an error, and the board falls flat with all that it holds. At the name of the topic, the board stands again, three answers come at the same time, the bad one goes back and comes again in green. */
(function () {
  var k = KIT, S = k.S, t = k.so, v = k.studio, L = k.when, mix = t.mix;
  var CUSTOMER = { pose: 'phone', top: '#B0757C', topD: '#935C64', hair: '#241D1B', cut: 'long', skin: '#9A6B50', pants: '#3F4B66', pantsD: '#323D56' }, HERE = { x: 186, y: 1000, z: 9.4 };
  var A0 = { x: 850, y: 404, z: -200, rx: -8, ry: -40, s: .84 }, A = { x: 826, y: 404, rx: -10, ry: -14, s: .92 }, Z = { x: 948, y: 318, rx: -10, ry: -16, s: .82 }, F0 = { x: 826, y: 560, z: -60, rx: -64, ry: -4, s: .92 };
  S[1] = function () {
    var s = v.light(), row = function (id, tx, kind) { return v.solid(id, tx, 380, 78, kind, { d: 36, fs: 33, r: 17 }); };
    s += v.person('c1p', CUSTOMER, { on: 0, off: 6 }, HERE) + v.tag(100, 604, 'Customer', '', { on: 1, off: 6, wait: '@customer' });
    s += v.scene(v.shade('c1g', 640, 90, .13) + v.solid('c1f', '', 450, 340, 'slate', { d: 26, r: 30 }) + [0, 1, 2].map(function (i) { return v.solid('c1s' + i, '', 380, 78, t.ICE, { d: 8, r: 17 }); }).join('') + row('c1a', 'P-1001: settled', 'mint') + row('c1b', '503: busy', 'clay') + row('c1q', 'P-1002?', 'sky') + row('c1c', 'P-1002: pending', 'mint') + row('c1d', 'P-1003: settled', 'mint'), { on: 0 }, 'c1c0');
    s += v.says(326, 44, ['Where are my', 'three payments?'], { on: 1, off: 6, wait: '@asks' }, { size: 30, tail: 40 });
    s += v.sheet(384, 192, 272, 176, 'Support team', { on: 5, off: 6, wait: '@hears' }, 1) + v.words(416, 254, 42, ['Please call', 'again later'], { on: 5, off: 6, wait: '@please' }) + v.stamp(790, 300, 'Empty screen', { on: 4, off: 5, wait: '@empty' });
    s += v.name(84, 78, ['Errors, web', 'calls, async'], ['Python code that', 'does not give up'], { on: 6, wait: 150 }, '@python', 92) + v.promise(92, 474, [['Catch each error by its name', '@catch'], ['Set a limit, and try again', '@limit'], ['Let three calls wait together', '@wait']], 7);
    var HID = { x: 0, y: 0, o: 0 }, SH = function (C) { return { x: C.x, y: C.y + 210 * C.s, z: -260, s: C.s }; }, BD = function (C) { return v.on(C, { x: 0, y: 0, z: -30 }); }, RW = function (C, i, z) { return v.on(C, { x: 0, y: -104 + i * 104, z: z || 6 }); }, IN = function (C, i, z) { return v.on(C, { x: 0, y: -104 + i * 104, z: z || 40 }); }, FAR = function (C, i) { return mix(IN(C, i, 160), { x: C.x + 420, o: 0 }); };
    var OFF1 = { x: 700, y: 606, z: 60, rx: 18, rz: -14, s: .72 }, OFF2 = { x: 968, y: 600, z: 70, rx: 18, rz: 12, s: .72 };
    function put(id, P) { v.move(id, false, [[0, P || HID]]); }
    function base(C) { put('c1g', SH(C)); put('c1f', BD(C)); [0, 1, 2].forEach(function (i) { put('c1s' + i, RW(C, i)); }); ['c1a', 'c1b', 'c1c', 'c1d', 'c1q'].forEach(function (id) { put(id); }); }
    function flat() { put('c1g', { x: 826, y: 604, z: -260, s: .95 }); put('c1f', F0); [0, 1, 2].forEach(function (i) { put('c1s' + i); }); put('c1a', OFF1); put('c1b', OFF2); ['c1c', 'c1d', 'c1q'].forEach(function (id) { put(id); }); }
    function full(C) { base(C); put('c1a', IN(C, 0)); put('c1c', IN(C, 1)); put('c1d', IN(C, 2)); }
    function fly(C, i, a) { var Q = IN(C, i), P = FAR(C, i); return [[0, P], [a, P, v.OUT], [a + 160, mix(P, { o: 1 }), v.OUT], [a + 760, IN(C, i, 90), v.IN], [a + 960, Q]]; }
    return { s: s, bare: 1, go: {
      0: function () { base(A0); },
      1: function (mv) { base(A); if (mv) { [['c1g', SH], ['c1f', BD]].forEach(function (q) { v.move(q[0], true, [[0, q[1](A0), v.IO], [1700, q[1](A)]]); }); [0, 1, 2].forEach(function (i) { v.move('c1s' + i, true, [[0, RW(A0, i), v.IO], [1700, RW(A, i)]]); }); v.sway('c1c0', 36000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: -3, x: 5 }, 'ease-in-out'], [1, { ry: 1.5 }]]); v.sway('c1p', 36000, [[0, {}, 'ease-in-out'], [.3, { s: 1.025, x: -4 }, 'ease-in-out'], [.62, { x: 3 }, 'ease-in-out'], [1, {}]]); } },
      2: function (mv) { base(A); put('c1a', IN(A, 0)); if (mv) v.move('c1a', true, fly(A, 0, L(2, '@answer', 0))); },
      3: function (mv) { base(A); put('c1a', IN(A, 0)); put('c1b', IN(A, 1)); if (mv) { var a = L(3, '@second', -200), Q = IN(A, 1), P = FAR(A, 1), b = Math.max(a + 1500, L(3, '@busy', -500)); v.move('c1q', true, [[0, mix(Q, { o: 0 })], [a, mix(Q, { o: 0 }), v.OUT], [a + 260, IN(A, 1, 70), v.IN], [a + 460, Q], [a + 860, Q, v.IO], [a + 1360, mix(P, { o: 1 }), v.IO], [a + 1500, P]]); v.move('c1b', true, fly(A, 1, b)); } },
      4: function (mv) {
        flat(); if (!mv) return; var a = L(4, '@stops', 0);
        v.move('c1g', true, [[0, SH(A)], [a, SH(A), v.IN], [a + 700, { x: 826, y: 604, z: -260, s: .95 }]]); v.move('c1f', true, [[0, BD(A)], [a, BD(A), 'ease-in'], [a + 640, F0, v.OUT], [a + 780, mix(F0, { rx: -57 }), v.IN], [a + 920, F0]]);
        [0, 1, 2].forEach(function (i) { v.move('c1s' + i, true, [[0, RW(A, i)], [a, RW(A, i), 'ease-in'], [a + 260, mix(RW(A, i), { o: 0, rx: -40 })]]); });
        v.move('c1a', true, [[0, IN(A, 0)], [a + 60, IN(A, 0), 'ease-in'], [a + 780, OFF1, v.OUT], [a + 920, mix(OFF1, { y: OFF1.y - 22 }), v.IN], [a + 1080, OFF1]]); v.move('c1b', true, [[0, IN(A, 1)], [a + 60, IN(A, 1), 'ease-in'], [a + 700, OFF2, v.OUT], [a + 840, mix(OFF2, { y: OFF2.y - 18 }), v.IN], [a + 1000, OFF2]]);
      },
      5: function (mv) { flat(); if (mv) { var a = L(5, '@first', 0); v.move('c1a', true, [[0, OFF1], [a, OFF1, v.IO], [a + 260, mix(OFF1, { y: OFF1.y - 26 }), v.IO], [a + 640, OFF1]]); } },
      6: function (mv) {
        full(Z); if (!mv) return; var g = Math.max(1700, L(6, '@web', 0)), b = g + 1900, HB = IN(Z, 1), P = FAR(Z, 1);
        v.move('c1g', true, [[0, { x: 826, y: 604, z: -260, s: .95 }], [200, { x: 826, y: 604, z: -260, s: .95 }, v.IO], [1300, SH(Z)]]); v.move('c1f', true, [[0, F0], [200, F0, v.IO], [1300, BD(Z)]]); [0, 1, 2].forEach(function (i) { v.move('c1s' + i, true, [[0, mix(RW(Z, i), { o: 0 })], [1250, mix(RW(Z, i), { o: 0 })], [1450, RW(Z, i)]]); });
        v.move('c1b', true, [[0, OFF2], [160, OFF2], [420, mix(OFF2, { o: 0 })], [g, mix(OFF2, { o: 0 })], [g + 10, P, v.OUT], [g + 160, mix(P, { o: 1 }), v.OUT], [g + 760, IN(Z, 1, 90), v.IN], [g + 900, HB, v.OUT], [g + 1500, mix(P, { o: 1 }), v.IO], [g + 1700, P]]);
        v.move('c1a', true, [[0, OFF1], [160, OFF1], [420, mix(OFF1, { o: 0 })], [g, mix(OFF1, { o: 0 })]].concat(fly(Z, 0, g + 10).slice(1))); v.move('c1d', true, fly(Z, 2, g + 20)); v.move('c1c', true, fly(Z, 1, b));
      },
      7: function () { full(Z); }
    } };
  };
})();
