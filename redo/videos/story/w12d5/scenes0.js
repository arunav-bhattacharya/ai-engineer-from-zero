/* Step 1, the opening, in the studio look: the app and the bank stand on one floor. The payment slides over, the answer comes back and falls off the floor, so the app sends a second payment. It lands on the first one, and both turn to clay. At the name of the topic, a solid key stands in front of the bank, and the second payment stops at it. */
(function () {
  var k = KIT, S = k.S, t = k.so, v = k.studio, L = k.when, mix = t.mix;
  var CUSTOMER = { pose: 'phone', top: '#A8596B', topD: '#8A4657', hair: '#2B211E', cut: 'long', skin: '#D9AC8C', pants: '#3F4B66', pantsD: '#323D56' }, HERE = { x: 186, y: 1000, z: 9.4 };
  var A0 = { x: 850, y: 440, z: -160, rx: -8, ry: -40, s: .86 }, A = { x: 826, y: 440, rx: -14, ry: -10, s: .92 }, Z = { x: 918, y: 330, rx: -14, ry: -12, s: .72 };
  S[1] = function () {
    var s = v.light(), pay = function (id, kind) { return v.solid(id, '$235', 138, 70, kind, { d: 70, fs: 30, r: 15 }); };
    s += v.person('c1p', CUSTOMER, { on: 0, off: 6 }, HERE) + v.tag(100, 604, 'Customer', '', { on: 1, off: 6, wait: '@customer' });
    s += v.scene(v.shade('c1g', 860, 90, .13) + v.solid('c1f', '', 770, 22, 'slate', { d: 130, r: 10 }) + v.solid('c1a', 'App', 138, 124, t.ICE, { d: 90, fs: 34, r: 20 }) + v.solid('c1b', 'Bank', 144, 164, t.ICE, { d: 90, fs: 34, r: 20 }) + pay('c1m', 'blue') + pay('c1n', 'blue') + pay('c1x', 'clay') + pay('c1y', 'clay') + v.solid('c1o', 'Paid', 112, 56, 'mint', { d: 44, fs: 27, r: 13 }) + v.solid('c1k', 'Key', 104, 190, 'blue', { d: 120, fs: 34, r: 18 }), { on: 0 }, 'c1c');
    s += v.says(326, 44, ['Please pay my', 'power bill'], { on: 1, off: 6, wait: '@pay' }, { size: 30, tail: 40 });
    s += v.sheet(384, 192, 330, 142, 'Your app', { on: 3, off: 5, wait: '@thinks' }) + v.words(416, 256, 40, ['No answer yet'], { on: 3, off: 5, wait: '@nothing' });
    s += v.sheet(384, 192, 330, 142, 'Your log', { on: 5, off: 6, wait: '@log' }) + v.words(416, 256, 40, ['0 errors'], { on: 5, off: 6, wait: '@correct' }) + v.stamp(610, 170, 'Paid two times', { on: 4, off: 6, wait: '@second' });
    s += v.name(84, 78, ['Add', 'tools'], ['They pay after a yes,', 'and only one time'], { on: 6, wait: 150 }, '@pay', 108) + v.promise(92, 474, [['The model can only ask', '@ask'], ['The limits are in code', '@limits'], ['A second try is safe', '@safe']], 7);
    var at = function (C, x, y, z) { return v.on(C, { x: x, y: y, z: z === undefined ? -10 : z }); }, HID = { x: 0, y: 0, o: 0 }, FY = 100, SH = function (C) { return { x: C.x, y: C.y + 168 * C.s, z: -280, s: C.s }; }, FL = function (C) { return at(C, 0, FY + 12, -20); }, AP = function (C) { return at(C, -290, FY - 62); }, BK = function (C) { return at(C, 290, FY - 82, -20); }, P1 = function (C) { return at(C, 128, FY - 35, 10); }, P2 = function (C) { return at(C, 128, FY - 106, 10); }, ST = function (C) { return at(C, -170, FY - 35, 10); }, KY = function (C) { return at(C, -6, FY - 95); }, STOP = function (C) { return at(C, -138, FY - 35, 10); }, HI = function (P) { return mix(P, { y: P.y - 46 }); };
    var OK0 = at(A, 180, FY - 190, 20), OK1 = at(A, 20, FY - 200, 40), LOST = { x: 806, y: 598, z: 90, rx: 24, rz: -26, s: .8 }, FELL = [['c1g', SH], ['c1f', FL], ['c1a', AP], ['c1b', BK]];
    function put(id, P) { v.move(id, false, [[0, P || HID]]); }
    function base(C) { FELL.forEach(function (q) { put(q[0], q[1](C)); }); ['c1m', 'c1n', 'c1x', 'c1y', 'c1o', 'c1k'].forEach(function (id) { put(id); }); }
    function hop(id, q, a) { v.move(id, true, [[0, q], [a, q, v.IO], [a + 260, mix(q, { y: q.y - 22, z: (q.z || 0) + 30 }), v.IO], [a + 640, q]]); }
    function twice() { base(A); put('c1o', LOST); put('c1x', P1(A)); put('c1y', P2(A)); }
    return { s: s, bare: 1, go: {
      0: function () { base(A0); },
      1: function (mv) { base(A); if (mv) { FELL.forEach(function (q) { v.move(q[0], true, [[0, q[1](A0), v.IO], [1600, q[1](A)]]); }); v.sway('c1c', 36000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: -3, x: 5 }, 'ease-in-out'], [1, { ry: 1.5 }]]); v.sway('c1p', 36000, [[0, {}, 'ease-in-out'], [.3, { s: 1.025, x: -4 }, 'ease-in-out'], [.62, { x: 3 }, 'ease-in-out'], [1, {}]]); } },
      2: function (mv) {
        base(A); put('c1m', P1(A)); put('c1o', LOST); if (!mv) return; var a = L(2, '@sends', 0), b = L(2, '@answer', 0), c = Math.max(b + 1100, L(2, '@lost', -100));
        v.move('c1m', true, [[0, mix(ST(A), { o: 0, s: .5 })], [a, mix(ST(A), { o: 0, s: .5 }), v.OUT], [a + 420, HI(ST(A)), v.IO], [a + 1500, HI(P1(A)), v.IN], [a + 1720, P1(A)]]);
        v.move('c1o', true, [[0, mix(OK0, { o: 0, s: .4 })], [b, mix(OK0, { o: 0, s: .4 }), v.OUT], [b + 360, OK0, v.IO], [b + 1000, OK1], [c, OK1, 'ease-in'], [c + 620, LOST, v.OUT], [c + 760, mix(LOST, { y: LOST.y - 16 }), v.IN], [c + 900, LOST]]);
      },
      3: function (mv) { base(A); put('c1m', P1(A)); put('c1o', LOST); if (mv) hop('c1a', AP(A), L(3, '@tries', 0)); },
      4: function (mv) {
        twice(); if (!mv) return; var a = L(4, '@pays', -300), d = a + 1720;
        v.move('c1n', true, [[0, mix(ST(A), { o: 0, s: .5 })], [a, mix(ST(A), { o: 0, s: .5 }), v.OUT], [a + 420, HI(ST(A)), v.IO], [a + 1400, HI(P2(A)), v.IN], [d, P2(A)], [d + 100, mix(P2(A), { o: 0 })]]);
        v.move('c1m', true, [[0, P1(A)], [d, P1(A)], [d + 100, mix(P1(A), { o: 0 })]]); v.move('c1x', true, t.comes(P1(A), d - 60, [[d + 300, P1(A)]])); v.move('c1y', true, t.comes(P2(A), d - 60, [[d + 300, P2(A)]]));
      },
      5: function () { twice(); },
      6: function (mv) {
        base(Z); put('c1m', P1(Z)); put('c1k', KY(Z)); put('c1n', STOP(Z)); if (!mv) return; var g = Math.max(2500, L(6, '@one', -300));
        FELL.forEach(function (q) { v.move(q[0], true, [[0, q[1](A)], [300, q[1](A), v.IO], [1300, q[1](Z)]]); });
        [['c1x', P1(A)], ['c1y', P2(A)], ['c1o', LOST]].forEach(function (q) { v.move(q[0], true, [[0, q[1]], [240, q[1], v.IO], [700, mix(q[1], { s: .001 })]]); });
        v.move('c1m', true, [[0, mix(P1(Z), { s: .001 })], [1200, mix(P1(Z), { s: .001 }), v.OUT], [1700, P1(Z)]]);
        v.move('c1k', true, v.drop(KY(Z), 1500, 700, 220));
        v.move('c1n', true, [[0, mix(ST(Z), { s: .001, x: ST(Z).x - 30 })], [g - 400, mix(ST(Z), { s: .001, x: ST(Z).x - 30 }), v.OUT], [g, mix(ST(Z), { x: ST(Z).x - 30 }), 'cubic-bezier(.5,0,.9,.6)'], [g + 420, mix(STOP(Z), { x: STOP(Z).x + 6 }), v.OUT], [g + 740, mix(STOP(Z), { x: STOP(Z).x - 20 }), v.IO], [g + 1150, STOP(Z)]]);
      },
      7: function () { base(Z); put('c1m', P1(Z)); put('c1k', KY(Z)); put('c1n', STOP(Z)); }
    } };
  };
})();
