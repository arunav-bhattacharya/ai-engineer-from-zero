/* Step 1, the opening, in the studio look: the rule is a thin card that stands in front of the late fee. The message of the customer pushes it, the card falls over like a domino, and the fee is pushed off the floor. At the name of the topic, a thick block of code stands in the same place, and the message stops at it. */
(function () {
  var k = KIT, S = k.S, t = k.so, v = k.studio, L = k.when, mix = t.mix;
  var CUSTOMER = { pose: 'phone', top: '#C39A5B', topD: '#A47E45', hair: '#8A4B2E', cut: 'crop', skin: '#D8A98A', pants: '#3F4B66', pantsD: '#323D56' }, HERE = { x: 186, y: 1000, z: 9.4 };
  var A0 = { x: 846, y: 440, z: -140, rx: -8, ry: -42, s: .88 }, A = { x: 826, y: 440, rx: -14, ry: -10, s: .92 }, Z = { x: 922, y: 330, rx: -14, ry: -12, s: .74 };
  S[1] = function () {
    var s = v.light(), rule = function (id, kind) { return v.solid(id, 'Rule:<br>one a<br>year', 112, 176, kind, { d: 26, fs: 30, r: 13 }); };
    s += v.person('c1p', CUSTOMER, { on: 0, off: 6 }, HERE) + v.tag(100, 604, 'Customer', '', { on: 1, off: 6, wait: '@customer' });
    s += v.scene(v.shade('c1g', 860, 90, .13) + v.solid('c1f', '', 760, 22, 'slate', { d: 120, r: 10 }) + rule('c1r', 'violet') + rule('c1x', 'clay') + v.solid('c1b', 'Rule<br>in code', 150, 190, 'blue', { d: 130, fs: 32, r: 18 }) + v.solid('c1e', 'Late fee<br>$25', 150, 110, t.ICE, { d: 80, fs: 30, r: 18 }) + v.solid('c1m', 'Your manager<br>said yes', 200, 104, 'sky', { d: 60, fs: 27, r: 18 }), { on: 0 }, 'c1c');
    s += v.says(326, 44, ['Please remove', 'my late fee'], { on: 1, off: 6, wait: '@asks' }, { size: 30, tail: 40 });
    s += v.sheet(384, 192, 300, 176, 'Help bot', { on: 4, off: 6, wait: '@check' }, 1) + v.words(416, 254, 42, ['Done! Your', 'fee is gone'], { on: 4, off: 6, wait: '@removes' }) + v.stamp(610, 168, '19 of 20 times', { on: 5, off: 6, wait: '@nineteen' });
    s += v.name(84, 78, ['Workflow', 'or agent?'], ['Who picks the next step:', 'your code or the model?'], { on: 6, wait: 150 }, '@who', 98) + v.promise(92, 474, [['See both designs', '@both'], ['Put the rule into code', '@code'], ['Learn when an agent is right', '@agent']], 7);
    var at = function (C, x, y, z) { return v.on(C, { x: x, y: y, z: z === undefined ? -10 : z }); }, HID = { x: 0, y: 0, o: 0 }, FY = 100, SH = function (C) { return { x: C.x, y: C.y + 168 * C.s, z: -280, s: C.s }; }, FL = function (C) { return at(C, 0, FY + 12, -20); }, RU = function (C) { return at(C, 20, FY - 88); }, M = function (C, x) { return at(C, x, FY - 52); }, E = function (C) { return at(C, 236, FY - 55); }, CB = function (C) { return at(C, 34, FY - 95); };
    var LIE = mix(at(A, 20 + 56 + 88, FY - 56), { rz: 90 }), TILT = mix(at(A, 60, FY - 94), { rz: 26 }), OUT = at(A, 350, FY - 55), GONE = { x: 1122, y: 592, z: 40, rx: 20, rz: 12, s: .72 };
    function put(id, P) { v.move(id, false, [[0, P || HID]]); }
    function base(C) { put('c1g', SH(C)); put('c1f', FL(C)); put('c1b'); put('c1x'); put('c1r', RU(C)); put('c1e', E(C)); put('c1m'); }
    function fallen() { put('c1r'); put('c1x', LIE); put('c1e', GONE); put('c1m', M(A, -116)); }
    return { s: s, bare: 1, go: {
      0: function () { base(A0); },
      1: function (mv) { base(A); if (mv) { [['c1g', SH], ['c1f', FL], ['c1r', RU], ['c1e', E]].forEach(function (q) { v.move(q[0], true, [[0, q[1](A0), v.IO], [1500, q[1](A)]]); }); v.sway('c1c', 36000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: -3, x: 5 }, 'ease-in-out'], [1, { ry: 1.5 }]]); v.sway('c1p', 36000, [[0, {}, 'ease-in-out'], [.3, { s: 1.025, x: -4 }, 'ease-in-out'], [.62, { x: 3 }, 'ease-in-out'], [1, {}]]); } },
      2: function (mv) { base(A); if (mv) { v.move('c1r', true, hopp(RU(A), L(2, '@rule', 0))); } },
      3: function (mv) { base(A); put('c1m', M(A, -262)); if (mv) v.move('c1m', true, v.drop(M(A, -262), L(3, '@manager', 200), 700, 200)); },
      4: function (mv) {
        base(A); fallen(); if (!mv) return; var a = L(4, '@check', 0), h = a + 520, d = h + 620;
        v.move('c1m', true, [[0, M(A, -262)], [a, M(A, -262), 'cubic-bezier(.5,0,.9,.6)'], [h, M(A, -138), v.OUT], [h + 600, M(A, -116)]]);
        v.move('c1r', true, [[0, RU(A)], [h - 30, RU(A), 'ease-in'], [h + 260, TILT, 'ease-in'], [d, LIE], [d + 60, LIE], [d + 200, mix(LIE, { o: 0 })]]);
        v.move('c1x', true, t.comes(LIE, d, [[d + 260, LIE]]));
        v.move('c1e', true, [[0, E(A)], [h + 330, E(A), v.OUT], [d + 100, OUT, 'ease-in'], [d + 300, mix(OUT, { x: OUT.x + 34, y: OUT.y + 22, rz: 16 }), 'ease-in'], [d + 760, GONE, v.OUT], [d + 880, mix(GONE, { y: GONE.y - 14 }), v.IN], [d + 1010, GONE]]);
      },
      5: function () { base(A); fallen(); },
      6: function (mv) {
        base(Z); put('c1r'); put('c1b', CB(Z)); put('c1m', M(Z, -152)); if (!mv) return; var g = Math.max(2500, L(6, '@who', 0));
        [['c1g', SH], ['c1f', FL]].forEach(function (q) { v.move(q[0], true, [[0, q[1](A)], [300, q[1](A), v.IO], [1300, q[1](Z)]]); });
        v.move('c1x', true, [[0, LIE], [240, LIE, v.IO], [700, mix(LIE, { s: .001 })]]); v.move('c1e', true, [[0, GONE], [240, GONE, v.IO], [700, mix(GONE, { s: .001 })], [1200, mix(E(Z), { s: .001 }), v.OUT], [1700, E(Z)]]);
        v.move('c1b', true, v.drop(CB(Z), 1500, 700, 220));
        v.move('c1m', true, [[0, M(A, -116)], [300, M(A, -116), v.IO], [1300, M(Z, -280)], [g, M(Z, -280), 'cubic-bezier(.5,0,.9,.6)'], [g + 460, M(Z, -138), v.OUT], [g + 760, M(Z, -176), v.IO], [g + 1200, M(Z, -152)]]);
      },
      7: function () { base(Z); put('c1r'); put('c1b', CB(Z)); put('c1m', M(Z, -152)); }
    } };
    function hopp(q, a) { return [[0, q], [a, q, v.IO], [a + 260, mix(q, { y: q.y - 20, z: (q.z || 0) + 40 }), v.IO], [a + 640, q]]; }
  };
})();
