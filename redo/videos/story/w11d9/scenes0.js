/* Step 1, the opening, in the studio look: a customer asks about a fee, and the small model says AutoPay. The examples of the model stand as a wall of blocks. The equal ones fall into each other, and one row is left. Then new blocks in many colours come: real messages. */
(function () {
  var k = KIT, S = k.S, v = k.studio, t = k.b7, L = k.when, HERE = { x: 186, y: 1000, z: 9.4 }, CUST = { pose: 'phone', top: '#B4705A', topD: '#965944', hair: '#2F2624', cut: 'short', skin: '#C39372', skinD: '#A97C5F', pants: '#2A3350', pantsD: '#212940' };
  S[1] = function () {
    var s = v.light(), h = '', put = t.put, off = t.off, P = function (x, y, m) { return Object.assign({ x: x, y: y, rx: -4, ry: -18 }, m); }, C = [0, 1, 2, 3, 4, 5], R = [0, 1, 2, 3, 4, 5, 6, 7], COL = ['sky', 'mint', 'violet', 'sand', 'sky', 'mint'], X = function (c) { return 802 + c * 74; }, AT = function (c, r) { return P(X(c), 468 - r * 46); };
    var NW = []; [1, 2, 3].forEach(function (r) { C.forEach(function (c) { NW.push([c, r, [['violet', 'sand', 'mint', 'sky', 'sand', 'violet'], ['sand', 'sky', 'violet', 'mint', 'violet', 'sky'], ['mint', 'violet', 'sky', 'sand', 'mint', 'sand']][r - 1][c]]); }); });
    s += v.person('c1p', CUST, { on: 0, off: 6 }, HERE) + v.person('c1q', Object.assign({}, CUST, { mood: 'sad' }), { on: 2, off: 6, wait: '@wrong' }, HERE) + v.tag(100, 604, 'Customer', '', { on: 1, off: 6, wait: 0 });
    s += v.says(306, 40, ['Who added this fee', 'to my water bill?'], { on: 1, off: 6, wait: '@who' }, { size: 29, tail: 34 }) + v.sheet(394, 190, 316, 134, 'Small AI model', { on: 2, off: 6, wait: 0 }, 1) + v.typing('c1d', 428, 280, { on: 2, off: '2@autopay', wait: 0 }) + v.words(426, 256, 46, ['AutoPay'], { on: 2, off: 6, wait: '@autopay' }) + v.stamp(596, 306, 'Wrong', { on: 2, off: 6, wait: '@wrong' }, -5);
    h += v.shade('c1s', 560, 56, .14); C.forEach(function (c) { R.forEach(function (r) { h += v.solid('c1b' + c + r, '', 64, 36, COL[c], { d: 60, r: 10 }); }); }); NW.forEach(function (q, i) { h += v.solid('c1n' + i, '', 64, 36, q[2], { d: 60, r: 10 }); });
    s += v.scene(h, { on: 0 }, 'c1o') + v.note(988, 60, '192 correct examples', { on: 3, off: '5@sentences', wait: '@hundred' }) + v.note(988, 372, '24 different sentences', { on: 5, off: 6, wait: '@sentences' }) + v.note(988, 530, '8 times each', { on: 5, off: 6, wait: '@eight' }) + v.note(988, 530, 'Real messages, in many words', { on: 6, wait: '@engineering' });
    s += v.name(84, 86, ['Dataset', 'engineering'], ['Good examples', 'for the training of a model'], { on: 6, wait: '@dataset' }, '@engineering', 104) + v.promise(92, 476, [['Real messages', '@messages'], ['Clean examples', '@good'], ['Measure if more help', '@measure']], 7);
    // stage 0: the wall; 1: one row; 2: new rows on it
    function base(g) { put('c1s', { x: 985, y: 498, z: -160 }); C.forEach(function (c) { R.forEach(function (r) { put('c1b' + c + r, !r || g < 1 ? AT(c, r) : off(AT(c, 0))); }); }); NW.forEach(function (q, i) { put('c1n' + i, g > 1 ? AT(q[0], q[1]) : off(AT(q[0], q[1]))); }); }
    return { s: s, bare: 1, go: {
      0: function () { base(0); },
      1: function (mv) { base(0); if (!mv) return; C.forEach(function (c) { R.forEach(function (r) { v.move('c1b' + c + r, true, v.drop(AT(c, r), 200 + r * 210 + c * 60, 460, 120)); }); }); v.sway('c1o', 34000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: -3, x: 4 }, 'ease-in-out'], [1, { ry: 1.5 }]]); ['c1p', 'c1q'].forEach(function (id) { v.sway(id, 34000, [[0, {}, 'ease-in-out'], [.3, { s: 1.025, x: -4 }, 'ease-in-out'], [.62, { x: 3 }, 'ease-in-out'], [1, {}]]); }); },
      2: function (mv) { base(0); v.dots('c1d', mv, 100, 1500); },
      3: function (mv) { base(0); C.forEach(function (c) { t.up(mv, 'c1b' + c + 7, AT(c, 7), L(3, '@hundred', 0) + c * 90, 50); }); },
      4: function (mv) { base(0); if (!mv) return; var a = L(4, '@equal', 0); R.forEach(function (r) { t.up(true, 'c1b0' + r, AT(0, r), a + r * 70, 70); }); },
      5: function (mv) {      // the equal ones fall into the lowest one, one column after the other
        base(1); if (!mv) return; var a = L(5, '@twenty', 0); C.forEach(function (c) { R.slice(1).forEach(function (r) { var b0 = Math.max(0, a - 500) + c * 130 + r * 50; v.move('c1b' + c + r, true, [[0, AT(c, r)], [b0, AT(c, r), v.IN], [b0 + 420, AT(c, 0)], [b0 + 560, off(AT(c, 0))]]); }); });
      },
      6: function (mv) { base(2); NW.forEach(function (q, i) { v.move('c1n' + i, mv, v.drop(AT(q[0], q[1]), L(6, '@dataset', 0) + 300 + i * 90, 480, 190)); }); },
      7: function (mv) { base(2); NW.forEach(function (q, i) { t.up(mv, 'c1n' + i, AT(q[0], q[1]), L(7, '@messages', 0) + i * 60, 40); }); }
    } };
  };
})();
