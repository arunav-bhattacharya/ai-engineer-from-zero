/* Step 1, the opening, in the studio look: a machine sorts tickets into three boxes of glass. It carries the ticket about the stolen account past the box Fraud and drops it into the box Passwords. Other tickets fall on it, and it turns to clay. The box Fraud stays empty. Then the name, Classifier, and the promise. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when, BW = 212, BH = 222, XB = [-236, 0, 236], BY = 74;
  var A0 = { x: 800, y: 350, z: -300, ry: -46, rx: 7 }, A = { x: 806, y: 344, ry: -20, rx: 7, s: .9 }, C = { x: 914, y: 372, ry: -24, rx: 7, s: .8 };
  var HERE = { x: 186, y: 1000, z: 9.4 }, CUSTOMER = { pose: 'phone', top: '#8A6E95', topD: '#725A7D', skin: '#E3B394', skinD: '#CC9A7B', hair: '#8A4B2E', cut: 'bun', pants: '#2A3350', pantsD: '#212940' };
  S[1] = function () {
    var s = t.light(), SLAB = [['Link expired', 10], ['No code', -9], ['Locked out', 7]];
    s += t.person('q1p', CUSTOMER, { on: 0, off: 5 }, HERE) + t.person('q1q', Object.assign({}, CUSTOMER, { mood: 'sad' }), { on: 3, off: 5, wait: '@waits' }, HERE);
    s += t.tag(100, 604, 'Customer', '', { on: 0, off: 5 });
    s += t.scene(t.shade('q1f', 900, 100, .14) + '<div class="a d3" id="q1w" style="left:0;top:0">' + t.solid('q1r', '', 760, 18, 'slate', { d: 40, r: 9 })
      + XB.map(function (x, i) { return t.glass('q1g' + i, BW, BH, '', { d: 104, r: 24, e: 7 }); }).join('') + ['Fees', 'Fraud', 'Passwords'].map(function (q, i) { return t.solid('q1n' + i, q, 190, 50, 'slate', { d: 24, fs: 27, r: 14 }); }).join('')
      + t.solid('q1a', 'Email changed', 184, 62, 'blue', { d: 46, fs: 25 }) + t.solid('q1x', 'Email changed', 184, 62, 'clay', { d: 46, fs: 25 })
      + SLAB.map(function (q, i) { return t.solid('q1s' + i, q[0], 174, 42, 'slate', { d: 46, fs: 24 }); }).join('') + t.solid('q1m', 'AI model', 176, 66, 'blue', { d: 64, fs: 28, r: 16 }) + t.solid('q1h', '', 26, 26, 'blue', { d: 30, r: 5 }) + '</div>', { on: 0 }, 'q1z');
    s += t.says(326, 40, ['Someone changed my email.', 'I cannot log in.'], { on: 1, off: 5, wait: '@someone' }, { size: 30, tail: 40 }) + t.typing('q1d', 356, 74, { on: 1, off: '1@someone', wait: 600 });
    s += t.stamp(960, 92, 'Wrong box', { on: 4, off: 5, wait: 0 }, 5);
    s += t.name(84, 92, ['Classifier'], ['It gives each text one label', 'from a fixed set'], { on: 5, wait: 700 }, '@gives', 108);
    s += t.promise(92, 400, [['Write rules for the labels', '@rules'], ['Test it with known answers', '@test'], ['Count the dangerous mistakes', '@dangerous']], 6);
    var RY = -170, MY = -170, HY = -124, TY = -78, foot = function (P) { return { x: 640 + (P.x - 640) * 1.1, y: P.y + 208 * (P.s || 1), z: -220, s: P.s || 1 }; };
    var floor = BY + BH / 2 - 42, IN = { x: XB[2], y: floor, z: -34 }, PILE = SLAB.map(function (q, i) { return { x: XB[2] + [4, -5, 3][i], y: floor - 56 - i * 47, z: -34, rz: q[1] * .35 }; }), HOME = -330;
    // n = 0: nothing; 2: the ticket lies in the wrong box; 3: the others lie on it
    function rest(P, n) {
      t.move('q1w', false, [[0, P]]); t.move('q1f', false, [[0, foot(P)]]); t.move('q1r', false, [[0, { x: 0, y: RY, z: -44 }]]); XB.forEach(function (x, i) { t.move('q1g' + i, false, [[0, { x: x, y: BY, z: 0 }]]); t.move('q1n' + i, false, [[0, { x: x, y: BY + BH / 2 + 34, z: 6 }]]); });
      t.move('q1m', false, [[0, { x: n ? XB[2] : HOME, y: MY, z: -20 }]]); t.move('q1h', false, [[0, { x: n ? XB[2] : HOME, y: HY, z: -30 }]]);
      t.move('q1a', false, [[0, n === 2 ? IN : { x: HOME, y: TY, z: -34, o: 0 }]]); t.move('q1x', false, [[0, n > 2 ? IN : { x: 0, y: 0, o: 0 }]]); PILE.forEach(function (p, i) { t.move('q1s' + i, false, [[0, n > 2 ? p : { x: 0, y: 0, o: 0 }]]); });
    }
    var walk = function (mv, P, Q, d, ms) { t.move('q1w', mv, [[0, P], [d, P, t.IO], [d + ms, Q]]); t.move('q1f', mv, [[0, foot(P)], [d, foot(P), t.IO], [d + ms, foot(Q)]]); };
    var ride = function (id, mv, y, z, a, b, c, d) { t.move(id, mv, [[0, { x: HOME, y: y, z: z }], [a, { x: HOME, y: y, z: z }, t.IO], [b, { x: XB[1], y: y, z: z }], [c, { x: XB[1], y: y, z: z }, t.IO], [d, { x: XB[2], y: y, z: z }]]); };
    return { s: s, bare: 1, go: {
      0: function () { rest(A0, 0); },
      1: function (mv) {
        rest(A, 0); t.move('q1w', mv, [[0, A0, t.OUT], [1500, A]]); t.move('q1f', mv, [[0, foot(A0), t.OUT], [1500, foot(A)]]); t.dots('q1d', mv, 600 * k.RATE, 2600);
        var a = L(1, '@email', 200), H = { x: HOME, y: TY, z: -34 }; t.move('q1a', mv, [[0, Object.assign({}, H, { x: HOME - 120, y: TY - 60, z: 160, o: 0 })], [a, Object.assign({}, H, { x: HOME - 120, y: TY - 60, z: 160, o: 0 }), t.OUT], [a + 900, H]]); if (!mv) t.move('q1a', false, [[0, H]]);
        if (mv) { t.sway('q1z', 34000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: -3, x: 4 }, 'ease-in-out'], [1, { ry: 1.5 }]]); ['q1p', 'q1q'].forEach(function (id) { t.sway(id, 34000, [[0, {}, 'ease-in-out'], [.3, { s: 1.025, x: -4 }, 'ease-in-out'], [.62, { x: 3 }, 'ease-in-out'], [1, {}]]); }); }
      },
      2: function (mv) {      // it stops above the right box, goes on, and drops the ticket into the wrong one
        rest(A, 2); var a = L(2, '@reads', 0), b = a + 1100, d = Math.max(b + 1500, L(2, '@wrong', 200)), c = d - 1000; ride('q1m', mv, MY, -20, a, b, c, d); ride('q1h', mv, HY, -30, a, b, c, d);
        if (mv) t.move('q1a', true, [[0, { x: HOME, y: TY, z: -34 }], [a, { x: HOME, y: TY, z: -34 }, t.IO], [b, { x: XB[1], y: TY, z: -34 }], [c, { x: XB[1], y: TY, z: -34 }, t.IO], [d, { x: XB[2], y: TY, z: -34 }], [d + 160, { x: XB[2], y: TY, z: -34 }, t.IN], [d + 560, IN, t.OUT], [d + 650, Object.assign({}, IN, { y: IN.y - 9 }), t.IN], [d + 740, IN]]);
      },
      3: function (mv) {      // the others fall on it, and it turns to clay
        rest(A, 3); if (!mv) return; var w = L(3, '@waits', 0); t.move('q1a', true, [[0, IN], [w - 40, IN], [w + 260, Object.assign({}, IN, { o: 0 })]]); t.move('q1x', true, [[0, Object.assign({}, IN, { o: 0 })], [w - 60, Object.assign({}, IN, { o: 0 })], [w + 200, IN]]);
        PILE.forEach(function (p, i) { var z = w + 500 + i * 620; t.move('q1s' + i, true, [[0, Object.assign({}, p, { y: TY - 20, o: 0 })], [z, Object.assign({}, p, { y: TY - 20, o: 0 }), t.IN], [z + 420, p, t.OUT], [z + 500, Object.assign({}, p, { y: p.y - 7 }), t.IN], [z + 580, p]]); });
      },
      4: function (mv) { rest(A, 3); t.glow('q1g1r', mv, L(4, '@fraud', 100), 2400); },
      5: function (mv) { rest(C, 3); walk(mv, A, C, 330, 1000); },
      6: function (mv) { rest(C, 3); t.glow('q1g1r', mv, L(6, '@rules', 0), 1600); }
    } };
  };
})();
