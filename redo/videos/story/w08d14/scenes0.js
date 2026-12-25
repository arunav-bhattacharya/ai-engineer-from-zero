/* Step 1, the opening, in the studio look: the money of the answer goes over a floor, through the gate of the check, and it lands on the wrong company. The box of the right company stays empty. At the name of the topic, three solid layers come together around the model. */
(function () {
  var k = KIT, S = k.S, t = k.so, v = k.studio, L = k.when, mix = t.mix;
  var CUSTOMER = { pose: 'phone', top: '#6F8F6B', topD: '#587455', hair: '#C3B8A6', cut: 'crop', skin: '#D8A98A', beard: 1, pants: '#3F4B66', pantsD: '#323D56' }, HERE = { x: 186, y: 1000, z: 9.4 };
  var A0 = { x: 850, y: 440, z: -160, rx: -8, ry: -40, s: .86 }, A = { x: 826, y: 482, rx: -14, ry: -10, s: .92 }, Z = { x: 930, y: 356, rx: -16, ry: -16, s: .92 };
  S[1] = function () {
    var s = v.light(), pay = function (id, kind) { return v.solid(id, '$41.75', 134, 66, kind, { d: 66, fs: 29, r: 15 }); }, gate = function (id, kind) { return v.solid(id, 'Check', 116, 176, kind, { d: 46, fs: 31, r: 18 }); }, slab = function (id, tx, kind) { return v.solid(id, tx, 400, 78, kind, { d: 190, fs: 34, r: 20 }); };
    s += v.person('c1p', CUSTOMER, { on: 0, off: 6 }, HERE) + v.tag(100, 604, 'Customer', '', { on: 1, off: 6, wait: '@customer' });
    s += v.scene(v.shade('c1g', 860, 90, .13) + v.solid('c1f', '', 770, 22, 'slate', { d: 130, r: 10 }) + v.solid('c1c', 'City<br>Power', 146, 108, t.ICE, { d: 84, fs: 30, r: 18 }) + v.solid('c1w', 'Metro<br>Water', 146, 108, 'sky', { d: 84, fs: 30, r: 18 }) + gate('c1a', 'blue') + gate('c1b', 'mint') + pay('c1m', 'sand') + pay('c1x', 'clay') + slab('c1h', 'Harness', 'sky') + slab('c1l', 'Loop', 'blue') + slab('c1r', 'Graph', 'violet') + v.solid('c1o', 'Model', 170, 92, t.ICE, { d: 100, fs: 34, r: 20 }), { on: 0 }, 'c1s');
    s += v.says(326, 44, ['Did my payment', 'go through?'], { on: 1, off: 6, wait: '@did' }, { size: 30, tail: 40 });
    s += v.sheet(384, 192, 380, 170, 'Your agent', { on: 2, off: 6, wait: '@answers' }, 1) + v.words(416, 252, 34, ['It failed. Pay', '$41.75 to City Power'], { on: 2, off: 6, wait: '@failed' }) + v.stamp(680, 170, 'Wrong company', { on: 5, off: 6, wait: '@wrong' });
    s += v.name(84, 78, ['Harness,', 'loop, graph'], ['Three parts around', 'the model'], { on: 6, wait: 150 }, '@three', 92) + v.promise(92, 474, [['Write what done means', '@done'], ['Add one part at a time', '@add'], ['Test the check itself', '@test']], 7);
    var at = function (C, x, y, z) { return v.on(C, { x: x, y: y, z: z === undefined ? -10 : z }); }, HID = { x: 0, y: 0, o: 0 }, FY = 100, SH = function (C) { return { x: C.x, y: C.y + 168 * C.s, z: -280, s: C.s }; }, FL = function (C) { return at(C, 0, FY + 12, -20); }, CP = function (C) { return at(C, 118, FY - 54); }, MW = function (C) { return at(C, 292, FY - 54); }, GT = function (C) { return at(C, -98, FY - 88); }, M0 = function (C) { return at(C, -290, FY - 33, 20); }, M1 = function (C) { return at(C, 118, FY - 141, 10); }, HI = function (P, d) { return mix(P, { y: P.y - (d || 40) }); }, AL = [['c1g', SH], ['c1f', FL], ['c1c', CP], ['c1w', MW], ['c1a', GT]];
    var SL = ['c1h', 'c1l', 'c1r'], LY = function (i) { return at(Z, 0, 96 - i * 84, 0); }, MO = at(Z, 0, -168, 0);
    function put(id, P) { v.move(id, false, [[0, P || HID]]); }
    function base(C) { AL.forEach(function (q) { put(q[0], q[1](C)); }); ['c1b', 'c1m', 'c1x', 'c1o'].concat(SL).forEach(function (id) { put(id); }); }
    function passed() { base(A); put('c1a'); put('c1b', GT(A)); }
    function layers() { AL.forEach(function (q) { put(q[0]); }); ['c1b', 'c1m', 'c1x'].forEach(function (id) { put(id); }); put('c1g', { x: Z.x, y: Z.y + 150, z: -240, s: .7 }); SL.forEach(function (id, i) { put(id, LY(i)); }); put('c1o', MO); }
    return { s: s, bare: 1, go: {
      0: function () { base(A0); },
      1: function (mv) { base(A); if (mv) { AL.forEach(function (q) { v.move(q[0], true, [[0, q[1](A0), v.IO], [1600, q[1](A)]]); }); v.sway('c1s', 36000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: -3, x: 5 }, 'ease-in-out'], [1, { ry: 1.5 }]]); v.sway('c1p', 36000, [[0, {}, 'ease-in-out'], [.3, { s: 1.025, x: -4 }, 'ease-in-out'], [.62, { x: 3 }, 'ease-in-out'], [1, {}]]); } },
      2: function (mv) { base(A); put('c1m', M0(A)); if (mv) v.move('c1m', true, v.drop(M0(A), L(2, '@pay', 0), 700, 180)); },
      3: function (mv) { base(A); put('c1m', M0(A)); if (mv) { var q = GT(A), m = [[0, q]], z = 0; ['@format', '@status', '@amount', '@sources'].forEach(function (w) { var a = Math.max(z, L(3, w, 0)); z = a + 380; m.push([a, q, v.IO], [a + 170, HI(q, 14), v.IO], [a + 360, q]); }); v.move('c1a', true, m); } },
      4: function (mv) {
        passed(); put('c1m', M1(A)); if (!mv) return; var a = L(4, '@correct', 0), b = Math.max(a + 700, L(4, '@yes', 0)), q = GT(A), w = at(A, -98, FY - 230, 20);
        v.move('c1a', true, t.goes(q, a)); v.move('c1b', true, t.comes(q, a, [[a + 260, HI(q, 16), v.IO], [a + 620, q]]));
        v.move('c1m', true, [[0, M0(A)], [b, M0(A), v.OUT], [b + 600, w, v.IO], [b + 1300, HI(M1(A), 44), v.IN], [b + 1560, M1(A)]]);
      },
      5: function (mv) { passed(); put('c1x', M1(A)); if (!mv) return; var a = L(5, '@metro', 0), b = L(5, '@wrong', -200), q = MW(A); v.move('c1w', true, [[0, q], [a, q, v.IO], [a + 260, HI(q, 24), v.IO], [a + 700, q]]); v.move('c1m', true, [[0, M1(A)], [b, M1(A)], [b + 100, mix(M1(A), { o: 0 })]]); v.move('c1x', true, t.comes(M1(A), b, [[b + 300, M1(A)]])); },
      6: function (mv) {
        layers(); if (!mv) return; var h = Math.max(1400, L(6, '@harness', -300)), gg = Math.max(h + 800, L(6, '@graph', 1100));
        [['c1f', FL(A)], ['c1c', CP(A)], ['c1w', MW(A)], ['c1b', GT(A)], ['c1x', M1(A)]].forEach(function (q) { v.move(q[0], true, [[0, q[1]], [200, q[1], v.IO], [720, mix(q[1], { s: .001 })], [760, mix(q[1], { s: .001, o: 0 })]]); });
        v.move('c1o', true, [[0, mix(MO, { o: 0, s: .4, y: Z.y + 60 })], [700, mix(MO, { o: 0, s: .4, y: Z.y + 60 }), v.OUT], [1300, mix(MO, { y: Z.y + 60 }), v.IO], [h, mix(MO, { y: Z.y + 60 }), v.IO], [h + 600, mix(MO, { y: Z.y - 160 }), v.IO], [gg, MO]]);
        ['@harness', '@loop', '@graph'].forEach(function (w, i) { v.move(SL[i], true, v.slide(LY(i), L(6, w, 0), 760, i % 2 ? 300 : -300)); });
      },
      7: function () { layers(); }
    } };
  };
})();
