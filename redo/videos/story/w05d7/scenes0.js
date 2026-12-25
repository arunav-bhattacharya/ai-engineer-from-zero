/* Step 1, the opening, in the studio look: a track leads from the search to the AI model, and its middle is missing. The card with the right page slides into the gap, turns to clay and falls. The model answers from its memory, and the answer is wrong. At the name of the topic, the missing piece comes in, and the page reaches the model. */
(function () {
  var k = KIT, S = k.S, t = k.so, v = k.studio, L = k.when, mix = t.mix;
  var CUSTOMER = { pose: 'phone', top: '#5E9698', topD: '#4A7C7E', hair: '#2B2B33', cut: 'short', skin: '#A97C5F', pants: '#3F4B66', pantsD: '#323D56' }, HERE = { x: 186, y: 1000, z: 9.4 };
  var A0 = { x: 860, y: 452, z: -140, rx: -8, ry: -44, s: .9 }, A = { x: 846, y: 492, rx: -15, ry: -13, s: .92 }, Z = { x: 926, y: 340, rx: -15, ry: -13, s: .73 };
  S[1] = function () {
    var s = v.light(), card = function (id, kind) { return v.solid(id, 'No credit<br>cards', 172, 96, kind, { d: 20, fs: 30, r: 18 }); };
    s += v.person('c1p', CUSTOMER, { on: 0, off: 6 }, HERE) + v.person('c1q', Object.assign({}, CUSTOMER, { mood: 'sad' }), { on: 5, off: 6, wait: '@wrong' }, HERE);
    s += v.tag(100, 604, 'Customer', '', { on: 1, off: 6, wait: '@customer' });
    s += v.scene(v.shade('c1g', 900, 90, .13) + t.track('c1') + card('c1h', 'blue') + card('c1k', 'clay'), { on: 0 }, 'c1c');
    s += v.says(326, 44, ['Can I pay with', 'a credit card?'], { on: 1, off: 6, wait: '@can' }, { size: 30, tail: 40 });
    s += v.note(560, 290, 'It finds the right page', { on: 2, off: 3, wait: '@finds' });
    s += v.sheet(384, 192, 360, 178, 'Help bot', { on: 4, off: 6, wait: '@model' }, 1) + v.typing('c1d', 418, 294, { on: 4, off: '4@yes', wait: '@model+200' });
    s += v.words(416, 254, 42, ['Yes, with Visa', 'or Mastercard'], { on: 4, off: 6, wait: '@yes' }) + v.sure(680, 208, { on: 5, off: 6, wait: '@sure' }) + v.stamp(762, 190, 'Wrong', { on: 5, off: 6, wait: '@wrong' });
    s += v.name(84, 78, ['Grounded', 'answer'], ['The model writes only', 'from the pages that you give'], { on: 6, wait: 150 }, '@model', 102) + v.promise(92, 474, [['Connect search and model', '@connect'], ['Let the bot refuse', '@refuse'], ['Show its real sources', '@show']], 7);
    var at = function (C, x, y, z) { return t.trackAt(C, x, y, z); }, IN = at(A, -296, 12, -44), OUT = at(A, -150, 14, 0), EDGE = at(A, -58, 14, 0), GOAL = at(Z, 142, 14, 0), F = { x: 790, y: 588, z: 50, rx: 34, rz: -8, s: .92 }, FZ = { x: 836, y: 560, z: 40, rx: 30, rz: -8, s: .78 };
    function place(C, mid) { t.trackList('c1', C, function () { return mid; }).forEach(function (b) { v.move(b.id, false, [[0, b.at(0) || { x: 0, y: 0, o: 0 }]]); }); v.move('c1g', false, [[0, { x: C.x, y: C.y + 150 * C.s, z: -260, s: C.s }]]); }
    function cards(h, c) { v.move('c1h', false, [[0, h || { x: 0, y: 0, o: 0 }]]); v.move('c1k', false, [[0, c || { x: 0, y: 0, o: 0 }]]); }
    function walk(mv, P, Q, a, ms) { if (!mv) return; t.trackList('c1', P, function () { return 0; }).slice(0, 4).forEach(function (b, i) { v.move(b.id, true, [[0, b.at(0)], [a, b.at(0), v.IO], [a + ms, t.trackList('c1', Q, function () { return 0; })[i].at(0)]]); }); v.move('c1g', true, [[0, { x: P.x, y: P.y + 150 * P.s, z: -260, s: P.s }], [a, { x: P.x, y: P.y + 150 * P.s, z: -260, s: P.s }, v.IO], [a + ms, { x: Q.x, y: Q.y + 150 * Q.s, z: -260, s: Q.s }]]); }
    function nudge(mv, P, a) { if (mv) v.move('c1k', true, [[0, P], [a, P, v.IO], [a + 300, mix(P, { y: P.y - 26, z: P.z + 50, rx: 18, rz: -3 }), v.IO], [a + 860, P]]); }
    return { s: s, bare: 1, go: {
      0: function () { place(A0, 0); cards(); },
      1: function (mv) { place(A, 0); cards(); walk(mv, A0, A, 0, 1500); if (mv) { v.sway('c1c', 36000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: -3, x: 5 }, 'ease-in-out'], [1, { ry: 1.5 }]]); ['c1p', 'c1q'].forEach(function (id) { v.sway(id, 36000, [[0, {}, 'ease-in-out'], [.3, { s: 1.025, x: -4 }, 'ease-in-out'], [.62, { x: 3 }, 'ease-in-out'], [1, {}]]); }); } },
      2: function (mv) { place(A, 0); cards(OUT); if (mv) { var a = L(2, '@finds', 0); v.move('c1h', true, [[0, mix(IN, { o: 0 })], [a, mix(IN, { o: 0 })], [a + 60, IN, v.OUT], [a + 900, OUT]]); } },
      3: function (mv) {
        place(A, 0); cards(0, F); if (!mv) return; var a = L(3, '@page', 0), f = L(3, '@never', 0), tip = mix(EDGE, { x: EDGE.x + 34, y: EDGE.y + 10, rz: 16 });
        v.move('c1h', true, [[0, OUT], [a, OUT, v.IO], [f, EDGE, 'ease-in-out'], [f + 300, tip], [f + 340, mix(tip, { o: 0 })]]);
        v.move('c1k', true, [[0, mix(tip, { o: 0 })], [f + 180, mix(tip, { o: 0 })], [f + 310, tip, v.IN], [f + 820, F, v.OUT], [f + 950, mix(F, { y: F.y - 18, rx: 26 }), v.IN], [f + 1090, F]]);
      },
      4: function (mv) { place(A, 0); cards(0, F); v.dots('c1d', mv, L(4, '@model', 200) * k.RATE, 2000); },
      5: function (mv) { place(A, 0); cards(0, F); nudge(mv, F, L(5, '@wrong', -300)); },
      6: function (mv) {
        place(Z, 1); cards(GOAL); if (!mv) return; walk(true, A, Z, 300, 1100); var a = L(6, '@cure', 900), M = at(Z, 0, 74), g = L(6, '@only', 0), START = at(Z, -150, 14, 0);
        v.move('c1m', true, v.drop(M, Math.max(1500, a), 700, 190)); v.move('c1k', true, [[0, F], [300, F, v.IO], [1300, FZ], [g - 700, FZ], [g - 500, mix(FZ, { o: 0 })]]);
        v.move('c1h', true, [[0, mix(START, { o: 0 })], [g - 500, mix(START, { o: 0 })], [g - 300, START, v.IO], [g + 1500, GOAL]]);
      },
      7: function () { place(Z, 1); cards(GOAL); }
    } };
  };
})();
